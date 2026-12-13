// =========================================================================
// 學生端精熟闖關核心邏輯（含防抄襲：每位學生獨立隨機題目順序＋選項順序）
// 原題 → 解析倒數 → 最多 2 題類似題 → 自動對齊原始題號與選項回傳老師診斷後台
// =========================================================================
(function () {
  var CIRCLED = ["①", "②", "③", "④"];

  // 固定種子雜湊與亂數產生器（確保每位學生題序／選項序都不同，但重整續作時不會錯亂）
  function hashSeed(str) {
    var h = 2166136261 >>> 0;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function seededShuffle(length, seedStr) {
    var arr = [];
    for (var i = 0; i < length; i++) arr.push(i);
    var a = hashSeed(seedStr) || 1;
    function rand() {
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    for (var j = arr.length - 1; j > 0; j--) {
      var k = Math.floor(rand() * (j + 1));
      var tmp = arr[j];
      arr[j] = arr[k];
      arr[k] = tmp;
    }
    return arr;
  }

  var state = {
    student: null,          // { seat, name }
    completedUnits: {},
    unitData: null,
    attemptNo: 1,           // 第幾次挑戰本單元（重練時遞增以產生全新題序）
    qOrder: [],             // 本生專屬題目索引排列，例如 [6, 2, 9, 0, ...]
    qIndex: 0,              // 目前做到第幾題（0..9）
    stage: "original",      // "original" | "sim1" | "sim2"
    activeOptOrder: [0, 1, 2, 3], // 本題本階段顯示順序 -> 對應原始選項索引
    selectedDisplayIdx: null,
    submitted: false,
    questionStartTs: 0,
    currentRecord: null,
    unitResults: [],
    countdownTimer: null
  };

  var $ = function (id) { return document.getElementById(id); };

  function init() {
    if (!window.API.isCloudMode()) {
      $("demoBanner").classList.remove("hidden");
    }

    var seatSel = $("seatSelect");
    var isCloud = window.API.isCloudMode();
    if (!isCloud && window.APP_CONFIG.demoStudents) {
      window.APP_CONFIG.demoStudents.forEach(function (s) {
        var opt = document.createElement("option");
        opt.value = s.seat;
        opt.textContent = s.seat === 0
          ? "0 號｜老師測試帳號（體驗生日：0000）"
          : (s.seat + " 號｜" + s.name + "（體驗生日：" + s.birthday + "）");
        seatSel.appendChild(opt);
      });
    } else {
      for (var i = 1; i <= 24; i++) {
        var opt2 = document.createElement("option");
        opt2.value = i;
        opt2.textContent = i + " 號";
        seatSel.appendChild(opt2);
      }
    }

    var params = new URLSearchParams(window.location.search);
    var targetUnit = params.get("unit");
    if (targetUnit) {
      var uInfo = (window.UNITS_INDEX || []).find(function (u) { return u.id === targetUnit; });
      if (uInfo) {
        $("loginTargetUnit").textContent = "準備進入：" + uInfo.title;
        $("loginTargetUnit").classList.remove("hidden");
      }
    }

    $("loginForm").addEventListener("submit", handleLogin);
    $("logoutBtn").addEventListener("click", handleLogout);
    $("backToUnitsBtn").addEventListener("click", showUnitSelect);
    $("submitAnswerBtn").addEventListener("click", handleSubmitAnswer);
    $("openScratchBtn").addEventListener("click", openScratchpad);
    $("closeScratchBtn").addEventListener("click", closeScratchpad);

    initScratchpad();
  }

  async function handleLogin(e) {
    e.preventDefault();
    var seat = $("seatSelect").value;
    var bday = $("birthdayInput").value.trim();
    var errBox = $("loginError");
    errBox.classList.add("hidden");

    if (seat === "") {
      errBox.textContent = "請先選擇你的座號喔！";
      errBox.classList.remove("hidden");
      return;
    }
    if (!/^\d{4}$/.test(bday)) {
      errBox.textContent = "生日請輸入 4 位數字（月日），例如 5 月 8 日請輸入 0508。";
      errBox.classList.remove("hidden");
      return;
    }

    var btn = $("loginBtn");
    btn.disabled = true;
    btn.textContent = "驗證中...";

    try {
      var res = await window.API.studentLogin(seat, bday);
      if (!res.ok) {
        errBox.textContent = res.message || "登入失敗，請檢查座號與生日。";
        errBox.classList.remove("hidden");
        return;
      }
      state.student = res.student;
      state.completedUnits = res.completedUnits || {};
      $("userPill").textContent = state.student.seat + "號 " + state.student.name;
      $("userPill").classList.remove("hidden");
      $("logoutBtn").classList.remove("hidden");

      var params = new URLSearchParams(window.location.search);
      var targetUnit = params.get("unit");
      var uInfo = targetUnit && (window.UNITS_INDEX || []).find(function (u) { return u.id === targetUnit && u.ready; });
      if (uInfo) {
        await startUnit(targetUnit, false);
      } else {
        showUnitSelect();
      }
    } catch (err) {
      errBox.textContent = "連線發生問題：" + err.message;
      errBox.classList.remove("hidden");
    } finally {
      btn.disabled = false;
      btn.textContent = "開始闖關練習 →";
    }
  }

  function handleLogout() {
    clearCountdown();
    state.student = null;
    state.unitData = null;
    $("userPill").classList.add("hidden");
    $("logoutBtn").classList.add("hidden");
    $("backToUnitsBtn").classList.add("hidden");
    $("birthdayInput").value = "";
    showScreen("loginScreen");
  }

  function showScreen(id) {
    ["loginScreen", "unitScreen", "practiceScreen", "summaryScreen"].forEach(function (s) {
      $(s).classList.toggle("hidden", s !== id);
    });
  }

  function showUnitSelect() {
    clearCountdown();
    $("backToUnitsBtn").classList.add("hidden");
    var grid = $("unitGrid");
    grid.innerHTML = "";

    (window.UNITS_INDEX || []).forEach(function (u) {
      var card = document.createElement("div");
      card.className = "unit-card" + (u.ready ? "" : " unit-locked");

      var prog = state.completedUnits[u.id];
      var statusBadge = "";
      if (!u.ready) {
        statusBadge = '<span class="pill" style="background:#e2e8f0;color:#64748b;">建置中</span>';
      } else if (prog && prog.answered >= u.questionCount) {
        statusBadge = '<span class="pill pill-green">✅ 已完成（一次對 ' + prog.firstPass + ' 題）</span>';
      } else if (window.API.loadInProgress(state.student.seat, u.id)) {
        statusBadge = '<span class="pill pill-amber">⏳ 繼續未完成進度</span>';
      } else {
        statusBadge = '<span class="pill pill-blue">🚀 開始挑戰（' + u.questionCount + ' 題）</span>';
      }

      card.innerHTML =
        '<div>' +
        '<div class="unit-num">第 ' + u.id + ' 回</div>' +
        '<div class="unit-name" style="margin-top:8px;">' + u.title + '</div>' +
        '</div>' +
        '<div>' + statusBadge + '</div>';

      if (u.ready) {
        card.addEventListener("click", function () { startUnit(u.id, false); });
      }
      grid.appendChild(card);
    });

    showScreen("unitScreen");
  }

  function getCurrentQuestion() {
    var realIdx = state.qOrder[state.qIndex];
    return state.unitData.questions[realIdx];
  }

  async function startUnit(unitId, forceNewAttempt) {
    var data = window.UNIT_DATA_REGISTRY[unitId];
    if (!data && window.loadUnitData) {
      try {
        data = await window.loadUnitData(unitId);
      } catch (err) {
        alert("載入第 " + unitId + " 回題庫失敗：" + err.message);
        showUnitSelect();
        return;
      }
    }
    if (!data) return;

    state.unitData = data;
    $("backToUnitsBtn").classList.remove("hidden");

    var saved = !forceNewAttempt ? window.API.loadInProgress(state.student.seat, unitId) : null;
    if (saved && Array.isArray(saved.qOrder) && saved.qOrder.length === data.questions.length && saved.qIndex < data.questions.length) {
      state.qOrder = saved.qOrder;
      state.attemptNo = saved.attemptNo || 1;
      state.qIndex = saved.qIndex;
      state.unitResults = saved.unitResults || [];
    } else {
      state.attemptNo = forceNewAttempt ? (state.attemptNo + 1) : 1;
      // 依座號＋單元＋挑戰次數產生該生專屬的題目順序！
      state.qOrder = seededShuffle(
        data.questions.length,
        "qOrder_u" + unitId + "_seat" + state.student.seat + "_att" + state.attemptNo
      );
      state.qIndex = 0;
      state.unitResults = [];
    }

    showScreen("practiceScreen");
    loadQuestion(state.qIndex);
  }

  function loadQuestion(seqIdx) {
    clearCountdown();
    clearScratchCanvas();

    state.qIndex = seqIdx;
    var q = getCurrentQuestion();
    state.stage = "original";
    state.selectedDisplayIdx = null;
    state.submitted = false;
    state.questionStartTs = Date.now();
    state.currentRecord = {
      unitId: state.unitData.unitId,
      seat: state.student.seat,
      name: state.student.name,
      questionNum: q.num, // 始終記錄原始標準題號，方便老師後台全班對齊統計！
      concept: q.concept,
      status: "",
      remedialUsed: 0,
      origChoice: "",
      origChoiceText: "",
      origCorrect: false,
      origMisconception: "",
      sim1Choice: "",
      sim1Correct: "",
      sim1Misconception: "",
      sim2Choice: "",
      sim2Correct: "",
      sim2Misconception: ""
    };

    renderDots();
    renderCurrentStage();
  }

  function renderDots() {
    var row = $("progressDots");
    row.innerHTML = "";
    state.qOrder.forEach(function (realIdx, seqIdx) {
      var q = state.unitData.questions[realIdx];
      var dot = document.createElement("div");
      dot.className = "q-dot";
      dot.textContent = seqIdx + 1;
      var done = state.unitResults.find(function (r) { return r.questionNum === q.num; });
      if (done) {
        dot.classList.add(done.status);
      } else if (seqIdx === state.qIndex) {
        dot.classList.add("current");
      }
      row.appendChild(dot);
    });
  }

  function getActiveSubQuestion() {
    var q = getCurrentQuestion();
    if (state.stage === "original") return q.original;
    if (state.stage === "sim1") return q.similar[0];
    return q.similar[1];
  }

  function renderCurrentStage() {
    clearCountdown();
    var q = getCurrentQuestion();
    var sub = getActiveSubQuestion();
    state.selectedDisplayIdx = null;
    state.submitted = false;

    // 依座號＋單元＋題號＋階段產生該生專屬的選項順序（若題目設定 lockOptionOrder 則維持原順序）
    if (sub.lockOptionOrder) {
      state.activeOptOrder = [0, 1, 2, 3];
    } else {
      state.activeOptOrder = seededShuffle(
        sub.options.length,
        "opt_u" + state.unitData.unitId + "_seat" + state.student.seat + "_att" + state.attemptNo + "_q" + q.num + "_" + state.stage
      );
    }

    $("unitHeaderTitle").textContent = state.unitData.roundLabel + "・" + state.unitData.unitTitle;
    $("qNumberBadge").textContent = "第 " + (state.qIndex + 1) + " / " + state.unitData.questions.length + " 題";

    var stageBadge = $("stageBadge");
    if (state.stage === "original") {
      stageBadge.textContent = "原題挑戰";
      stageBadge.className = "pill pill-blue";
    } else if (state.stage === "sim1") {
      stageBadge.textContent = "🔁 類似題練習（第 1 / 2 題）";
      stageBadge.className = "pill pill-amber";
    } else {
      stageBadge.textContent = "🔁 類似題練習（第 2 / 2 題）";
      stageBadge.className = "pill pill-red";
    }

    $("conceptBadge").textContent = "考點：" + q.concept;
    $("qStem").textContent = sub.stem;

    var mediaBox = $("qMedia");
    if (sub.image) {
      mediaBox.innerHTML = '<img src="' + sub.image + '" alt="題目附圖">';
      mediaBox.classList.remove("hidden");
    } else if (sub.svg) {
      mediaBox.innerHTML = sub.svg;
      mediaBox.classList.remove("hidden");
    } else {
      mediaBox.innerHTML = "";
      mediaBox.classList.add("hidden");
    }

    // 依本生打亂後的選項順序渲染 ①②③④
    var optList = $("optionsList");
    optList.innerHTML = "";
    state.activeOptOrder.forEach(function (canonicalIdx, displayIdx) {
      var opt = sub.options[canonicalIdx];
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML = '<span class="opt-num">' + CIRCLED[displayIdx] + '</span><span>' + opt.text + '</span>';
      btn.addEventListener("click", function () {
        if (state.submitted) return;
        state.selectedDisplayIdx = displayIdx;
        Array.from(optList.children).forEach(function (b, bi) {
          b.classList.toggle("selected", bi === displayIdx);
        });
        $("submitAnswerBtn").disabled = false;
      });
      optList.appendChild(btn);
    });

    $("submitAnswerBtn").disabled = true;
    $("submitAnswerBtn").classList.remove("hidden");
    $("feedbackArea").classList.add("hidden");
    $("feedbackArea").innerHTML = "";

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleSubmitAnswer() {
    if (state.submitted || state.selectedDisplayIdx === null) return;
    state.submitted = true;
    $("submitAnswerBtn").classList.add("hidden");

    var q = getCurrentQuestion();
    var sub = getActiveSubQuestion();
    var chosenDisplayIdx = state.selectedDisplayIdx;
    var chosenCanonicalIdx = state.activeOptOrder[chosenDisplayIdx];
    var correctDisplayIdx = state.activeOptOrder.indexOf(sub.answer);
    var chosenOpt = sub.options[chosenCanonicalIdx];
    var isCorrect = chosenCanonicalIdx === sub.answer;

    // 標示畫面上對應選項的對錯顏色
    var buttons = Array.from($("optionsList").children);
    buttons.forEach(function (btn, dIdx) {
      btn.disabled = true;
      if (dIdx === chosenDisplayIdx) {
        btn.classList.add(isCorrect ? "correct" : "wrong");
      }
      if (!isCorrect && dIdx === correctDisplayIdx) {
        btn.classList.add("correct");
      }
    });

    // 記錄「原始標準選項編號」與「困難點標籤」，讓老師後台能跨學生精準彙整同一迷思！
    var rec = state.currentRecord;
    if (state.stage === "original") {
      rec.origChoice = chosenCanonicalIdx + 1;
      rec.origChoiceText = chosenOpt.text;
      rec.origCorrect = isCorrect;
      rec.origMisconception = isCorrect ? "" : (chosenOpt.tag || "概念待釐清");
    } else if (state.stage === "sim1") {
      rec.remedialUsed = 1;
      rec.sim1Choice = chosenCanonicalIdx + 1;
      rec.sim1Correct = isCorrect;
      rec.sim1Misconception = isCorrect ? "" : (chosenOpt.tag || "概念待釐清");
    } else if (state.stage === "sim2") {
      rec.remedialUsed = 2;
      rec.sim2Choice = chosenCanonicalIdx + 1;
      rec.sim2Correct = isCorrect;
      rec.sim2Misconception = isCorrect ? "" : (chosenOpt.tag || "概念待釐清");
    }

    var fb = $("feedbackArea");
    fb.classList.remove("hidden");

    if (isCorrect) {
      var finalStatus = state.stage === "original" ? "first_pass" : "remedial_pass";
      finishCurrentQuestion(finalStatus);

      var headline = state.stage === "original"
        ? "🎉 太棒了！一次就答對！"
        : "🌟 觀念打通！類似題挑戰成功！";

      var optVisualHtml = sub.explanationSvg
        ? '<details class="correct-visual-toggle"><summary>👀 點這裡看看本題圖解小秘訣</summary><div class="exp-visual-wrap">' + sub.explanationSvg + '</div></details>'
        : '';

      fb.className = "feedback-box feedback-correct";
      fb.innerHTML =
        '<div class="feedback-title" style="color:#065f46;">' + headline + '</div>' +
        '<div class="diag-block" style="border-left-color:#059669;">' +
        '<span class="diag-label" style="color:#047857;">✅ 概念確認</span>' +
        chosenOpt.feedback +
        '</div>' +
        optVisualHtml +
        '<button type="button" class="btn btn-success btn-block" id="nextStepBtn" style="margin-top:12px;">' +
        (state.qIndex + 1 < state.unitData.questions.length ? "前往下一題 →" : "完成本回！查看學習成果 🏆") +
        '</button>';

      $("nextStepBtn").addEventListener("click", goNextQuestion);
    } else {
      var maxRem = (window.APP_CONFIG && window.APP_CONFIG.maxRemedialAttempts) || 2;
      var readSecs = (window.APP_CONFIG && window.APP_CONFIG.explanationReadSeconds) || 5;
      var visualBlockHtml =
        '<div class="diag-block">' +
        '<span class="diag-label" style="color:#1d4ed8;">📊 圖解破題（正確答案：' + CIRCLED[correctDisplayIdx] + ' ' + sub.options[sub.answer].text + '）</span>' +
        (sub.explanationSvg ? '<div class="exp-visual-wrap">' + sub.explanationSvg + '</div>' : '') +
        '<div class="exp-takeaway">' + sub.explanation + '</div>' +
        '</div>';

      if (state.stage === "original" || (state.stage === "sim1" && maxRem >= 2)) {
        var nextStage = state.stage === "original" ? "sim1" : "sim2";
        var nextLabel = nextStage === "sim1" ? "我看懂圖解了，挑戰類似題 1/2 →" : "再試一次！挑戰類似題 2/2 →";

        fb.className = "feedback-box feedback-wrong";
        fb.innerHTML =
          '<div class="feedback-title" style="color:#9a3412;">💡 差一點點！看圖秒懂觀念，再挑戰類似題</div>' +
          '<div class="diag-block diag-warn">' +
          '<span class="diag-label" style="color:#be123c;">🔍 為什麼 ' + CIRCLED[chosenDisplayIdx] + ' 不對？</span>' +
          chosenOpt.feedback +
          '</div>' +
          visualBlockHtml +
          '<div class="diag-block diag-tip">' +
          '<span class="diag-label" style="color:#6d28d9;">💭 想想看</span>' +
          q.guidingQuestion +
          '</div>' +
          '<button type="button" class="btn btn-warning btn-block" id="nextStepBtn" disabled style="margin-top:14px;">' +
          '請先看懂圖解（' + readSecs + ' 秒）' +
          '</button>';

        startReadCountdown($("nextStepBtn"), readSecs, nextLabel, function () {
          state.stage = nextStage;
          renderCurrentStage();
        });
      } else {
        finishCurrentQuestion("needs_help");

        var nextText = state.qIndex + 1 < state.unitData.questions.length
          ? "記下來了，先前往下一題 →"
          : "完成本回！查看學習成果 🏆";

        fb.className = "feedback-box feedback-help";
        fb.innerHTML =
          '<div class="feedback-title" style="color:#9f1239;">💛 沒關係！這題老師已經幫你記下來了</div>' +
          '<p style="margin:0 0 10px;font-size:0.95rem;color:#881337;">這個觀念（<strong>' + q.concept + '</strong>）稍微難一點，先看看下面的圖解，老師之後會專門幫你弄懂喔！</p>' +
          '<div class="diag-block diag-warn">' +
          '<span class="diag-label" style="color:#be123c;">🔍 你剛剛選了 ' + CIRCLED[chosenDisplayIdx] + '</span>' +
          chosenOpt.feedback +
          '</div>' +
          visualBlockHtml +
          '<button type="button" class="btn btn-primary btn-block" id="nextStepBtn" disabled style="margin-top:14px;">' +
          '請先看一下圖解（' + readSecs + ' 秒）' +
          '</button>';

        startReadCountdown($("nextStepBtn"), readSecs, nextText, goNextQuestion);
      }
    }

    fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function startReadCountdown(btn, seconds, readyText, onClick) {
    var left = seconds;
    btn.disabled = true;
    btn.textContent = "請先仔細看圖解（" + left + " 秒）";

    state.countdownTimer = setInterval(function () {
      left--;
      if (left <= 0) {
        clearCountdown();
        btn.disabled = false;
        btn.textContent = readyText;
        btn.addEventListener("click", onClick, { once: true });
      } else {
        btn.textContent = "請先仔細看圖解（" + left + " 秒）";
      }
    }, 1000);
  }

  function clearCountdown() {
    if (state.countdownTimer) {
      clearInterval(state.countdownTimer);
      state.countdownTimer = null;
    }
  }

  function finishCurrentQuestion(status) {
    var rec = state.currentRecord;
    rec.status = status;
    rec.timestamp = new Date().toISOString();
    rec.durationSec = Math.max(1, Math.round((Date.now() - state.questionStartTs) / 1000));

    var existIdx = state.unitResults.findIndex(function (r) { return r.questionNum === rec.questionNum; });
    if (existIdx >= 0) state.unitResults[existIdx] = rec;
    else state.unitResults.push(rec);

    renderDots();

    window.API.saveInProgress(state.student.seat, state.unitData.unitId, {
      qOrder: state.qOrder,
      attemptNo: state.attemptNo,
      qIndex: state.qIndex + 1,
      unitResults: state.unitResults
    });

    window.API.saveQuestionRecord(rec);
  }

  function goNextQuestion() {
    if (state.qIndex + 1 < state.unitData.questions.length) {
      loadQuestion(state.qIndex + 1);
    } else {
      showSummary();
    }
  }

  function showSummary() {
    clearCountdown();
    window.API.clearInProgress(state.student.seat, state.unitData.unitId);

    var firstPass = state.unitResults.filter(function (r) { return r.status === "first_pass"; }).length;
    var remedialPass = state.unitResults.filter(function (r) { return r.status === "remedial_pass"; }).length;
    var needsHelp = state.unitResults.filter(function (r) { return r.status === "needs_help"; }).length;
    var totalSec = state.unitResults.reduce(function (acc, r) { return acc + (r.durationSec || 0); }, 0);

    var tags = [];
    state.unitResults.forEach(function (r) {
      if (r.origMisconception) tags.push(r.origMisconception);
      if (r.sim1Misconception) tags.push(r.sim1Misconception);
      if (r.sim2Misconception) tags.push(r.sim2Misconception);
    });
    var uniqueTags = Array.from(new Set(tags));

    state.completedUnits[state.unitData.unitId] = {
      answered: state.unitResults.length,
      firstPass: firstPass,
      remedialPass: remedialPass,
      needsHelp: needsHelp
    };

    window.API.saveUnitSummary({
      timestamp: new Date().toISOString(),
      unitId: state.unitData.unitId,
      unitTitle: state.unitData.unitTitle,
      seat: state.student.seat,
      name: state.student.name,
      firstPass: firstPass,
      remedialPass: remedialPass,
      needsHelp: needsHelp,
      totalSec: totalSec,
      topDifficulties: uniqueTags.slice(0, 3).join("；")
    });

    $("summaryUnitName").textContent = state.unitData.roundLabel + "・" + state.unitData.unitTitle;
    $("sumFirst").textContent = firstPass;
    $("sumRemedial").textContent = remedialPass;
    $("sumHelp").textContent = needsHelp;
    $("sumTime").textContent = Math.floor(totalSec / 60) + "分" + (totalSec % 60) + "秒";

    var listEl = $("summaryDetailList");
    listEl.innerHTML = "";
    state.unitResults.forEach(function (r, idx) {
      var badge = r.status === "first_pass"
        ? '<span class="pill pill-green">🟢 一次答對</span>'
        : (r.status === "remedial_pass"
          ? '<span class="pill pill-amber">🟡 看懂圖解・類似題過關</span>'
          : '<span class="pill pill-red">🔴 待老師個別指導</span>');
      var row = document.createElement("div");
      row.style.cssText = "display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-bottom:1px solid #e2e8f0;gap:10px;flex-wrap:wrap;";
      row.innerHTML =
        '<div><strong>第 ' + (idx + 1) + ' 題</strong>｜' + r.concept + '</div>' +
        '<div>' + badge + '</div>';
      listEl.appendChild(row);
    });

    $("retryUnitBtn").onclick = function () { startUnit(state.unitData.unitId, true); };
    $("summaryBackBtn").onclick = showUnitSelect;

    showScreen("summaryScreen");
  }

  // =========================================================================
  // 內建手寫計算草稿紙（支援觸控筆 / 手指 / 滑鼠）
  // =========================================================================
  var canvas, ctx, drawing = false, penColor = "#0f172a", penWidth = 3;

  function initScratchpad() {
    canvas = $("scratchCanvas");
    ctx = canvas.getContext("2d");

    function resizeCanvas() {
      var rect = canvas.getBoundingClientRect();
      if (rect.width === 0) return;
      var img = canvas.width > 0 ? canvas.toDataURL() : null;
      canvas.width = rect.width;
      canvas.height = rect.height;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      if (img) {
        var image = new Image();
        image.onload = function () { ctx.drawImage(image, 0, 0); };
        image.src = img;
      }
    }

    function getPos(e) {
      var rect = canvas.getBoundingClientRect();
      var touch = e.touches && e.touches[0];
      return {
        x: (touch ? touch.clientX : e.clientX) - rect.left,
        y: (touch ? touch.clientY : e.clientY) - rect.top
      };
    }

    function startDraw(e) {
      e.preventDefault();
      drawing = true;
      var p = getPos(e);
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
    }

    function moveDraw(e) {
      if (!drawing) return;
      e.preventDefault();
      var p = getPos(e);
      ctx.strokeStyle = penColor;
      ctx.lineWidth = penWidth;
      ctx.lineTo(p.x, p.y);
      ctx.stroke();
    }

    function endDraw() { drawing = false; }

    canvas.addEventListener("mousedown", startDraw);
    canvas.addEventListener("mousemove", moveDraw);
    window.addEventListener("mouseup", endDraw);
    canvas.addEventListener("touchstart", startDraw, { passive: false });
    canvas.addEventListener("touchmove", moveDraw, { passive: false });
    canvas.addEventListener("touchend", endDraw);

    document.querySelectorAll(".color-dot").forEach(function (dot) {
      dot.addEventListener("click", function () {
        document.querySelectorAll(".color-dot").forEach(function (d) { d.classList.remove("active"); });
        dot.classList.add("active");
        penColor = dot.dataset.color;
        penWidth = Number(dot.dataset.width || 3);
      });
    });

    $("clearScratchBtn").addEventListener("click", clearScratchCanvas);
    window.addEventListener("resize", resizeCanvas);
    window._resizeScratch = resizeCanvas;
  }

  function openScratchpad() {
    $("scratchModal").classList.remove("hidden");
    if (window._resizeScratch) setTimeout(window._resizeScratch, 30);
  }

  function closeScratchpad() {
    $("scratchModal").classList.add("hidden");
  }

  function clearScratchCanvas() {
    if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
