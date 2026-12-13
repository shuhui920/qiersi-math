// =========================================================================
// API 通訊層：自動切換「Google 試算表雲端模式」與「本機體驗模式」
// =========================================================================
(function () {
  var LOCAL_RECORDS_KEY = "qiersi_math_records_v1";
  var LOCAL_PROGRESS_KEY = "qiersi_math_progress_v1";

  function isCloudMode() {
    return !!(window.APP_CONFIG && window.APP_CONFIG.GAS_URL && window.APP_CONFIG.GAS_URL.trim() !== "");
  }

  function getLocalRecords() {
    try {
      return JSON.parse(localStorage.getItem(LOCAL_RECORDS_KEY) || "[]");
    } catch (e) {
      return [];
    }
  }

  function saveLocalRecords(list) {
    localStorage.setItem(LOCAL_RECORDS_KEY, JSON.stringify(list));
  }

  // 使用 text/plain 避免 Google Apps Script CORS 預檢 (preflight) 問題
  async function postToGAS(payload) {
    var url = window.APP_CONFIG.GAS_URL.trim();
    var res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("網路回應異常 (" + res.status + ")");
    return await res.json();
  }

  // 1. 學生登入驗證（座號 + 4 碼生日 MMDD）
  async function studentLogin(seat, birthday) {
    seat = Number(seat);
    birthday = String(birthday || "").trim();

    if (isCloudMode()) {
      return await postToGAS({ action: "login", seat: seat, birthday: birthday });
    }

    // 本機體驗模式
    var list = (window.APP_CONFIG && window.APP_CONFIG.demoStudents) || [];
    var found = list.find(function (s) {
      return Number(s.seat) === seat && String(s.birthday) === birthday;
    });
    if (!found) {
      return { ok: false, message: "座號或生日不正確喔！請確認 4 碼生日（例如 1 月 5 日輸入 0105）。" };
    }
    var records = getLocalRecords().filter(function (r) { return Number(r.seat) === seat; });
    return {
      ok: true,
      mode: "demo",
      student: { seat: found.seat, name: found.name },
      completedUnits: computeCompletedUnits(records)
    };
  }

  function computeCompletedUnits(records) {
    var map = {};
    records.forEach(function (r) {
      if (!map[r.unitId]) map[r.unitId] = {};
      map[r.unitId][r.questionNum] = r.status;
    });
    var result = {};
    Object.keys(map).forEach(function (uid) {
      var qs = map[uid];
      var count = Object.keys(qs).length;
      result[uid] = {
        answered: count,
        firstPass: Object.values(qs).filter(function (s) { return s === "first_pass"; }).length,
        remedialPass: Object.values(qs).filter(function (s) { return s === "remedial_pass"; }).length,
        needsHelp: Object.values(qs).filter(function (s) { return s === "needs_help"; }).length
      };
    });
    return result;
  }

  // 2. 儲存單題完整作答與迷思紀錄
  async function saveQuestionRecord(record) {
    // 永遠先留一份在本機，避免無線網路不穩掉資料
    var local = getLocalRecords();
    local.push(record);
    saveLocalRecords(local);

    if (isCloudMode()) {
      try {
        return await postToGAS({ action: "saveQuestion", record: record });
      } catch (e) {
        console.warn("雲端寫入暫時失敗，已先暫存本機：", e);
        return { ok: false, queued: true, error: e.message };
      }
    }
    return { ok: true, mode: "demo" };
  }

  // 3. 儲存單元完成總結
  async function saveUnitSummary(summary) {
    if (isCloudMode()) {
      try {
        return await postToGAS({ action: "saveSummary", summary: summary });
      } catch (e) {
        console.warn("單元總結寫入失敗：", e);
        return { ok: false, error: e.message };
      }
    }
    return { ok: true, mode: "demo" };
  }

  // 4. 老師後台抓取全班資料
  async function fetchTeacherDashboard(passcode) {
    if (isCloudMode()) {
      return await postToGAS({ action: "teacherDashboard", passcode: passcode });
    }
    if (passcode !== (window.APP_CONFIG.demoTeacherPasscode || "11505")) {
      return { ok: false, message: "教師密碼錯誤（體驗模式預設密碼為 11505）" };
    }
    return {
      ok: true,
      mode: "demo",
      students: (window.APP_CONFIG.demoStudents || []).filter(function (s) { return s.seat > 0; }),
      records: getLocalRecords()
    };
  }

  // 5. 本機中斷續作暫存
  function saveInProgress(seat, unitId, state) {
    try {
      var all = JSON.parse(localStorage.getItem(LOCAL_PROGRESS_KEY) || "{}");
      all[seat + "_" + unitId] = state;
      localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(all));
    } catch (e) {}
  }

  function loadInProgress(seat, unitId) {
    try {
      var all = JSON.parse(localStorage.getItem(LOCAL_PROGRESS_KEY) || "{}");
      return all[seat + "_" + unitId] || null;
    } catch (e) {
      return null;
    }
  }

  function clearInProgress(seat, unitId) {
    try {
      var all = JSON.parse(localStorage.getItem(LOCAL_PROGRESS_KEY) || "{}");
      delete all[seat + "_" + unitId];
      localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(all));
    } catch (e) {}
  }

  // 清除體驗模式本機資料（供老師測試用）
  function clearDemoRecords() {
    localStorage.removeItem(LOCAL_RECORDS_KEY);
    localStorage.removeItem(LOCAL_PROGRESS_KEY);
  }

  // 注入幾筆模擬全班體驗資料（讓老師不用自己做 20 遍就能馬上預覽診斷報表！）
  function seedDemoData() {
    var u01 = window.UNIT_DATA_REGISTRY && window.UNIT_DATA_REGISTRY["01"];
    if (!u01) return;
    var samples = [
      { seat: 1, name: "測試學生 A", profile: [0, 0, 1, 0, 0, 2, 0, 1, 0, 0] },
      { seat: 2, name: "測試學生 B", profile: [0, 0, 0, 0, 1, 0, 0, 0, 0, 1] },
      { seat: 3, name: "測試學生 C", profile: [1, 2, 3, 0, 2, 3, 1, 3, 1, 2] },
      { seat: 4, name: "測試學生 D", profile: [0, 1, 0, 0, 0, 3, 0, 1, 0, 1] },
      { seat: 5, name: "測試學生 E", profile: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0] },
      { seat: 6, name: "測試學生 F", profile: [1, 0, 2, 1, 3, 1, 2, 2, 0, 3] }
    ];
    // profile value: 0 = 一次過, 1 = 變式1過, 2 = 變式2過, 3 = 待指導
    var now = Date.now();
    var records = [];
    samples.forEach(function (st, sIdx) {
      u01.questions.forEach(function (q, qIdx) {
        var lvl = st.profile[qIdx];
        var origWrongIdx = q.original.options.findIndex(function (o, i) { return i !== q.original.answer && o.tag; });
        if (q.num === 6) origWrongIdx = 3; // 200.849 連續四捨五入迷思
        if (q.num === 3) origWrongIdx = 2; // 0.1 忘記個位
        if (q.num === 10) origWrongIdx = 1; // 2個 漏算3.25
        var s1 = q.similar[0];
        var s2 = q.similar[1];
        var s1Wrong = s1.options.findIndex(function (o, i) { return i !== s1.answer && o.tag; });
        var s2Wrong = s2.options.findIndex(function (o, i) { return i !== s2.answer && o.tag; });

        var rec = {
          timestamp: new Date(now - (6 - sIdx) * 300000 + qIdx * 18000).toISOString(),
          unitId: "01",
          seat: st.seat,
          name: st.name,
          questionNum: q.num,
          concept: q.concept,
          status: lvl === 0 ? "first_pass" : (lvl === 3 ? "needs_help" : "remedial_pass"),
          remedialUsed: lvl === 0 ? 0 : (lvl === 1 ? 1 : 2),
          durationSec: 25 + lvl * 28 + (qIdx % 4) * 7,
          origChoice: lvl === 0 ? (q.original.answer + 1) : (origWrongIdx + 1),
          origChoiceText: lvl === 0 ? q.original.options[q.original.answer].text : q.original.options[origWrongIdx].text,
          origCorrect: lvl === 0,
          origMisconception: lvl === 0 ? "" : q.original.options[origWrongIdx].tag,
          sim1Choice: lvl >= 1 ? (lvl === 1 ? s1.answer + 1 : s1Wrong + 1) : "",
          sim1Correct: lvl >= 1 ? (lvl === 1) : "",
          sim1Misconception: lvl >= 2 ? s1.options[s1Wrong].tag : "",
          sim2Choice: lvl >= 2 ? (lvl === 2 ? s2.answer + 1 : s2Wrong + 1) : "",
          sim2Correct: lvl >= 2 ? (lvl === 2) : "",
          sim2Misconception: lvl === 3 ? s2.options[s2Wrong].tag : ""
        };
        records.push(rec);
      });
    });
    saveLocalRecords(records);
  }

  window.API = {
    isCloudMode: isCloudMode,
    studentLogin: studentLogin,
    saveQuestionRecord: saveQuestionRecord,
    saveUnitSummary: saveUnitSummary,
    fetchTeacherDashboard: fetchTeacherDashboard,
    saveInProgress: saveInProgress,
    loadInProgress: loadInProgress,
    clearInProgress: clearInProgress,
    clearDemoRecords: clearDemoRecords,
    seedDemoData: seedDemoData
  };
})();
