// =========================================================================
// 齊而思五上數學・學力檢測線上精熟闖關系統 設定檔
// =========================================================================
// 【設定說明】
// 1. 還沒串接 Google 試算表前，GAS_URL 保持空字串 ""，系統會自動啟用「本機體驗模式」，
//    讓老師直接在本機點開 index.html / teacher.html 就能完整試玩與檢視診斷報表！
// 2. 完成《上線與設定指南.md》中的 Google Apps Script 部署後，
//    只要把取得的網頁應用程式網址貼到下方 GAS_URL 引號內，即可啟用全班雲端紀錄與生日驗證！

window.APP_CONFIG = {
  // 班級標題
  className: "115學年度 五年齊而思",
  appTitle: "五上數學學力檢測・精熟闖關",

  // Google Apps Script 網頁應用程式網址（已連線至 115五上齊而思_數學精熟紀錄）
  GAS_URL: "https://script.google.com/macros/s/AKfycbzpPl6-iz6e2-zatxvdzQit6TVNukfN7ubtUTSKciB74lvJ9-pDRuyrOfgjmrs6ShiR/exec",

  // 解析閱讀倒數秒數（防止學生不看解析直接狂點下一題）
  explanationReadSeconds: 5,

  // 每題最多挑戰幾題類似題（老師指定：以做二題為原則，不行就跳下一題並記錄待指導）
  maxRemedialAttempts: 2,

  // 離線/體驗模式用的匿名測試帳號（正式接上 GAS 後，全班 24 位學生名單與生日皆只存於老師私有的 Google 試算表，不暴露於公開網站）
  demoStudents: [
    { seat: 0, name: "老師測試帳號", birthday: "0000" },
    { seat: 1, name: "測試學生 A", birthday: "0101" },
    { seat: 2, name: "測試學生 B", birthday: "0102" },
    { seat: 3, name: "測試學生 C", birthday: "0103" },
    { seat: 4, name: "測試學生 D", birthday: "0104" },
    { seat: 5, name: "測試學生 E", birthday: "0105" },
    { seat: 6, name: "測試學生 F", birthday: "0106" }
  ],

  // 體驗模式老師儀表板預設密碼（正式上線後改由 Google 試算表「系統設定」管理）
  demoTeacherPasscode: "11505"
};
