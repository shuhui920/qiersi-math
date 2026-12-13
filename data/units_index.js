// 全學期 14 回單元索引 ＋ 動態按需載入器（掃碼進入哪一回就只下載該回題庫，行動網路最快！）
window.UNITS_INDEX = [
  { id: "01", title: "第 1 單元：多位小數與加減", shortTitle: "多位小數與加減", ready: true, questionCount: 10 },
  { id: "02", title: "第 2 單元：因數與公因數", shortTitle: "因數與公因數", ready: true, questionCount: 10 },
  { id: "03", title: "第 3 單元：倍數與公倍數", shortTitle: "倍數與公倍數", ready: true, questionCount: 10 },
  { id: "04", title: "第 4 單元(上)：擴分約分與分數意義", shortTitle: "擴分約分與分數意義", ready: true, questionCount: 10 },
  { id: "05", title: "第 4 單元(下)：通分比較與分數數線", shortTitle: "通分比較與分數數線", ready: true, questionCount: 10 },
  { id: "06", title: "第 5 單元(上)：三角形與多邊形邊角推理", shortTitle: "三角形與多邊形", ready: true, questionCount: 10 },
  { id: "07", title: "第 5 單元(下)：扇形圓心角與複合幾何", shortTitle: "扇形與複合幾何", ready: true, questionCount: 10 },
  { id: "08", title: "第 6 單元：異分母分數的加減", shortTitle: "異分母分數加減", ready: true, questionCount: 10 },
  { id: "09", title: "第 7 單元：線對稱圖形", shortTitle: "線對稱圖形", ready: true, questionCount: 10 },
  { id: "10", title: "第 8 單元(上)：整數四則併式與情境列式", shortTitle: "整數四則併式", ready: true, questionCount: 10 },
  { id: "11", title: "第 8 單元(下)：運算性質連除與分配律", shortTitle: "連除與分配律", ready: true, questionCount: 10 },
  { id: "12", title: "第 9 單元(上)：底高辨識與基本圖形面積", shortTitle: "底高與基本面積", ready: true, questionCount: 10 },
  { id: "13", title: "第 9 單元(下)：等底等高切割與反推面積", shortTitle: "切割與反推面積", ready: true, questionCount: 10 },
  { id: "14", title: "第 10 單元：柱體、錐體和球", shortTitle: "柱體錐體和球", ready: true, questionCount: 10 }
];

window.UNIT_DATA_REGISTRY = window.UNIT_DATA_REGISTRY || {};

// 動態載入指定單元題庫 JS（已載入則直接回傳，避免重複下載）
window.loadUnitData = function (unitId) {
  var id = String(unitId).padStart(2, "0");
  if (window.UNIT_DATA_REGISTRY[id]) {
    return Promise.resolve(window.UNIT_DATA_REGISTRY[id]);
  }
  return new Promise(function (resolve, reject) {
    var script = document.createElement("script");
    script.src = "data/unit" + id + ".js?v=20261213";
    script.onload = function () {
      if (window.UNIT_DATA_REGISTRY[id]) resolve(window.UNIT_DATA_REGISTRY[id]);
      else reject(new Error("單元 " + id + " 題庫載入異常"));
    };
    script.onerror = function () {
      reject(new Error("無法載入第 " + id + " 回題庫檔案"));
    };
    document.head.appendChild(script);
  });
};
