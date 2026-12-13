// =========================================================================
// 老師專用診斷儀表板：全班進度、選項迷思診斷、個別學生軌跡、QR Code 產生器
// =========================================================================
(function () {
  var CIRCLED = ["①", "②", "③", "④"];
  var $ = function (id) { return document.getElementById(id); };

  var state = {
    passcode: "",
    students: [],
    records: [],
    selectedUnit: "01",
    selectedSeat: null,
    activeTab: "class"
  };

  function init() {
    if (!window.API.isCloudMode()) {
      $("teacherDemoBanner").classList.remove("hidden");
    }

    $("teacherLoginForm").addEventListener("submit", handleLogin);
    $("refreshBtn").addEventListener("click", loadData);
    $("seedDemoBtn").addEventListener("click", function () {
      window.API.seedDemoData();
      loadData();
    });
    $("clearDemoBtn").addEventListener("click", function () {
      if (confirm("確定清除本機體驗測試資料嗎？")) {
        window.API.clearDemoRecords();
        loadData();
      }
    });

    // 單元切換選單
    var unitSel = $("unitFilter");
    (window.UNITS_INDEX || []).forEach(function (u) {
      var opt = document.createElement("option");
      opt.value = u.id;
      opt.textContent = "第 " + u.id + " 回｜" + u.shortTitle + (u.ready ? "" : "（建置中）");
      unitSel.appendChild(opt);
    });
    unitSel.value = state.selectedUnit;
    unitSel.addEventListener("change", async function () {
      state.selectedUnit = unitSel.value;
      if (window.loadUnitData && !window.UNIT_DATA_REGISTRY[state.selectedUnit]) {
        try { await window.loadUnitData(state.selectedUnit); } catch (e) {}
      }
      renderAll();
    });

    // 分頁按鈕
    document.querySelectorAll(".tab-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.dataset.tab);
      });
    });

    // QR Code 基礎網址預設
    var baseGuess = window.location.href.split("?")[0].replace(/teacher\.html$/i, "index.html");
    if (baseGuess.startsWith("file://")) {
      baseGuess = "https://您的GitHub帳號.github.io/qiersi-math/index.html";
    }
    $("qrBaseUrl").value = baseGuess;
    $("genQrBtn").addEventListener("click", renderQRCodes);
    $("printQrBtn").addEventListener("click", function () { window.print(); });
  }

  async function handleLogin(e) {
    e.preventDefault();
    var code = $("teacherPassInput").value.trim();
    var err = $("teacherLoginErr");
    err.classList.add("hidden");

    state.passcode = code;
    var ok = await loadData();
    if (!ok) {
      err.textContent = "教師密碼不正確（體驗模式預設密碼：11505）";
      err.classList.remove("hidden");
      return;
    }

    $("teacherLoginCard").classList.add("hidden");
    $("dashboardArea").classList.remove("hidden");
    if (!window.API.isCloudMode()) {
      $("demoToolsBar").classList.remove("hidden");
    }
    renderQRCodes();
  }

  async function loadData() {
    var res = await window.API.fetchTeacherDashboard(state.passcode);
    if (!res.ok) return false;
    state.students = res.students || [];
    state.records = res.records || [];
    renderAll();
    return true;
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    document.querySelectorAll(".tab-btn").forEach(function (b) {
      b.classList.toggle("active", b.dataset.tab === tabName);
    });
    ["tab-class", "tab-questions", "tab-student", "tab-qr"].forEach(function (id) {
      $(id).classList.toggle("hidden", id !== "tab-" + tabName);
    });
  }

  // 取每位學生在目前單元「最新一筆」的每題紀錄
  function getLatestUnitRecords() {
    var filtered = state.records.filter(function (r) {
      return String(r.unitId).padStart(2, "0") === state.selectedUnit;
    });
    // 按時間排序後，同一學生同一題保留最新一次
    filtered.sort(function (a, b) {
      return new Date(a.timestamp || 0) - new Date(b.timestamp || 0);
    });
    var latestMap = {};
    filtered.forEach(function (r) {
      var key = r.seat + "_" + r.questionNum;
      latestMap[key] = r;
    });
    return Object.values(latestMap);
  }

  function collectMisconceptions(rec) {
    var list = [];
    if (rec.origMisconception) list.push(rec.origMisconception);
    if (rec.sim1Misconception) list.push(rec.sim1Misconception);
    if (rec.sim2Misconception) list.push(rec.sim2Misconception);
    return list;
  }

  function renderAll() {
    var latest = getLatestUnitRecords();
    renderOverviewStats(latest);
    renderClassTable(latest);
    renderQuestionAnalytics(latest);
    renderStudentSelector(latest);
    renderStudentDetail(latest);
  }

  function renderOverviewStats(latest) {
    var bySeat = {};
    latest.forEach(function (r) {
      if (!bySeat[r.seat]) bySeat[r.seat] = [];
      bySeat[r.seat].push(r);
    });
    var unitObj = window.UNIT_DATA_REGISTRY[state.selectedUnit];
    var totalQ = unitObj ? unitObj.questions.length : 10;

    var completedCount = 0;
    var needsHelpStudents = 0;
    Object.values(bySeat).forEach(function (arr) {
      if (arr.length >= totalQ) completedCount++;
      if (arr.some(function (r) { return r.status === "needs_help"; })) needsHelpStudents++;
    });

    var firstPassTotal = latest.filter(function (r) { return r.status === "first_pass"; }).length;
    var firstPassRate = latest.length ? Math.round((firstPassTotal / latest.length) * 100) : 0;

    $("kpiStudents").textContent = completedCount + " / " + state.students.length;
    $("kpiFirstRate").textContent = firstPassRate + "%";
    $("kpiHelpStudents").textContent = needsHelpStudents + " 人";
    $("kpiTotalRecords").textContent = latest.length + " 題次";
  }

  function renderClassTable(latest) {
    var tbody = $("classTableBody");
    tbody.innerHTML = "";
    var unitObj = window.UNIT_DATA_REGISTRY[state.selectedUnit];
    var totalQ = unitObj ? unitObj.questions.length : 10;

    var bySeat = {};
    latest.forEach(function (r) {
      if (!bySeat[r.seat]) bySeat[r.seat] = [];
      bySeat[r.seat].push(r);
    });

    state.students.forEach(function (st) {
      var arr = bySeat[st.seat] || [];
      var fCount = arr.filter(function (r) { return r.status === "first_pass"; }).length;
      var rCount = arr.filter(function (r) { return r.status === "remedial_pass"; }).length;
      var hCount = arr.filter(function (r) { return r.status === "needs_help"; }).length;

      var statusHtml = "";
      if (arr.length === 0) {
        statusHtml = '<span class="pill" style="background:#f1f5f9;color:#64748b;">尚未作答</span>';
      } else if (arr.length < totalQ) {
        statusHtml = '<span class="pill pill-blue">作答中 (' + arr.length + '/' + totalQ + ')</span>';
      } else if (hCount > 0) {
        statusHtml = '<span class="pill pill-red">⚠️ 已完成・有 ' + hCount + ' 題待指導</span>';
      } else if (rCount > 0) {
        statusHtml = '<span class="pill pill-amber">🟡 已精熟過關</span>';
      } else {
        statusHtml = '<span class="pill pill-green">🟢 滿分一次通過</span>';
      }

      // 統計該生出現的困難點（優先顯示待指導題目的迷思）
      var tagCounts = {};
      arr.forEach(function (r) {
        collectMisconceptions(r).forEach(function (t) {
          tagCounts[t] = (tagCounts[t] || 0) + (r.status === "needs_help" ? 2 : 1);
        });
      });
      var topTags = Object.keys(tagCounts)
        .sort(function (a, b) { return tagCounts[b] - tagCounts[a]; })
        .slice(0, 2);

      var diffHtml = topTags.length
        ? topTags.map(function (t) { return '<span class="pill pill-red" style="font-size:0.78rem;margin:2px 4px 2px 0;display:inline-block;">' + t + '</span>'; }).join("")
        : (arr.length > 0 ? '<span style="color:#059669;font-size:0.85rem;">無明顯迷思 🎉</span>' : '<span style="color:#94a3b8;">—</span>');

      var tr = document.createElement("tr");
      tr.innerHTML =
        '<td><strong>' + st.seat + '</strong></td>' +
        '<td><strong>' + st.name + '</strong></td>' +
        '<td>' + statusHtml + '</td>' +
        '<td>' + (arr.length ? ('🟢 ' + fCount + '　🟡 ' + rCount + '　🔴 ' + hCount) : '—') + '</td>' +
        '<td>' + diffHtml + '</td>' +
        '<td><button type="button" class="btn btn-outline" style="padding:5px 10px;font-size:0.82rem;">看診斷 →</button></td>';

      tr.querySelector("button").addEventListener("click", function () {
        state.selectedSeat = st.seat;
        $("studentSelect").value = st.seat;
        renderStudentDetail(latest);
        switchTab("student");
      });
      tbody.appendChild(tr);
    });
  }

  function renderQuestionAnalytics(latest) {
    var box = $("questionAnalyticsBox");
    box.innerHTML = "";
    var unitObj = window.UNIT_DATA_REGISTRY[state.selectedUnit];
    if (!unitObj) {
      box.innerHTML = '<div class="card">本單元題庫尚未建立。</div>';
      return;
    }

    // 整理每題的表現與誘答選項分布
    var qCards = unitObj.questions.map(function (q) {
      var recs = latest.filter(function (r) { return Number(r.questionNum) === q.num; });
      var firstPass = recs.filter(function (r) { return r.status === "first_pass"; }).length;
      var helpRecs = recs.filter(function (r) { return r.status === "needs_help"; });
      var wrongRecs = recs.filter(function (r) { return !r.origCorrect; });

      // 依原題錯誤選項分群 → 立刻看出全班卡在什麼迷思！
      var distractorMap = {};
      wrongRecs.forEach(function (r) {
        var optIdx = Number(r.origChoice) - 1;
        var key = String(optIdx);
        if (!distractorMap[key]) {
          var optObj = q.original.options[optIdx] || { text: r.origChoiceText || "", tag: r.origMisconception };
          distractorMap[key] = {
            choiceLabel: CIRCLED[optIdx] || r.origChoice,
            text: optObj.text,
            tag: optObj.tag || r.origMisconception || "概念待釐清",
            students: []
          };
        }
        distractorMap[key].students.push(r.seat + "號" + r.name);
      });

      return {
        q: q,
        total: recs.length,
        firstPass: firstPass,
        wrongCount: wrongRecs.length,
        helpRecs: helpRecs,
        distractors: Object.values(distractorMap).sort(function (a, b) { return b.students.length - a.students.length; })
      };
    });

    // 依答錯人數由多到少排列，讓老師優先看到全班最痛的題目！
    qCards.sort(function (a, b) {
      if (b.helpRecs.length !== a.helpRecs.length) return b.helpRecs.length - a.helpRecs.length;
      return b.wrongCount - a.wrongCount;
    });

    qCards.forEach(function (item) {
      var q = item.q;
      var rate = item.total ? Math.round((item.firstPass / item.total) * 100) : 0;
      var div = document.createElement("div");
      div.className = "card";

      var helpHtml = item.helpRecs.length
        ? '<div class="diag-block diag-warn"><span class="diag-label" style="color:#be123c;">🔴 類似題 2 題仍卡關（需個別指導）</span>' +
          item.helpRecs.map(function (r) { return r.seat + "號 " + r.name; }).join("、") + '</div>'
        : '';

      var distHtml = "";
      if (item.distractors.length) {
        distHtml = '<div style="margin-top:10px;"><strong style="font-size:0.9rem;color:#334155;">🔍 原題錯誤選項與迷思分布：</strong><ul style="margin:6px 0 0;padding-left:20px;">' +
          item.distractors.map(function (d) {
            return '<li style="margin-bottom:6px;">選 <strong>' + d.choiceLabel + ' ' + d.text + '</strong>（' + d.students.length + ' 人：' + d.students.join("、") + '）→ <span class="pill pill-red" style="font-size:0.78rem;">' + d.tag + '</span></li>';
          }).join("") + '</ul></div>';
      } else if (item.total > 0) {
        distHtml = '<div style="margin-top:8px;color:#059669;font-weight:700;">🎉 目前已作答的學生全數一次答對！</div>';
      } else {
        distHtml = '<div style="margin-top:8px;color:#94a3b8;">尚無學生作答資料。</div>';
      }

      div.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">' +
        '<div><span class="pill pill-blue">第 ' + q.num + ' 題</span> <span class="pill pill-purple">' + q.concept + '</span> <span style="font-size:0.82rem;color:#64748b;">(' + q.source + ')</span></div>' +
        '<div style="font-weight:800;font-size:0.92rem;">一次答對率：<span style="color:' + (rate < 60 ? '#e11d48' : '#059669') + ';">' + rate + '%</span>（原題錯 ' + item.wrongCount + ' / ' + item.total + ' 人）</div>' +
        '</div>' +
        '<div style="font-size:0.95rem;color:#334155;background:#f8fafc;padding:10px 12px;border-radius:10px;white-space:pre-line;">' + q.original.stem + '</div>' +
        distHtml +
        helpHtml +
        '<div class="diag-block diag-tip" style="margin-top:10px;"><span class="diag-label" style="color:#6d28d9;">💬 隔日課堂破題提問</span>' + q.guidingQuestion + '</div>';

      box.appendChild(div);
    });
  }

  function renderStudentSelector(latest) {
    var sel = $("studentSelect");
    var prev = state.selectedSeat || sel.value;
    sel.innerHTML = "";
    state.students.forEach(function (st) {
      var opt = document.createElement("option");
      opt.value = st.seat;
      opt.textContent = st.seat + " 號｜" + st.name;
      sel.appendChild(opt);
    });
    if (prev) sel.value = prev;
    else if (state.students.length) {
      sel.value = state.students[0].seat;
      state.selectedSeat = state.students[0].seat;
    }
    sel.onchange = function () {
      state.selectedSeat = Number(sel.value);
      renderStudentDetail(getLatestUnitRecords());
    };
  }

  function renderStudentDetail(latest) {
    var seat = Number($("studentSelect").value || state.selectedSeat);
    var st = state.students.find(function (s) { return Number(s.seat) === seat; });
    var box = $("studentDetailBox");
    if (!st) {
      box.innerHTML = '<div class="card">請選擇學生。</div>';
      return;
    }

    var recs = latest
      .filter(function (r) { return Number(r.seat) === seat; })
      .sort(function (a, b) { return Number(a.questionNum) - Number(b.questionNum); });

    if (recs.length === 0) {
      box.innerHTML = '<div class="card"><strong>' + st.seat + ' 號 ' + st.name + '</strong> 在本單元尚未有作答紀錄。</div>';
      return;
    }

    var fCount = recs.filter(function (r) { return r.status === "first_pass"; }).length;
    var rCount = recs.filter(function (r) { return r.status === "remedial_pass"; }).length;
    var hCount = recs.filter(function (r) { return r.status === "needs_help"; }).length;

    // 歸納該生所有出現的困難點
    var tagMap = {};
    recs.forEach(function (r) {
      collectMisconceptions(r).forEach(function (t) {
        if (!tagMap[t]) tagMap[t] = { count: 0, questions: [] };
        tagMap[t].count++;
        if (tagMap[t].questions.indexOf("第" + r.questionNum + "題") < 0) {
          tagMap[t].questions.push("第" + r.questionNum + "題");
        }
      });
    });
    var sortedTags = Object.keys(tagMap).sort(function (a, b) { return tagMap[b].count - tagMap[a].count; });

    var summaryDiag = sortedTags.length
      ? sortedTags.map(function (t) {
          return '<div style="margin-bottom:6px;"><span class="pill pill-red">' + t + '</span> <span style="font-size:0.86rem;color:#475569;">（出現 ' + tagMap[t].count + ' 次｜相關題號：' + tagMap[t].questions.join("、") + '）</span></div>';
        }).join("")
      : '<div style="color:#059669;font-weight:700;">🌟 本回表現極佳，沒有偵測到明顯概念迷思！</div>';

    var rowsHtml = recs.map(function (r) {
      var stBadge = r.status === "first_pass"
        ? '<span class="pill pill-green">🟢 一次通過</span>'
        : (r.status === "remedial_pass"
          ? '<span class="pill pill-amber">🟡 補救過關</span>'
          : '<span class="pill pill-red">🔴 待老師指導</span>');

      var origCell = r.origCorrect
        ? '<span style="color:#059669;font-weight:700;">✓ 選 ' + (CIRCLED[r.origChoice - 1] || r.origChoice) + ' 正確</span>'
        : '<span style="color:#be123c;font-weight:700;">✗ 選 ' + (CIRCLED[r.origChoice - 1] || r.origChoice) + '</span><br><small style="color:#64748b;">' + (r.origMisconception || '') + '</small>';

      var sim1Cell = r.sim1Choice
        ? (r.sim1Correct
          ? '<span style="color:#059669;font-weight:700;">✓ 選 ' + (CIRCLED[r.sim1Choice - 1] || r.sim1Choice) + ' 過關</span>'
          : '<span style="color:#be123c;font-weight:700;">✗ 選 ' + (CIRCLED[r.sim1Choice - 1] || r.sim1Choice) + '</span><br><small style="color:#64748b;">' + (r.sim1Misconception || '') + '</small>')
        : '<span style="color:#94a3b8;">不需練習</span>';

      var sim2Cell = r.sim2Choice
        ? (r.sim2Correct
          ? '<span style="color:#059669;font-weight:700;">✓ 選 ' + (CIRCLED[r.sim2Choice - 1] || r.sim2Choice) + ' 過關</span>'
          : '<span style="color:#be123c;font-weight:700;">✗ 選 ' + (CIRCLED[r.sim2Choice - 1] || r.sim2Choice) + '</span><br><small style="color:#64748b;">' + (r.sim2Misconception || '') + '</small>')
        : '<span style="color:#94a3b8;">—</span>';

      return '<tr>' +
        '<td><strong>第 ' + r.questionNum + ' 題</strong></td>' +
        '<td>' + r.concept + '</td>' +
        '<td>' + stBadge + '</td>' +
        '<td>' + origCell + '</td>' +
        '<td>' + sim1Cell + '</td>' +
        '<td>' + sim2Cell + '</td>' +
        '<td>' + (r.durationSec || 0) + ' 秒</td>' +
        '</tr>';
    }).join("");

    box.innerHTML =
      '<div class="card">' +
      '<h3 style="margin:0 0 10px;">🧑‍🎓 ' + st.seat + ' 號 ' + st.name + '・學習困難點診斷</h3>' +
      '<div class="stats-grid" style="margin:12px 0;">' +
      '<div class="stat-tile"><div class="stat-num" style="color:#059669;">' + fCount + '</div><div class="stat-lbl">🟢 一次答對</div></div>' +
      '<div class="stat-tile"><div class="stat-num" style="color:#d97706;">' + rCount + '</div><div class="stat-lbl">🟡 補救過關</div></div>' +
      '<div class="stat-tile"><div class="stat-num" style="color:#e11d48;">' + hCount + '</div><div class="stat-lbl">🔴 待指導</div></div>' +
      '</div>' +
      '<div class="diag-block diag-warn"><span class="diag-label" style="color:#9f1239;">📌 系統自動歸納：本生困難點與誘答迷思</span>' + summaryDiag + '</div>' +
      '<div class="table-wrap" style="margin-top:16px;"><table class="data-table">' +
      '<thead><tr><th>題號</th><th>考點</th><th>結果</th><th>原題作答與迷思</th><th>類似題 1</th><th>類似題 2</th><th>耗時</th></tr></thead>' +
      '<tbody>' + rowsHtml + '</tbody></table></div>' +
      '</div>';
  }

  function renderQRCodes() {
    var base = $("qrBaseUrl").value.trim().replace(/\?.*$/, "");
    var grid = $("qrGrid");
    grid.innerHTML = "";
    (window.UNITS_INDEX || []).forEach(function (u) {
      var targetUrl = base + "?unit=" + u.id;
      var qrApi = "https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=10&data=" + encodeURIComponent(targetUrl);
      var card = document.createElement("div");
      card.className = "card";
      card.style.cssText = "text-align:center;padding:16px;margin:0;break-inside:avoid;" + (u.ready ? "" : "opacity:0.55;");
      card.innerHTML =
        '<div class="unit-num" style="margin:0 auto 6px;">第 ' + u.id + ' 回' + (u.ready ? '' : '（預留）') + '</div>' +
        '<div style="font-weight:800;font-size:0.96rem;margin-bottom:10px;min-height:42px;">' + u.title + '</div>' +
        '<img src="' + qrApi + '" alt="QR Code" style="width:168px;height:168px;border:1px solid #e2e8f0;border-radius:10px;">' +
        '<div style="font-size:0.72rem;color:#64748b;word-break:break-all;margin-top:8px;">' + targetUrl + '</div>';
      grid.appendChild(card);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
