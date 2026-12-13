// =========================================================================
// 第 08 回：第 6 單元 異分母分數的加減（學力架構・全新改數原創題庫＋圖表破題版）
// 10 題同架構改數主體題 ＋ 20 題變式類似題 ＝ 30 題（每題附專屬 SVG 圖解與選項迷思標籤）
// =========================================================================
(function () {
  var S = window.MATH_SVG;

  // -------------------- 題目與解析專屬 SVG 產生器 --------------------

  // Q4 / Q6 等量平衡天平圖（比較兩分數，再推導未知數大小）
  function expEqBalanceSVG(title, row1, row2, footer) {
    function drawRow(r, y) {
      return (
        '<rect x="20" y="' + y + '" width="500" height="50" rx="10" fill="#ffffff" stroke="' + r.col + '" stroke-width="2"/>' +
        '<text x="36" y="' + (y + 22) + '" font-size="13.5" font-weight="900" fill="#0f172a">' + r.eq + '</text>' +
        '<text x="36" y="' + (y + 42) + '" font-size="12" font-weight="700" fill="#475569">' + r.reason + '</text>' +
        '<rect x="385" y="' + (y + 8) + '" width="122" height="34" rx="8" fill="' + r.bg + '"/>' +
        '<text x="446" y="' + (y + 30) + '" text-anchor="middle" font-size="15" font-weight="900" fill="' + r.col + '">' + r.res + '</text>'
      );
    }
    var body = drawRow(row1, 38) + drawRow(row2, 98);
    return S.wrap(title, body, footer, 180);
  }

  // Q5 / Q10 清晰分數數線圖（大格粗線＋小格細線，支援題目附圖與解析間隔跳格圖）
  function makeFracNumLineSVG(startInt, unitCount, subDiv, marks, showSpanInfo) {
    var totalTicks = unitCount * subDiv;
    var x1 = 44, x2 = 496, span = x2 - x1;
    var step = span / totalTicks;
    var y = showSpanInfo ? 96 : 84;
    var body =
      '<line x1="26" y1="' + y + '" x2="514" y2="' + y + '" stroke="#1e293b" stroke-width="2.5"/>' +
      '<polygon points="514,' + (y - 6) + ' 526,' + y + ' 514,' + (y + 6) + '" fill="#1e293b"/>';
    for (var i = 0; i <= totalTicks; i++) {
      var tx = x1 + i * step;
      var isMajor = (i % subDiv === 0);
      body += '<line x1="' + tx.toFixed(1) + '" y1="' + (y - (isMajor ? 13 : 7)) + '" x2="' + tx.toFixed(1) + '" y2="' + (y + (isMajor ? 13 : 7)) + '" stroke="' + (isMajor ? "#0f172a" : "#64748b") + '" stroke-width="' + (isMajor ? 2.6 : 1.5) + '"/>';
      if (isMajor) {
        var val = startInt + (i / subDiv);
        body += '<text x="' + tx.toFixed(1) + '" y="' + (y + 30) + '" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">' + val + '</text>';
      }
    }
    marks.forEach(function (m) {
      var mx = x1 + m.tick * step;
      body +=
        '<text x="' + mx.toFixed(1) + '" y="' + (y - 36) + '" text-anchor="middle" font-size="15" font-weight="900" fill="' + m.col + '">' + m.label + '</text>' +
        '<line x1="' + mx.toFixed(1) + '" y1="' + (y - 30) + '" x2="' + mx.toFixed(1) + '" y2="' + (y - 7) + '" stroke="' + m.col + '" stroke-width="2.2"/>' +
        '<circle cx="' + mx.toFixed(1) + '" cy="' + y + '" r="5.5" fill="' + m.col + '"/>';
    });
    if (showSpanInfo) {
      var ax = x1 + marks[0].tick * step;
      var bx = x1 + marks[1].tick * step;
      var midX = (ax + bx) / 2;
      body +=
        '<path d="M ' + ax.toFixed(1) + ' ' + (y - 10) + ' Q ' + midX.toFixed(1) + ' ' + (y - 52) + ' ' + bx.toFixed(1) + ' ' + (y - 10) + '" fill="none" stroke="#059669" stroke-width="2.6" stroke-dasharray="5 3"/>' +
        '<rect x="' + (midX - 66).toFixed(1) + '" y="' + (y - 54) + '" width="132" height="22" rx="6" fill="#dcfce7" stroke="#059669"/>' +
        '<text x="' + midX.toFixed(1) + '" y="' + (y - 39) + '" text-anchor="middle" font-size="12" font-weight="900" fill="#065f46">' + showSpanInfo.spanText + '</text>';
      return S.wrap(showSpanInfo.title, body, showSpanInfo.footer, 166);
    }
    return (
      '<svg viewBox="0 0 540 132" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="132" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q2 / Q7 / Q8 與 1 互補「缺口比較圖」
  function expComplementOneSVG(title, items, footer) {
    var body = "";
    items.forEach(function (it, idx) {
      var y = 40 + idx * 32;
      var fullW = 260;
      var fillW = Math.round(fullW * it.ratio);
      var gapW = fullW - fillW;
      var bg = it.hi ? "#ecfdf5" : "#ffffff";
      var stroke = it.hi ? "#059669" : "#cbd5e1";
      body +=
        '<rect x="16" y="' + (y - 4) + '" width="508" height="28" rx="6" fill="' + bg + '" stroke="' + stroke + '"/>' +
        '<text x="26" y="' + (y + 15) + '" font-size="13" font-weight="800" fill="#0f172a">' + it.name + '</text>' +
        '<rect x="135" y="' + (y + 2) + '" width="' + fillW + '" height="16" rx="3" fill="' + it.col + '" fill-opacity="0.82"/>' +
        '<rect x="' + (135 + fillW) + '" y="' + (y + 2) + '" width="' + gapW + '" height="16" rx="3" fill="#fee2e2" stroke="#e11d48" stroke-dasharray="3 2"/>' +
        '<text x="408" y="' + (y + 15) + '" font-size="12.5" font-weight="800" fill="' + (it.hi ? "#059669" : "#be123c") + '">離 1 缺 ' + it.gap + (it.tag ? " " + it.tag : "") + '</text>';
    });
    return S.wrap(title, body, footer, 66 + items.length * 32);
  }

  // ==================== 單元題庫資料 ====================
  window.UNIT_DATA_REGISTRY["08"] = {
    unitId: "08",
    unitTitle: "第 6 單元：異分母分數的加減",
    roundLabel: "第 08 回",
    summaryFocus: "核心概念：全班人數拆分、與 1 互補找最大最小、以 1/2 裁判分類、等量補償比較與分數數線間隔",
    questions: [
      // ==================== 第 1 題 ====================
      {
        num: 1,
        source: "學力架構仿寫-Q1",
        typeBadge: "🔵 概念＋簡算",
        concept: "部分與整體人數拆分與單位分數差",
        guidingQuestion: "全班 15 人裡有 6 人參加合唱團，那沒參加的是 15 人還是 9 人？先分清楚人數再通分！",
        original: {
          stem: "為了慶祝合唱比賽得獎，老師買了兩個一樣大的蛋糕，其中一個平分給 6 位合唱團同學，另一個平分給其餘沒參加的同學。已知全班共有 15 位同學，請問合唱團同學每人比沒參加的同學多分到幾個蛋糕？",
          options: [
            { text: "1/3 個", tag: "直接將分母相減（9−6＝3）", feedback: "異分母分數不能直接把分母 9−6＝3 喔！要先通分成分母 18！" },
            { text: "1/10 個", tag: "漏算剩餘人數（誤把全班 15 當沒參加人數）", feedback: "沒參加的是 15−6＝9 人（不是 15 人喔），要算 1/6 − 1/9！" },
            { text: "1/18 個", tag: null, feedback: "完全正確！沒參加有 15−6＝9 人，每人相差 1/6 − 1/9 ＝ 3/18 − 2/18 ＝ 1/18 個！" },
            { text: "5/18 個", tag: "把「多分到（相減）」誤算成相加", feedback: "3/18 ＋ 2/18 ＝ 5/18 是合起來，題目問的是「多分到」多少（相減）！" }
          ],
          answer: 2,
          explanationSvg: S.stepFlow("先拆分「沒參加的人數」，再通分求差！", [
            { title: "步驟 1：沒參加人數", expr: "15 − 6 ＝ 9 人" },
            { title: "步驟 2：每人分得量", expr: "1/6 個 vs 1/9 個" },
            { title: "步驟 3：通分求差", expr: "3/18 − 2/18 ＝ 1/18", highlight: true }
          ], "合唱團每人比沒參加的多分到 1/18 個蛋糕！"),
          explanation: "一句話記住：先用全班 15 減 6 得沒參加 9 人，再算 1/6 − 1/9 ＝ 1/18 個！"
        },
        similar: [
          {
            stem: "露營小隊共有 20 人，隊長準備兩條一樣大的法國麵包，一條平分給 8 位負責搭帳篷的隊員，另一條平分給沒搭帳篷的隊員。請問搭帳篷隊員每人比沒搭帳篷隊員多分到幾條麵包？",
            options: [
              { text: "1/4 條", tag: "直接將分母相減（12−8＝4）", feedback: "不能拿分母 12−8＝4 喔！1/8 − 1/12 要先通分到 24！" },
              { text: "3/40 條", tag: "漏算剩餘人數（誤把全隊 20 當沒搭人數）", feedback: "20 人裡有 8 人搭帳篷，沒搭帳篷的是 20−8＝12 人，不是 20 人喔！" },
              { text: "1/24 條", tag: null, feedback: "算得又快又準！沒搭帳篷有 12 人，1/8 − 1/12 ＝ 3/24 − 2/24 ＝ 1/24 條！" },
              { text: "5/24 條", tag: "把「多分到（相減）」誤算成相加", feedback: "5/24 是 1/8 ＋ 1/12，題目問的是「多分到」多少，要用減法喔！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("全隊 20 人 ＝ 搭帳篷 8 人 ＋ 沒搭帳篷 12 人", [
              { title: "步驟 1：拆分人數", expr: "20 − 8 ＝ 12 人" },
              { title: "步驟 2：每人分得量", expr: "1/8 條 vs 1/12 條" },
              { title: "步驟 3：通分相減", expr: "3/24 − 2/24 ＝ 1/24", highlight: true }
            ], "搭帳篷隊員每人多分到 1/24 條麵包！"),
            explanation: "一句話記住：先算沒搭帳篷 20−8＝12 人，再通分算 1/8 − 1/12 ＝ 1/24 條！"
          },
          {
            stem: "桌遊社共有 14 位社員，老師買了兩大盒一樣的草莓派，一盒平分給 4 位得獎社員，另一盒平分給沒得獎的社員。請問得獎社員每人比沒得獎社員多分到幾盒？",
            options: [
              { text: "1/6 盒", tag: "直接將分母相減（10−4＝6）", feedback: "不能把分母直接 10−4＝6 喔！要先通分成分母 20 再相減！" },
              { text: "5/28 盒", tag: "漏算剩餘人數（誤把全社 14 當沒得獎人數）", feedback: "沒得獎的人數是 14−4＝10 人，不是 14 人喔！" },
              { text: "7/20 盒", tag: "把「多分到（相減）」誤算成相加", feedback: "5/20 ＋ 2/20 ＝ 7/20 是合起來，記得要用減法算相差！" },
              { text: "3/20 盒", tag: null, feedback: "滿分過關！沒得獎有 10 人，1/4 − 1/10 ＝ 5/20 − 2/20 ＝ 3/20 盒！" }
            ],
            answer: 3,
            explanationSvg: S.stepFlow("全社 14 人 ＝ 得獎 4 人 ＋ 沒得獎 10 人", [
              { title: "步驟 1：拆分人數", expr: "14 − 4 ＝ 10 人" },
              { title: "步驟 2：每人分得量", expr: "1/4 盒 vs 1/10 盒" },
              { title: "步驟 3：通分相減", expr: "5/20 − 2/20 ＝ 3/20", highlight: true }
            ], "得獎社員每人多分到 3/20 盒草莓派！"),
            explanation: "一句話記住：沒得獎人數是 14−4＝10 人，故差為 1/4 − 1/10 ＝ 3/20 盒！"
          }
        ]
      },

      // ==================== 第 2 題 ====================
      {
        num: 2,
        source: "學力架構仿寫-Q2",
        typeBadge: "🔵 概念＋簡算",
        concept: "與 1 互補法找最重與最輕再求差",
        guidingQuestion: "四種水果都只差 1 小份就滿 1 公斤！哪一個「缺口最大（最輕）」？哪一個「缺口最小（最重）」？",
        original: {
          stem: "芒果重 5/6 公斤，木瓜重 7/8 公斤，芭樂重 3/4 公斤，葡萄柚重 9/10 公斤。請問最重的水果比最輕的水果重多少公斤？",
          options: [
            { text: "1/12 公斤", tag: "找錯最重水果（誤把 5/6 當最重）", feedback: "葡萄柚 9/10 離 1 只缺 1/10，比芒果 5/6 重多了喔！" },
            { text: "1/8 公斤", tag: "找錯最重水果（誤把 7/8 當最重）", feedback: "葡萄柚 9/10 比木瓜 7/8 更接近 1 公斤，才是最重的！" },
            { text: "3/20 公斤", tag: null, feedback: "巧算成功！最重 9/10（缺 1/10）、最輕 3/4（缺 1/4），相差＝1/4 − 1/10 ＝ 3/20 公斤！" },
            { text: "1 又 13/20 公斤", tag: "看錯題意將最重與最輕相加", feedback: "題目問最重比最輕「重多少」（相減），不是合起來多重喔！" }
          ],
          answer: 2,
          explanationSvg: expComplementOneSVG("不用全部通分！直接看「離 1 公斤缺多少」", [
            { name: "芭樂 3/4", ratio: 0.75, col: "#f59e0b", gap: "1/4", tag: "(最輕)", hi: true },
            { name: "芒果 5/6", ratio: 0.833, col: "#3b82f6", gap: "1/6" },
            { name: "木瓜 7/8", ratio: 0.875, col: "#8b5cf6", gap: "1/8" },
            { name: "葡萄柚 9/10", ratio: 0.9, col: "#10b981", gap: "1/10", tag: "(最重)", hi: true }
          ], "9/10 − 3/4 ＝ 1/4 − 1/10 ＝ 5/20 − 2/20 ＝ 3/20 公斤！"),
          explanation: "一句話記住：缺口越小越重（9/10）、缺口越大越輕（3/4），兩者差就是 1/4 − 1/10 ＝ 3/20 公斤！"
        },
        similar: [
          {
            stem: "橘子重 4/5 公斤，水蜜桃重 5/6 公斤，蘋果重 2/3 公斤，文旦重 8/9 公斤。請問最重的水果比最輕的水果重多少公斤？",
            options: [
              { text: "2/15 公斤", tag: "找錯最重水果（誤把 4/5 當最重）", feedback: "文旦 8/9 離 1 只缺 1/9，是最重的水果喔！" },
              { text: "1/6 公斤", tag: "找錯最重水果（誤把 5/6 當最重）", feedback: "8/9 比 5/6 缺口更小，最重的是文旦 8/9 喔！" },
              { text: "2/9 公斤", tag: null, feedback: "太棒了！最重文旦 8/9、最輕蘋果 2/3，相差 8/9 − 6/9 ＝ 2/9 公斤！" },
              { text: "1 又 5/9 公斤", tag: "看錯題意將最重與最輕相加", feedback: "8/9 ＋ 2/3 ＝ 1 又 5/9 是總重，題目問的是「重多少」（相減）！" }
            ],
            answer: 2,
            explanationSvg: expComplementOneSVG("比「離 1 的缺口」一秒抓出最重與最輕！", [
              { name: "蘋果 2/3", ratio: 0.667, col: "#f59e0b", gap: "1/3", tag: "(最輕)", hi: true },
              { name: "橘子 4/5", ratio: 0.8, col: "#3b82f6", gap: "1/5" },
              { name: "水蜜桃 5/6", ratio: 0.833, col: "#8b5cf6", gap: "1/6" },
              { name: "文旦 8/9", ratio: 0.889, col: "#10b981", gap: "1/9", tag: "(最重)", hi: true }
            ], "8/9 − 2/3 ＝ 8/9 − 6/9 ＝ 2/9 公斤！"),
            explanation: "一句話記住：缺口最小的 8/9 最重、缺口最大的 2/3 最輕，相差 8/9 − 6/9 ＝ 2/9 公斤！"
          },
          {
            stem: "四袋豆子重量分別是：紅豆 6/7 公斤、綠豆 3/4 公斤、黑豆 4/5 公斤、黃豆 11/12 公斤。最重比最輕重多少公斤？",
            options: [
              { text: "1/20 公斤", tag: "找錯最重豆子（誤把 4/5 當最重）", feedback: "黃豆 11/12 離 1 只缺 1/12，才是最重的喔！" },
              { text: "1/12 公斤", tag: "把最重豆子的缺口當成答案", feedback: "1/12 是黃豆離 1 公斤的缺口，還要跟綠豆缺口 1/4 相減喔！" },
              { text: "1/6 公斤", tag: null, feedback: "完美約分！11/12 − 3/4 ＝ 11/12 − 9/12 ＝ 2/12 ＝ 1/6 公斤！" },
              { text: "1 又 2/3 公斤", tag: "看錯題意將最重與最輕相加", feedback: "11/12 ＋ 3/4 ＝ 1 又 2/3 是相加，題目問的是「重多少」（相減）！" }
            ],
            answer: 2,
            explanationSvg: expComplementOneSVG("比缺口：1/4 最大（最輕）、1/12 最小（最重）", [
              { name: "綠豆 3/4", ratio: 0.75, col: "#f59e0b", gap: "1/4", tag: "(最輕)", hi: true },
              { name: "黑豆 4/5", ratio: 0.8, col: "#3b82f6", gap: "1/5" },
              { name: "紅豆 6/7", ratio: 0.857, col: "#8b5cf6", gap: "1/7" },
              { name: "黃豆 11/12", ratio: 0.917, col: "#10b981", gap: "1/12", tag: "(最重)", hi: true }
            ], "11/12 − 3/4 ＝ 2/12 ＝ 1/6 公斤（別忘了約分！）"),
            explanation: "一句話記住：最重 11/12 減最輕 3/4 ＝ 2/12，約分後就是 1/6 公斤！"
          }
        ]
      },

      // ==================== 第 3 題 ====================
      {
        num: 3,
        source: "學力架構仿寫-Q3",
        typeBadge: "🔵 概念＋簡算",
        concept: "以 1/2 當裁判快速分類再相加",
        guidingQuestion: "千萬別把三個醜分母一起通分！先用「1/2（一半）」當裁判，誰超過一半、誰不到一半？",
        original: {
          stem: "請問 4/8、3/7、5/9 這三個分數中，最大分數和最小分數的和是多少？",
          options: [
            { text: "8/16", tag: "分子加分子、分母加分母", feedback: "分數相加絕不能「分子加分子、分母加分母」喔！要通分成分母 63！" },
            { text: "13/14", tag: "找錯最大分數（誤加 4/8 與 3/7）", feedback: "4/8 剛好是一半（1/2），5/9 超過一半才是最大的喔！" },
            { text: "1 又 1/18", tag: "找錯最小分數（誤加 4/8 與 5/9）", feedback: "3/7 不到一半（7 的一半是 3.5），比 4/8 更小，才是最小的喔！" },
            { text: "62/63", tag: null, feedback: "秒殺分類！5/9（大於一半）＋ 3/7（小於一半）＝ 35/63 ＋ 27/63 ＝ 62/63！" }
          ],
          answer: 3,
          explanationSvg: S.stepFlow("請出「1/2 裁判」一秒排好大小，免硬算三個分母通分！", [
            { title: "不到一半（最小）", expr: "3/7（3＜3.5）" },
            { title: "剛好一半（中間）", expr: "4/8 ＝ 1/2" },
            { title: "超過一半（最大）", expr: "5/9（5＞4.5）", highlight: true }
          ], "最大 ＋ 最小 ＝ 5/9 ＋ 3/7 ＝ 35/63 ＋ 27/63 ＝ 62/63！"),
          explanation: "一句話記住：用 1/2 當裁判分出最大 5/9 與最小 3/7，通分相加得 62/63！"
        },
        similar: [
          {
            stem: "請問 5/10、5/11、4/7 這三個分數中，最大分數和最小分數的和是多少？",
            options: [
              { text: "9/18", tag: "分子加分子、分母加分母", feedback: "分數加法必須先通分！不能把 4＋5 寫分子、7＋11 寫分母喔！" },
              { text: "21/22", tag: "找錯最大分數（誤加 5/10 與 5/11）", feedback: "4/7 超過一半（7 的一半是 3.5），比 5/10 更大喔！" },
              { text: "1 又 2/77", tag: null, feedback: "完全正確！最大 4/7 ＋ 最小 5/11 ＝ 44/77 ＋ 35/77 ＝ 79/77 ＝ 1 又 2/77！" },
              { text: "1 又 1/14", tag: "找錯最小分數（誤加 5/10 與 4/7）", feedback: "5/11 不到一半（11 的一半是 5.5），比 5/10 小，才是最小的喔！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("用 1/2 裁判法，立刻挑出最大 4/7 與最小 5/11", [
              { title: "不到一半（最小）", expr: "5/11（5＜5.5）" },
              { title: "剛好一半（中間）", expr: "5/10 ＝ 1/2" },
              { title: "超過一半（最大）", expr: "4/7（4＞3.5）", highlight: true }
            ], "4/7 ＋ 5/11 ＝ 44/77 ＋ 35/77 ＝ 79/77 ＝ 1 又 2/77！"),
            explanation: "一句話記住：4/7＞1/2＞5/11，直接算 4/7＋5/11 ＝ 79/77 ＝ 1 又 2/77！"
          },
          {
            stem: "請問 6/12、4/9、6/11 這三個分數中，最大分數和最小分數的和是多少？",
            options: [
              { text: "98/99", tag: null, feedback: "太棒了！最大 6/11（過半）＋ 最小 4/9（未過半）＝ 54/99 ＋ 44/99 ＝ 98/99！" },
              { text: "10/20", tag: "分子加分子、分母加分母", feedback: "異分母相加一定要先通分到 99，不能直接分子加分子、分母加分母！" },
              { text: "17/18", tag: "找錯最大分數（誤加 6/12 與 4/9）", feedback: "6/11 超過一半（11 的一半是 5.5），比 6/12 大，才是最重的喔！" },
              { text: "1 又 1/22", tag: "找錯最小分數（誤加 6/12 與 6/11）", feedback: "4/9 不到一半（9 的一半是 4.5），才是最小的分數喔！" }
            ],
            answer: 0,
            explanationSvg: S.stepFlow("用 1/2 裁判法快速鎖定最大與最小", [
              { title: "不到一半（最小）", expr: "4/9（4＜4.5）" },
              { title: "剛好一半（中間）", expr: "6/12 ＝ 1/2" },
              { title: "超過一半（最大）", expr: "6/11（6＞5.5）", highlight: true }
            ], "6/11 ＋ 4/9 ＝ 54/99 ＋ 44/99 ＝ 98/99！"),
            explanation: "一句話記住：以 1/2 為基準找出最大 6/11 與最小 4/9，通分相加得 98/99！"
          }
        ]
      },

      // ==================== 第 4 題 ====================
      {
        num: 4,
        source: "學力架構仿寫-Q4",
        typeBadge: "🟢 純概念免算",
        concept: "等量平衡與補償思維",
        guidingQuestion: "減法看「花錢」（花得多還剩一樣多＝原本較有錢）；加法看「墊磚塊」（墊得厚才一樣高＝原本較矮）！",
        original: {
          stem: "已知 甲 − 5/6 ＝ 乙 − 3/4，丙 ＋ 4/5 ＝ 丁 ＋ 2/3。\n請問下列敘述何者正確？",
          options: [
            { text: "甲比乙大，丙比丁大", tag: "加法補償方向想反（誤認加多原本也大）", feedback: "丙要加比較多的 4/5 才跟丁一樣大，所以丙原本其實比丁小喔！" },
            { text: "甲比乙大，丙比丁小", tag: null, feedback: "完全免列式秒殺！5/6＞3/4 所以甲花得多原本大；4/5＞2/3 所以丙補得多原本小！" },
            { text: "甲比乙小，丙比丁大", tag: "加減補償方向雙雙想反", feedback: "花越多還剩一樣多代表原本錢越多（甲＞乙）；補越多才平手代表原本越少（丙＜丁）！" },
            { text: "甲比乙小，丙比丁小", tag: "減法補償方向想反", feedback: "5/6＞3/4，甲被扣掉的比較多卻還跟乙平手，代表甲原本比乙大喔！" }
          ],
          answer: 1,
          explanationSvg: expEqBalanceSVG("等號就是天平平手：減法「扣多原大」、加法「補多原小」",
            { eq: "甲 − 5/6 ＝ 乙 − 3/4", reason: "因為 5/6 ＞ 3/4（甲花得比較多，剩下卻一樣）", res: "甲 ＞ 乙", col: "#1d4ed8", bg: "#dbeafe" },
            { eq: "丙 ＋ 4/5 ＝ 丁 ＋ 2/3", reason: "因為 4/5 ＞ 2/3（丙要補比較多，才跟丁平手）", res: "丙 ＜ 丁", col: "#059669", bg: "#dcfce7" },
            "結論：甲比乙大，丙比丁小！"),
          explanation: "一句話記住：等式平手時，減法「扣越多、原本越大」，加法「補越多、原本越小」！"
        },
        similar: [
          {
            stem: "已知 A − 2/5 ＝ B − 3/4，C ＋ 3/7 ＝ D ＋ 5/8。\n請問下列敘述何者正確？",
            options: [
              { text: "A 比 B 大，C 比 D 大", tag: "減法補償方向想反", feedback: "2/5＜1/2＜3/4，B 扣掉的比較多卻跟 A 剩一樣多，所以 B 原本比較大（A＜B）！" },
              { text: "A 比 B 大，C 比 D 小", tag: "加減補償方向雙雙想反", feedback: "用 1/2 當裁判：2/5＜3/4（B 扣多→B 大）；3/7＜5/8（D 補多→D 小）！" },
              { text: "A 比 B 小，C 比 D 大", tag: null, feedback: "太厲害了！3/4＞2/5（B 扣多故 A＜B）；5/8＞3/7（D 補多故 C＞D）！" },
              { text: "A 比 B 小，C 比 D 小", tag: "加法補償方向想反", feedback: "3/7 不到一半、5/8 超過一半，C 只要補少少的就追平 D，所以 C 原本比較大！" }
            ],
            answer: 2,
            explanationSvg: expEqBalanceSVG("先用 1/2 裁判比已知分數，再套補償口訣！",
              { eq: "A − 2/5 ＝ B − 3/4", reason: "2/5 ＜ 1/2 ＜ 3/4（B 花得多，原本較有錢）", res: "A ＜ B", col: "#1d4ed8", bg: "#dbeafe" },
              { eq: "C ＋ 3/7 ＝ D ＋ 5/8", reason: "3/7 ＜ 1/2 ＜ 5/8（D 要墊很厚才平手，原本較矮）", res: "C ＞ D", col: "#059669", bg: "#dcfce7" },
              "結論：A 比 B 小，C 比 D 大！"),
            explanation: "一句話記住：B 扣得多所以 A＜B，D 補得多所以 C＞D！"
          },
          {
            stem: "已知 甲 − 7/8 ＝ 乙 − 4/5，丙 ＋ 5/9 ＝ 丁 ＋ 3/7。\n請問下列敘述何者正確？",
            options: [
              { text: "甲比乙大，丙比丁大", tag: "加法補償方向想反", feedback: "5/9 超過一半、3/7 不到一半，丙補得比丁多才平手，所以丙原本較小喔！" },
              { text: "甲比乙大，丙比丁小", tag: null, feedback: "答對了！7/8＞4/5 → 甲＞乙；5/9＞3/7 → 丙＜丁！" },
              { text: "甲比乙小，丙比丁大", tag: "加減補償方向雙雙想反", feedback: "記得口訣：減法扣多原本大，加法補多原本小喔！" },
              { text: "甲比乙小，丙比丁小", tag: "分數大小比較錯誤（7/8 vs 4/5）", feedback: "7/8 離 1 只缺 1/8，4/5 缺 1/5，所以 7/8＞4/5，甲扣得多故甲＞乙！" }
            ],
            answer: 1,
            explanationSvg: expEqBalanceSVG("比分數＋補償口訣，全程零計算！",
              { eq: "甲 − 7/8 ＝ 乙 − 4/5", reason: "缺口 1/8 ＜ 1/5 → 7/8 ＞ 4/5（甲扣得多）", res: "甲 ＞ 乙", col: "#1d4ed8", bg: "#dbeafe" },
              { eq: "丙 ＋ 5/9 ＝ 丁 ＋ 3/7", reason: "5/9 ＞ 1/2 ＞ 3/7（丙補得多）", res: "丙 ＜ 丁", col: "#059669", bg: "#dcfce7" },
              "結論：甲比乙大，丙比丁小！"),
            explanation: "一句話記住：7/8＞4/5 得甲＞乙，5/9＞3/7 得丙＜丁！"
          }
        ]
      },

      // ==================== 第 5 題 ====================
      {
        num: 5,
        source: "學力架構仿寫-Q5",
        typeBadge: "🟢 純概念免算",
        concept: "數線大小順序直觀判錯",
        guidingQuestion: "數線上越往右邊數字越大！看看 A 和 B 誰在左邊，「小的減大的」有可能等於正分數嗎？",
        original: {
          stem: "如圖是一條數線（每大格平分成 4 小格），關於 A 和 B 的關係，下列哪一個選項是「錯誤」的？",
          svg: makeFracNumLineSVG(4, 2, 4, [
            { tick: 3, label: "A", col: "#2563eb" },
            { tick: 5, label: "B", col: "#dc2626" }
          ], null),
          options: [
            { text: "A ＜ 5，但 B ＞ 5，所以 B ＞ A。", tag: "數線左右大小方向混淆", feedback: "數線上越右越大，A 在 5 左邊、B 在 5 右邊，B ＞ A 是完全正確的喔！" },
            { text: "A ＋ B ＝ 10。", tag: "帶分數加法計算失誤", feedback: "A＝4 又 3/4、B＝5 又 1/4，合起來剛好 9 ＋ 4/4 ＝ 10，是正確的喔！" },
            { text: "A − B ＝ 1/2。", tag: null, feedback: "免算秒殺！A 在 B 的左邊代表 A ＜ B，小的減大的不可能等於正的 1/2！" },
            { text: "B − A ＝ 1/2。", tag: "數線間隔計算失誤", feedback: "從 A 到 B 剛好隔 2 小格＝2/4＝1/2，所以 B − A ＝ 1/2 是正確的喔！" }
          ],
          answer: 2,
          explanationSvg: makeFracNumLineSVG(4, 2, 4, [
            { tick: 3, label: "A(4又3/4)", col: "#2563eb" },
            { tick: 5, label: "B(5又1/4)", col: "#dc2626" }
          ], { title: "數線越往右越大：A 在左邊（小）、B 在右邊（大）", spanText: "B − A ＝ 2/4 ＝ 1/2", footer: "因為 A ＜ B，所以「A − B」不可能是正數 1/2！" }),
          explanation: "一句話記住：數線上 A 在 B 左邊代表 A＜B，小數減大數不可能得到正數，一眼抓出 A−B＝1/2 錯誤！"
        },
        similar: [
          {
            stem: "如圖是一條數線（每大格平分成 5 小格），關於 P 和 Q 的關係，下列哪一個敘述是「錯誤」的？",
            svg: makeFracNumLineSVG(7, 2, 5, [
              { tick: 3, label: "P", col: "#2563eb" },
              { tick: 7, label: "Q", col: "#dc2626" }
            ], null),
            options: [
              { text: "P ＜ 8，但 Q ＞ 8，所以 Q ＞ P。", tag: "數線左右大小方向混淆", feedback: "P 在 8 左邊、Q 在 8 右邊，Q 比 P 大是正確的喔！" },
              { text: "P ＋ Q ＝ 16。", tag: "帶分數加法計算失誤", feedback: "P＝7 又 3/5、Q＝8 又 2/5，合起來剛好 15 ＋ 5/5 ＝ 16，正確喔！" },
              { text: "Q − P ＝ 4/5。", tag: "數線間隔計算失誤", feedback: "P 到 Q 之間隔了 4 小格＝4/5，所以 Q − P ＝ 4/5 是正確的喔！" },
              { text: "P − Q ＝ 4/5。", tag: null, feedback: "火眼金睛！P 在 Q 左邊（P ＜ Q），小的減大的絕不會等於正的 4/5！" }
            ],
            answer: 3,
            explanationSvg: makeFracNumLineSVG(7, 2, 5, [
              { tick: 3, label: "P(7又3/5)", col: "#2563eb" },
              { tick: 7, label: "Q(8又2/5)", col: "#dc2626" }
            ], { title: "P 在左邊（小）、Q 在右邊（大）", spanText: "Q − P ＝ 4/5", footer: "大減小才是 Q − P ＝ 4/5，小減大（P − Q）絕不會是正的 4/5！" }),
            explanation: "一句話記住：數線上右大左小，P＜Q 所以「P − Q ＝ 4/5」一定是錯的！"
          },
          {
            stem: "如圖是一條數線（每大格平分成 6 小格），關於甲和乙的關係，下列哪一個敘述是「錯誤」的？",
            svg: makeFracNumLineSVG(2, 2, 6, [
              { tick: 5, label: "甲", col: "#2563eb" },
              { tick: 7, label: "乙", col: "#dc2626" }
            ], null),
            options: [
              { text: "甲 ＜ 3，但 乙 ＞ 3，所以 乙 ＞ 甲。", tag: "數線左右大小方向混淆", feedback: "甲在 3 左邊、乙在 3 右邊，乙＞甲 完全正確喔！" },
              { text: "甲 − 乙 ＝ 1/3。", tag: null, feedback: "秒抓破綻！甲在乙的左邊（甲 ＜ 乙），小的減大的不可能等於正數 1/3！" },
              { text: "甲 ＋ 乙 ＝ 6。", tag: "帶分數加法計算失誤", feedback: "甲＝2 又 5/6、乙＝3 又 1/6，相加剛好 5 ＋ 6/6 ＝ 6，正確喔！" },
              { text: "乙 − 甲 ＝ 1/3。", tag: "數線間隔計算失誤", feedback: "甲到乙隔 2 小格＝2/6＝1/3，所以 乙 − 甲 ＝ 1/3 是正確的喔！" }
            ],
            answer: 1,
            explanationSvg: makeFracNumLineSVG(2, 2, 6, [
              { tick: 5, label: "甲(2又5/6)", col: "#2563eb" },
              { tick: 7, label: "乙(3又1/6)", col: "#dc2626" }
            ], { title: "不用硬算！直接看數線左右順序", spanText: "乙 − 甲 ＝ 2/6 ＝ 1/3", footer: "甲在乙左邊（甲 ＜ 乙），所以甲 − 乙不可能是正的 1/3！" }),
            explanation: "一句話記住：先看數線左右位置，甲在乙左邊代表甲＜乙，直接抓出甲−乙＝1/3 錯誤！"
          }
        ]
      },

      // ==================== 第 6 題 ====================
      {
        num: 6,
        source: "學力架構仿寫-Q6",
        typeBadge: "🟢 純概念免算",
        concept: "等量補償反向檢核",
        guidingQuestion: "分開看兩條算式：加法是「補越多、原本越小」，減法是「扣越多、原本越大」，別搞混方向！",
        original: {
          stem: "已知 A ＋ 4/5 ＝ B ＋ 7/8，C − 3/4 ＝ D − 5/6。\n請問下列大小關係何者正確？",
          options: [
            { text: "A ＞ B，C ＞ D", tag: "減法補償方向想反", feedback: "3/4＜5/6，C 扣得比較少就跟 D 剩一樣多，代表 C 原本比 D 少（C＜D）喔！" },
            { text: "A ＜ B，C ＞ D", tag: "加減補償方向雙雙想反", feedback: "4/5＜7/8，A 補得少就追平 B → A＞B；3/4＜5/6，C 扣得少 → C＜D！" },
            { text: "A ＞ B，C ＜ D", tag: null, feedback: "觀念超清晰！4/5＜7/8（A 補得少→A＞B）；3/4＜5/6（C 扣得少→C＜D）！" },
            { text: "A ＜ B，C ＜ D", tag: "加法補償方向想反", feedback: "4/5＜7/8，A 墊得比 B 薄卻跟 B 一樣高，代表 A 原本比 B 高（A＞B）喔！" }
          ],
          answer: 2,
          explanationSvg: expEqBalanceSVG("用「離 1 缺口」秒比已知分數，再判斷大小！",
            { eq: "A ＋ 4/5 ＝ B ＋ 7/8", reason: "缺口 1/5 ＞ 1/8 → 4/5 ＜ 7/8（A 補得少）", res: "A ＞ B", col: "#1d4ed8", bg: "#dbeafe" },
            { eq: "C − 3/4 ＝ D − 5/6", reason: "缺口 1/4 ＞ 1/6 → 3/4 ＜ 5/6（C 扣得少）", res: "C ＜ D", col: "#059669", bg: "#dcfce7" },
            "結論：A ＞ B，C ＜ D！"),
          explanation: "一句話記住：A 補得少所以 A＞B，C 扣得少所以 C＜D！"
        },
        similar: [
          {
            stem: "已知 甲 ＋ 8/9 ＝ 乙 ＋ 5/6，丙 − 7/10 ＝ 丁 − 2/5。\n請問下列大小關係何者正確？",
            options: [
              { text: "甲 ＞ 乙，丙 ＞ 丁", tag: "加法補償方向想反", feedback: "8/9＞5/6，甲要補比較多才跟乙平手，代表甲原本比乙小（甲＜乙）喔！" },
              { text: "甲 ＜ 乙，丙 ＞ 丁", tag: null, feedback: "完全正確！8/9＞5/6（甲補多→甲＜乙）；7/10＞2/5（丙扣多→丙＞丁）！" },
              { text: "甲 ＞ 乙，丙 ＜ 丁", tag: "加減補償方向雙雙想反", feedback: "加法補多原本小（甲＜乙），減法扣多原本大（丙＞丁）！" },
              { text: "甲 ＜ 乙，丙 ＜ 丁", tag: "減法補償方向想反", feedback: "7/10 超過一半、2/5 不到一半，丙扣得多卻剩一樣多，所以丙原本較大！" }
            ],
            answer: 1,
            explanationSvg: expEqBalanceSVG("分開檢核加法與減法補償方向",
              { eq: "甲 ＋ 8/9 ＝ 乙 ＋ 5/6", reason: "缺口 1/9 ＜ 1/6 → 8/9 ＞ 5/6（甲補得多）", res: "甲 ＜ 乙", col: "#1d4ed8", bg: "#dbeafe" },
              { eq: "丙 − 7/10 ＝ 丁 − 2/5", reason: "7/10 ＞ 1/2 ＞ 2/5（丙扣得多）", res: "丙 ＞ 丁", col: "#059669", bg: "#dcfce7" },
              "結論：甲 ＜ 乙，丙 ＞ 丁！"),
            explanation: "一句話記住：甲補得比乙多所以甲＜乙，丙扣得比丁多所以丙＞丁！"
          },
          {
            stem: "已知 P ＋ 3/8 ＝ Q ＋ 4/7，R − 5/8 ＝ S − 2/5。\n請問下列大小關係何者正確？",
            options: [
              { text: "P ＞ Q，R ＞ S", tag: null, feedback: "滿分過關！3/8＜4/7（P 補得少→P＞Q）；5/8＞2/5（R 扣得多→R＞S）！" },
              { text: "P ＜ Q，R ＞ S", tag: "加法補償方向想反", feedback: "3/8 不到一半、4/7 超過一半，P 補得少就追平 Q，所以 P 原本較大！" },
              { text: "P ＞ Q，R ＜ S", tag: "減法補償方向想反", feedback: "5/8 超過一半、2/5 不到一半，R 花得多還剩一樣多，所以 R 原本較大！" },
              { text: "P ＜ Q，R ＜ S", tag: "加減補償方向雙雙想反", feedback: "用 1/2 當裁判：3/8＜4/7 → P＞Q；5/8＞2/5 → R＞S！" }
            ],
            answer: 0,
            explanationSvg: expEqBalanceSVG("雙組都用 1/2 當裁判，一秒分高下！",
              { eq: "P ＋ 3/8 ＝ Q ＋ 4/7", reason: "3/8 ＜ 1/2 ＜ 4/7（P 補得少）", res: "P ＞ Q", col: "#1d4ed8", bg: "#dbeafe" },
              { eq: "R − 5/8 ＝ S − 2/5", reason: "5/8 ＞ 1/2 ＞ 2/5（R 扣得多）", res: "R ＞ S", col: "#059669", bg: "#dcfce7" },
              "結論：P ＞ Q，R ＞ S！"),
            explanation: "一句話記住：P 補得少故 P＞Q，R 扣得多故 R＞S！"
          }
        ]
      },

      // ==================== 第 7 題 ====================
      {
        num: 7,
        source: "學力架構仿寫-Q7",
        typeBadge: "🔵 概念＋簡算",
        concept: "與 1 互補找極值並相加約分",
        guidingQuestion: "兩條彩帶都快滿 1 公尺了，先看誰缺口最小（最長）、誰缺口最大（最短），算完記得約分！",
        original: {
          stem: "有四條彩帶：紅彩帶長 4/5 公尺、藍彩帶長 5/6 公尺、黃彩帶長 3/4 公尺、綠彩帶長 11/12 公尺。請問最長的彩帶和最短的彩帶合起來長多少公尺？",
          options: [
            { text: "1 又 2/3 公尺", tag: null, feedback: "太厲害了！最長 11/12 ＋ 最短 3/4 ＝ 11/12 ＋ 9/12 ＝ 20/12 ＝ 1 又 2/3 公尺！" },
            { text: "1 又 3/4 公尺", tag: "找錯最短彩帶（誤加 11/12 與 5/6）", feedback: "3/4 離 1 缺 1/4，比 5/6（缺 1/6）更短，才是最短的彩帶喔！" },
            { text: "1 又 7/12 公尺", tag: "找錯最長彩帶（誤加 5/6 與 3/4）", feedback: "綠彩帶 11/12 只缺 1/12，比藍彩帶 5/6 更長喔！" },
            { text: "1/6 公尺", tag: "看錯題意將最長與最短相減", feedback: "11/12 − 3/4 ＝ 1/6 是相差，題目問的是「合起來」有多長喔！" }
          ],
          answer: 0,
          explanationSvg: expComplementOneSVG("找缺口最小（最長）與缺口最大（最短）再相加", [
            { name: "黃 3/4", ratio: 0.75, col: "#f59e0b", gap: "1/4", tag: "(最短)", hi: true },
            { name: "紅 4/5", ratio: 0.8, col: "#ef4444", gap: "1/5" },
            { name: "藍 5/6", ratio: 0.833, col: "#3b82f6", gap: "1/6" },
            { name: "綠 11/12", ratio: 0.917, col: "#10b981", gap: "1/12", tag: "(最長)", hi: true }
          ], "11/12 ＋ 3/4 ＝ 20/12 ＝ 1 又 8/12 ＝ 1 又 2/3 公尺！"),
          explanation: "一句話記住：最長 11/12 加最短 3/4 等於 20/12，約分後就是 1 又 2/3 公尺！"
        },
        similar: [
          {
            stem: "四條繩子長度分別為：紅繩 5/6 公尺、藍繩 7/8 公尺、黃繩 8/9 公尺、綠繩 11/12 公尺。最長和最短的繩子合起來長多少公尺？",
            options: [
              { text: "1 又 3/4 公尺", tag: null, feedback: "完美約分！最長 11/12 ＋ 最短 5/6 ＝ 11/12 ＋ 10/12 ＝ 21/12 ＝ 1 又 3/4 公尺！" },
              { text: "1 又 19/24 公尺", tag: "找錯最短繩子（誤加 11/12 與 7/8）", feedback: "紅繩 5/6 缺口 1/6 最大，比藍繩 7/8（缺 1/8）更短喔！" },
              { text: "1 又 17/24 公尺", tag: "找錯最長繩子（誤加 5/6 與 7/8）", feedback: "綠繩 11/12 缺口 1/12 最小，才是最長的繩子喔！" },
              { text: "1/12 公尺", tag: "看錯題意將最長與最短相減", feedback: "11/12 − 5/6 ＝ 1/12 是相差，題目問的是「合起來」長多少喔！" }
            ],
            answer: 0,
            explanationSvg: expComplementOneSVG("四繩離 1 缺口：1/6 最大（最短）、1/12 最小（最長）", [
              { name: "紅 5/6", ratio: 0.833, col: "#ef4444", gap: "1/6", tag: "(最短)", hi: true },
              { name: "藍 7/8", ratio: 0.875, col: "#3b82f6", gap: "1/8" },
              { name: "黃 8/9", ratio: 0.889, col: "#f59e0b", gap: "1/9" },
              { name: "綠 11/12", ratio: 0.917, col: "#10b981", gap: "1/12", tag: "(最長)", hi: true }
            ], "11/12 ＋ 5/6 ＝ 21/12 ＝ 1 又 9/12 ＝ 1 又 3/4 公尺！"),
            explanation: "一句話記住：最長 11/12 加最短 5/6 ＝ 21/12，分子分母同除以 3 約分成 1 又 3/4 公尺！"
          },
          {
            stem: "四根木棒長度分別是：A 棒 2/3 公尺、B 棒 3/4 公尺、C 棒 4/5 公尺、D 棒 5/6 公尺。最長和最短的木棒合起來長多少公尺？",
            options: [
              { text: "1/6 公尺", tag: "看錯題意將最長與最短相減", feedback: "5/6 − 2/3 ＝ 1/6 是相差，題目問的是「合起來」喔！" },
              { text: "1 又 5/12 公尺", tag: "找錯最長木棒（誤加 2/3 與 3/4）", feedback: "D 棒 5/6 缺口 1/6 最小，比 3/4 更長喔！" },
              { text: "1 又 1/2 公尺", tag: null, feedback: "巧算秒殺！最長 5/6 ＋ 最短 2/3 ＝ 5/6 ＋ 4/6 ＝ 9/6 ＝ 1 又 1/2 公尺！" },
              { text: "1 又 7/12 公尺", tag: "找錯最短木棒（誤加 5/6 與 3/4）", feedback: "A 棒 2/3 缺口 1/3 最大，才是最短的木棒喔！" }
            ],
            answer: 2,
            explanationSvg: expComplementOneSVG("比缺口：A 棒缺 1/3 最短，D 棒缺 1/6 最長", [
              { name: "A 棒 2/3", ratio: 0.667, col: "#f59e0b", gap: "1/3", tag: "(最短)", hi: true },
              { name: "B 棒 3/4", ratio: 0.75, col: "#3b82f6", gap: "1/4" },
              { name: "C 棒 4/5", ratio: 0.8, col: "#8b5cf6", gap: "1/5" },
              { name: "D 棒 5/6", ratio: 0.833, col: "#10b981", gap: "1/6", tag: "(最長)", hi: true }
            ], "兩棒離 2 共缺 1/3＋1/6＝1/2 → 合長＝2 − 1/2 ＝ 1 又 1/2 公尺！"),
            explanation: "一句話記住：5/6 ＋ 2/3 ＝ 9/6，約分後就是 1 又 1/2 公尺！"
          }
        ]
      },

      // ==================== 第 8 題 ====================
      {
        num: 8,
        source: "學力架構仿寫-Q8",
        typeBadge: "🔵 概念＋簡算",
        concept: "除法轉分數與與 1 互補求差",
        guidingQuestion: "先把「幾公尺平分成幾段」寫成分數！兩條都只差一點就滿 1 公尺，直接算兩個缺口的差更快！",
        original: {
          stem: "把 7 公尺長的紅繩平分成 8 段，把 4 公尺長的藍繩平分成 5 段。請問 1 段紅繩比 1 段藍繩長多少公尺？",
          options: [
            { text: "1 公尺", tag: "分子減分子、分母減分母（3/3＝1）", feedback: "異分母分數絕不能「分子減分子、分母減分母」喔！要通分到 40！" },
            { text: "3/40 公尺", tag: null, feedback: "算得超準！7/8 − 4/5 ＝ 35/40 − 32/40 ＝ 3/40 公尺（也等於缺口差 1/5 − 1/8）！" },
            { text: "1/40 公尺", tag: "通分分子計算失誤", feedback: "7/8＝35/40、4/5＝32/40，35−32＝3，所以是 3/40 不是 1/40 喔！" },
            { text: "1/10 公尺", tag: "估算或約分錯誤", feedback: "1/10 是 4/40，而 35/40 − 32/40 ＝ 3/40 喔！" }
          ],
          answer: 1,
          explanationSvg: expComplementOneSVG("除法轉分數＋巧用「與 1 缺口差」避開大分子！", [
            { name: "紅繩 7÷8＝7/8", ratio: 0.875, col: "#ef4444", gap: "1/8", hi: true },
            { name: "藍繩 4÷5＝4/5", ratio: 0.8, col: "#3b82f6", gap: "1/5", hi: true }
          ], "7/8 − 4/5 ＝ 缺口差 1/5 − 1/8 ＝ 8/40 − 5/40 ＝ 3/40 公尺！"),
          explanation: "一句話記住：1 段紅繩 7/8、1 段藍繩 4/5，相減等於缺口差 1/5 − 1/8 ＝ 3/40 公尺！"
        },
        similar: [
          {
            stem: "把 8 公尺長的黃線平分成 9 段，把 5 公尺長的綠線平分成 6 段。請問 1 段黃線比 1 段綠線長多少公尺？",
            options: [
              { text: "1 公尺", tag: "分子減分子、分母減分母", feedback: "不能把 8−5 寫分子、9−6 寫分母喔！8/9 和 5/6 都要通分到 18！" },
              { text: "1/18 公尺", tag: null, feedback: "完全正確！8/9 − 5/6 ＝ 16/18 − 15/18 ＝ 1/18 公尺（即缺口差 1/6 − 1/9）！" },
              { text: "1/9 公尺", tag: "誤把黃線缺口直接當成兩者之差", feedback: "1/9 是黃線離 1 的缺口，兩條線相差是 1/6 − 1/9 ＝ 1/18 公尺喔！" },
              { text: "1/6 公尺", tag: "誤把綠線缺口直接當成兩者之差", feedback: "1/6 是綠線離 1 的缺口，還得扣掉黃線缺口 1/9 才是 1/18 公尺！" }
            ],
            answer: 1,
            explanationSvg: expComplementOneSVG("1 段黃線 8/9、1 段綠線 5/6，直接比缺口！", [
              { name: "黃線 8÷9＝8/9", ratio: 0.889, col: "#f59e0b", gap: "1/9", hi: true },
              { name: "綠線 5÷6＝5/6", ratio: 0.833, col: "#10b981", gap: "1/6", hi: true }
            ], "8/9 − 5/6 ＝ 16/18 − 15/18 ＝ 1/18 公尺！"),
            explanation: "一句話記住：8÷9＝8/9、5÷6＝5/6，通分到 18 相減得 1/18 公尺！"
          },
          {
            stem: "把 9 公尺長的白緞帶平分成 10 段，把 3 公尺長的粉緞帶平分成 4 段。請問 1 段白緞帶比 1 段粉緞帶長多少公尺？",
            options: [
              { text: "1 公尺", tag: "分子減分子、分母減分母", feedback: "不能拿 9−3 除以 10−4 喔！分數相減要先通分到分母 20！" },
              { text: "1/20 公尺", tag: "通分分子計算失誤", feedback: "9/10＝18/20、3/4＝15/20，18−15＝3，是 3/20 公尺喔！" },
              { text: "3/20 公尺", tag: null, feedback: "太棒了！9/10 − 3/4 ＝ 18/20 − 15/20 ＝ 3/20 公尺！" },
              { text: "1/5 公尺", tag: "減法計算失誤", feedback: "1/5 是 4/20，而 18/20 − 15/20 ＝ 3/20 喔！" }
            ],
            answer: 2,
            explanationSvg: expComplementOneSVG("9/10 與 3/4 相減＝兩缺口 1/4 與 1/10 之差！", [
              { name: "白緞帶 9/10", ratio: 0.9, col: "#64748b", gap: "1/10", hi: true },
              { name: "粉緞帶 3/4", ratio: 0.75, col: "#ec4899", gap: "1/4", hi: true }
            ], "9/10 − 3/4 ＝ 18/20 − 15/20 ＝ 3/20 公尺！"),
            explanation: "一句話記住：9/10 減 3/4 通分到 20，18/20 − 15/20 ＝ 3/20 公尺！"
          }
        ]
      },

      // ==================== 第 9 題 ====================
      {
        num: 9,
        source: "學力架構仿寫-Q9",
        typeBadge: "🟠 程序檢核",
        concept: "語意轉譯（少喝／少用）與退位減法",
        guidingQuestion: "先看「少喝」算出第二個人真正的用量，再估估看「原本扣掉超過 1 的總量」剩下還夠不夠 1？",
        original: {
          stem: "一桶鮮奶有 2 公升，姊姊喝了 4/5 公升，妹妹比姊姊少喝 1/3 公升。請問這桶鮮奶還剩下多少公升？",
          options: [
            { text: "1 又 11/15 公升", tag: "帶分數退位減法忘了將整數減 1", feedback: "兩人共喝 1 又 4/15 公升，2 減掉超過 1 的數，剩下一定不到 1 公升喔！" },
            { text: "1 又 8/15 公升", tag: "退位與加減符號錯亂", feedback: "2 扣掉兩人共喝的 1 又 4/15，剩下的量一定不到 1 公升喔！" },
            { text: "1 又 1/5 公升", tag: "只扣掉姊姊喝的量忘了扣妹妹", feedback: "2 − 4/5 ＝ 1 又 1/5 只扣了姊姊，還要扣掉妹妹喝的 7/15 公升喔！" },
            { text: "11/15 公升", tag: null, feedback: "程序全對！妹妹喝 4/5−1/3＝7/15，共喝 19/15＝1 又 4/15，剩 2 − 1 又 4/15 ＝ 11/15 公升！" }
          ],
          answer: 3,
          explanationSvg: S.stepFlow("先算妹妹真正喝的量，再用數感驗算「剩不到 1 公升」！", [
            { title: "步驟 1：妹妹喝的量", expr: "4/5−1/3 ＝ 7/15" },
            { title: "步驟 2：兩人共喝", expr: "12/15+7/15 ＝ 1又4/15" },
            { title: "步驟 3：退位求剩餘", expr: "2 − 1又4/15 ＝ 11/15", highlight: true }
          ], "原有 2 扣掉超過 1 的量 → 必剩不到 1 公升（只有 11/15 合理！）"),
          explanation: "一句話記住：先算妹妹喝 7/15，兩人共喝 1 又 4/15，2 減掉超過 1 的數必剩不到 1（11/15 公升）！"
        },
        similar: [
          {
            stem: "一瓶柳橙汁有 2 公升，爸爸喝了 3/4 公升，媽媽比爸爸少喝 1/6 公升。請問這瓶柳橙汁還剩下多少公升？",
            options: [
              { text: "1 又 2/3 公升", tag: "退位減法忘了將整數減 1", feedback: "兩人共喝 1 又 1/3 公升，2 扣掉超過 1 的數不可能還剩 1 又 2/3 喔！" },
              { text: "1 又 1/12 公升", tag: "誤把 1/6 直接當成媽媽喝的量", feedback: "媽媽不是只喝 1/6，而是「比爸爸少喝 1/6」＝ 3/4 − 1/6 ＝ 7/12 公升喔！" },
              { text: "1 又 1/4 公升", tag: "只扣掉爸爸喝的量忘了扣媽媽", feedback: "2 − 3/4 ＝ 1 又 1/4 還沒扣掉媽媽喝的 7/12 公升喔！" },
              { text: "2/3 公升", tag: null, feedback: "太棒了！媽媽喝 7/12，共喝 16/12＝1 又 1/3，剩 2 − 1 又 1/3 ＝ 2/3 公升！" }
            ],
            answer: 3,
            explanationSvg: S.stepFlow("看清「少喝 1/6」並約分，再用數感估測剩不到 1！", [
              { title: "步驟 1：媽媽喝的量", expr: "9/12−2/12 ＝ 7/12" },
              { title: "步驟 2：兩人共喝", expr: "9/12+7/12 ＝ 1又1/3" },
              { title: "步驟 3：退位求剩餘", expr: "2 − 1又1/3 ＝ 2/3", highlight: true }
            ], "2 減掉超過 1 的 1 又 1/3 → 剩下 2/3 公升！"),
            explanation: "一句話記住：媽媽喝 7/12，兩人共喝 1 又 1/3，2 − 1 又 1/3 ＝ 2/3 公升！"
          },
          {
            stem: "一條長 3 公尺的布料，做書套用去 1 又 1/3 公尺，做筆袋比書套少用 1/4 公尺。請問這條布料還剩下多少公尺？",
            options: [
              { text: "7/12 公尺", tag: null, feedback: "超穩程序力！筆袋用 1 又 1/12，共用 2 又 5/12，剩 3 − 2 又 5/12 ＝ 7/12 公尺！" },
              { text: "1 又 7/12 公尺", tag: "退位減法忘了將整數減 1", feedback: "共用去 2 又 5/12（超過 2 公尺），3 減掉超過 2 的數必剩不到 1 公尺喔！" },
              { text: "1 又 5/12 公尺", tag: "誤把 1/4 直接當成筆袋用量", feedback: "筆袋是「比書套少用 1/4」＝ 1 又 1/3 − 1/4 ＝ 1 又 1/12 公尺，不是只用 1/4 喔！" },
              { text: "1 又 2/3 公尺", tag: "只扣掉書套用量忘了扣筆袋", feedback: "3 − 1 又 1/3 ＝ 1 又 2/3 只扣了書套，還要扣筆袋的 1 又 1/12 公尺！" }
            ],
            answer: 0,
            explanationSvg: S.stepFlow("先求筆袋用量，3 扣掉超過 2 的總用量必剩不到 1！", [
              { title: "步驟 1：筆袋用量", expr: "1又4/12−3/12 ＝ 1又1/12" },
              { title: "步驟 2：總共用去", expr: "1又4/12+1又1/12＝2又5/12" },
              { title: "步驟 3：剩下布料", expr: "3 − 2又5/12 ＝ 7/12", highlight: true }
            ], "3 減掉超過 2 的 2 又 5/12，剛好剩下 7/12 公尺！"),
            explanation: "一句話記住：筆袋用 1 又 1/12、共用 2 又 5/12，從 3 扣掉剩 7/12 公尺！"
          }
        ]
      },

      // ==================== 第 10 題 ====================
      {
        num: 10,
        source: "學力架構仿寫-Q10",
        typeBadge: "🟢 純概念免算",
        concept: "數線間隔計數免退位減法",
        guidingQuestion: "數線上兩數相減就是「兩點之間隔了幾小格」！不用列退位減法，直接數格子再約分！",
        original: {
          stem: "如圖是一條數線，每 1 大格都平分成 8 小格，P 點和 Q 點分別代表兩個分數，請問 Q − P ＝？",
          svg: makeFracNumLineSVG(1, 3, 8, [
            { tick: 6, label: "P", col: "#2563eb" },
            { tick: 18, label: "Q", col: "#dc2626" }
          ], null),
          options: [
            { text: "1 又 1/4", tag: "數錯格數（誤數成 10 小格）", feedback: "從 P 到 2 有 2 格，2 到 3 有 8 格，3 到 Q 有 2 格，共 12 小格喔！" },
            { text: "1 又 1/2", tag: null, feedback: "數格秒殺！P 到 Q 共隔 12 小格＝12/8＝1 又 4/8＝1 又 1/2！" },
            { text: "2 又 1/2", tag: "帶分數減法沒退位（誤算 3−1＝2 與 6−2＝4）", feedback: "3 又 2/8 − 1 又 6/8 分數不夠減要借位，不能拿大的分數減小的分數喔！" },
            { text: "2 又 1/4", tag: "未退位且數錯格數", feedback: "光看圖上 P 在快到 2、Q 在 3 過一點，距離不到 2 大格，直接淘汰 2 又多！" }
          ],
          answer: 1,
          explanationSvg: makeFracNumLineSVG(1, 3, 8, [
            { tick: 6, label: "P(1又6/8)", col: "#2563eb" },
            { tick: 18, label: "Q(3又2/8)", col: "#dc2626" }
          ], { title: "免退位減法：直接數 P 到 Q 之間隔了幾小格！", spanText: "2＋8＋2 ＝ 12 小格", footer: "12 小格 ＝ 12/8 ＝ 1 又 4/8 ＝ 1 又 1/2！" }),
          explanation: "一句話記住：Q − P 就是 P 走到 Q 的格數，共 12 小格＝12/8＝1 又 1/2！"
        },
        similar: [
          {
            stem: "如圖是一條數線，每 1 大格都平分成 6 小格，A 點和 B 點分別代表兩個分數，請問 B − A ＝？",
            svg: makeFracNumLineSVG(2, 3, 6, [
              { tick: 5, label: "A", col: "#2563eb" },
              { tick: 15, label: "B", col: "#dc2626" }
            ], null),
            options: [
              { text: "1 又 1/3", tag: "數錯格數（誤數成 8 小格）", feedback: "A 到 3 有 1 格，3 到 4 有 6 格，4 到 B 有 3 格，共 1＋6＋3＝10 小格喔！" },
              { text: "1 又 2/3", tag: null, feedback: "完全正確！A 到 B 共隔 10 小格＝10/6＝1 又 4/6＝1 又 2/3！" },
              { text: "2 又 1/3", tag: "帶分數減法沒退位（誤算 4−2＝2 與 5−3＝2）", feedback: "4 又 3/6 減 2 又 5/6 要借位，從圖上一眼也能看出距離不到 2 大格喔！" },
              { text: "2 又 2/3", tag: "誤多算 1 大格", feedback: "A 快到 3、B 在 4 和 5 中間，距離只有 1 大格多，不到 2 大格喔！" }
            ],
            answer: 1,
            explanationSvg: makeFracNumLineSVG(2, 3, 6, [
              { tick: 5, label: "A(2又5/6)", col: "#2563eb" },
              { tick: 15, label: "B(4又3/6)", col: "#dc2626" }
            ], { title: "直接數間隔：從 A 走到 B 一共走幾小格？", spanText: "1＋6＋3 ＝ 10 小格", footer: "10 小格 ＝ 10/6 ＝ 1 又 4/6 ＝ 1 又 2/3！" }),
            explanation: "一句話記住：數線上從 A 走到 B 共 10 小格＝10/6，約分後就是 1 又 2/3！"
          },
          {
            stem: "如圖是一條數線，每 1 大格都平分成 4 小格，M 點和 N 點分別代表兩個分數，請問 N − M ＝？",
            svg: makeFracNumLineSVG(3, 3, 4, [
              { tick: 3, label: "M", col: "#2563eb" },
              { tick: 9, label: "N", col: "#dc2626" }
            ], null),
            options: [
              { text: "1 又 1/4", tag: "數錯格數（誤數成 5 小格）", feedback: "M 到 4 有 1 格，4 到 5 有 4 格，5 到 N 有 1 格，合起來是 6 小格喔！" },
              { text: "1 又 1/2", tag: null, feedback: "太棒了！M 到 N 共隔 6 小格＝6/4＝1 又 2/4＝1 又 1/2！" },
              { text: "2 又 1/2", tag: "帶分數減法沒退位（誤算 5−3＝2 與 3−1＝2）", feedback: "5 又 1/4 − 3 又 3/4 要借位，不能拿 3/4 反減 1/4 喔！" },
              { text: "2 又 1/4", tag: "未退位且數錯格數", feedback: "圖上 M 在 4 左邊一點、N 在 5 右邊一點，距離顯然不到 2 大格！" }
            ],
            answer: 1,
            explanationSvg: makeFracNumLineSVG(3, 3, 4, [
              { tick: 3, label: "M(3又3/4)", col: "#2563eb" },
              { tick: 9, label: "N(5又1/4)", col: "#dc2626" }
            ], { title: "數線上相減＝數兩點之間共隔幾小格！", spanText: "1＋4＋1 ＝ 6 小格", footer: "6 小格 ＝ 6/4 ＝ 1 又 2/4 ＝ 1 又 1/2！" }),
            explanation: "一句話記住：從 M 到 N 共 6 小格＝6/4，約分成 1 又 1/2，完全免退位計算！"
          }
        ]
      }
    ]
  };
})();
