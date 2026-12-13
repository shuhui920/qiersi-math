// =========================================================================
// 第 14 回：第 10 單元 柱體、錐體和球（學力架構・全新改數原創題庫＋圖表破題版）
// 10 題同架構改數主體題 ＋ 20 題變式類似題 ＝ 30 題（每題附專屬 SVG 圖解與選項迷思標籤）
// =========================================================================
(function () {
  var S = window.MATH_SVG;

  // Q1 題目圖：平放桌上的柱體（正方體 / 三角柱 / 六角柱）
  function svgPrismOnTable(kind) {
    var solid = "";
    if (kind === "cube") {
      solid =
        // 後面與頂面
        '<polygon points="185,48 275,48 310,28 220,28" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<polygon points="275,48 310,28 310,118 275,138" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<rect x="185" y="48" width="90" height="90" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<line x1="220" y1="28" x2="220" y2="118" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<line x1="185" y1="138" x2="220" y2="118" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<line x1="220" y1="118" x2="310" y2="118" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<text x="230" y="98" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">正方體</text>';
    } else if (kind === "tri") {
      // 三角柱直立放桌上：上底三角形(185,46)-(295,46)-(240,22)，下底(185,136)-(295,136)-(240,112)
      solid =
        '<polygon points="185,46 295,46 295,136 185,136" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<polygon points="185,46 295,46 240,22" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<line x1="240" y1="22" x2="240" y2="112" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<line x1="185" y1="136" x2="240" y2="112" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<line x1="295" y1="136" x2="240" y2="112" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>' +
        '<text x="240" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">三角柱</text>';
    } else {
      // 六角柱直立放桌上
      solid =
        // 上底六邊形
        '<polygon points="205,30 275,30 305,46 275,62 205,62 175,46" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/>' +
        // 可見三個前側面
        '<polygon points="175,46 205,62 205,138 175,122" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<polygon points="205,62 275,62 275,138 205,138" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<polygon points="275,62 305,46 305,122 275,138" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.2"/>' +
        '<text x="240" y="106" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">六角柱</text>';
    }
    return (
      '<svg viewBox="0 0 460 175" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="175" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      // 桌面
      '<polygon points="50,152 105,112 375,112 420,152" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      '<text x="385" y="144" text-anchor="end" font-size="13" font-weight="900" fill="#92400e">水平桌面</text>' +
      solid +
      '</svg>'
    );
  }

  // Q4 / Q10 題目圖：放在斜板上的立體柱體
  function svgPrismOnSlope(solidLabel, slopeName, isCube) {
    // 旋轉 -20° 畫出「斜板＋平貼其上的柱體」，讓視覺完全真實！
    var box = isCube
      ? '<rect x="195" y="34" width="70" height="70" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<polygon points="195,34 265,34 290,18 220,18" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<polygon points="265,34 290,18 290,88 265,104" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>'
      : '<rect x="178" y="42" width="102" height="62" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<polygon points="178,42 280,42 308,24 206,24" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/>' +
        '<polygon points="280,42 308,24 308,86 280,104" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>';
    return (
      '<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      // 水平地面虛線
      '<line x1="36" y1="168" x2="424" y2="168" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4"/>' +
      '<g transform="rotate(-17 230 120)">' +
      // 斜板
      '<polygon points="70,118 110,94 395,94 355,118" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>' +
      '<polygon points="70,118 355,118 355,129 70,129" fill="#fde68a" stroke="#d97706" stroke-width="1.8"/>' +
      box +
      '<rect x="195" y="92" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<text x="230" y="76" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e3a8a">' + solidLabel + '</text>' +
      '<text x="342" y="112" text-anchor="end" font-size="13" font-weight="900" fill="#b45309">斜板 ' + slopeName + '</text>' +
      '</g>' +
      '</svg>'
    );
  }

  // Q5 題目圖：直向 1-4-1 長方體展開圖
  // stripLabels: [row0, row1, row2, row3], leftFlap: { row, label }, rightFlap: { row, label }, shadedIdx: "0".."3" | "L" | "R"
  function svgVertNet141(stripLabels, leftFlap, rightFlap, shadedKey) {
    var cw = 54, ch = 36, ox = 152, oy = 18;
    var body = "";
    function cell(c, r, lbl, isShaded) {
      var x = ox + c * cw, y = oy + r * ch;
      return (
        '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + (isShaded ? "#60a5fa" : "#f8fafc") + '" stroke="#1e293b" stroke-width="2.2"/>' +
        '<text x="' + (x + cw / 2) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="15" font-weight="900" fill="' + (isShaded ? "#ffffff" : "#0f172a") + '">' + lbl + '</text>'
      );
    }
    for (var i = 0; i < 4; i++) {
      body += cell(1, i, stripLabels[i], shadedKey === String(i));
    }
    body += cell(0, leftFlap.row, leftFlap.label, shadedKey === "L");
    body += cell(2, rightFlap.row, rightFlap.label, shadedKey === "R");
    return (
      '<svg viewBox="0 0 460 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="180" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '<text x="382" y="164" text-anchor="middle" font-size="12" font-weight="700" fill="#2563eb">藍色＝塗色面</text>' +
      '</svg>'
    );
  }

  // Q8 題目圖：橫向 1-4-1 長方體展開圖
  function svgHorizNet141(stripLabels, topFlap, botFlap, shadedKey) {
    var cw = 64, ch = 44, ox = 102, oy = 22;
    var body = "";
    function cell(c, r, lbl, isShaded) {
      var x = ox + c * cw, y = oy + r * ch;
      return (
        '<rect x="' + x + '" y="' + y + '" width="' + cw + '" height="' + ch + '" fill="' + (isShaded ? "#60a5fa" : "#f8fafc") + '" stroke="#1e293b" stroke-width="2.2"/>' +
        '<text x="' + (x + cw / 2) + '" y="' + (y + 28) + '" text-anchor="middle" font-size="16" font-weight="900" fill="' + (isShaded ? "#ffffff" : "#0f172a") + '">' + lbl + '</text>'
      );
    }
    for (var i = 0; i < 4; i++) {
      body += cell(i, 1, stripLabels[i], shadedKey === String(i));
    }
    body += cell(topFlap.col, 0, topFlap.label, shadedKey === "T");
    body += cell(botFlap.col, 2, botFlap.label, shadedKey === "B");
    return (
      '<svg viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="176" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '<text x="444" y="165" text-anchor="end" font-size="12" font-weight="700" fill="#2563eb">藍色＝塗色面</text>' +
      '</svg>'
    );
  }

  // Q9 題目圖：正方體階梯展開圖（2-2-2 或 3-3）
  function svgCubeStairNet(mode, labels, highlightNum) {
    var s = 44, ox = mode === "222" ? 142 : 120, oy = mode === "222" ? 22 : 42;
    var coords = mode === "222"
      ? [[0, 0], [0, 1], [1, 1], [1, 2], [2, 2], [2, 3]]
      : [[0, 0], [0, 1], [0, 2], [1, 2], [1, 3], [1, 4]];
    var body = "";
    coords.forEach(function (rc, idx) {
      var x = ox + rc[1] * s, y = oy + rc[0] * s;
      var lbl = labels[idx];
      var isHi = String(lbl) === String(highlightNum);
      body +=
        '<rect x="' + x + '" y="' + y + '" width="' + s + '" height="' + s + '" fill="' + (isHi ? "#fef3c7" : "#f8fafc") + '" stroke="' + (isHi ? "#d97706" : "#1e293b") + '" stroke-width="' + (isHi ? 2.8 : 2.2) + '"/>' +
        '<text x="' + (x + s / 2) + '" y="' + (y + 29) + '" text-anchor="middle" font-size="19" font-weight="900" fill="' + (isHi ? "#b45309" : "#0f172a") + '">' + lbl + '</text>';
    });
    return (
      '<svg viewBox="0 0 460 176" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="176" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '<text x="230" y="166" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">（正方體展開圖）</text>' +
      '</svg>'
    );
  }

  window.UNIT_DATA_REGISTRY["14"] = {
    unitId: "14",
    unitTitle: "第 10 單元：柱體、錐體和球",
    roundLabel: "第 14 回",
    summaryFocus: "核心概念：角柱／角錐面邊頂點結構、垂直關係不隨斜板改變與展開圖相對面判讀",
    questions: [
      // ==================== 第 1 題 ====================
      {
        num: 1,
        source: "學力架構仿寫-Q1",
        typeBadge: "🟢 純概念免算",
        concept: "柱體「側面皆垂直於底面、上下兩底面平行」",
        guidingQuestion: "把貼在桌面的底面和正上方平行的頂面扣掉，剩下幾個直立的「牆壁側面」？",
        original: {
          stem: "如圖，老師將一個正方體積木平放在桌上。\n請問正方體中有多少個面會和桌面垂直？",
          svg: svgPrismOnTable("cube"),
          options: [
            { text: "2", tag: "誤將互相平行的上下底面當作垂直面", feedback: "上下 2 個面（貼著桌面和天花板）是重合與「平行」，垂直於桌面的是四周 4 個側面！" },
            { text: "4", tag: null, feedback: "完全正確！扣掉貼桌面的底面和正上方平行的頂面，前後左右 4 個側面都和桌面垂直！" },
            { text: "5", tag: "忘記扣掉與桌面平行的頂面", feedback: "最上面的頂面和桌面是「互相平行」不是垂直，所以不是 5 個，而是 4 個！" },
            { text: "6", tag: "誤認正方體全部的面都和桌面垂直", feedback: "正方體共有 6 個面，但貼桌面的底面與最上面的頂面都不垂直於桌面，只有 4 個側面垂直！" }
          ],
          answer: 1,
          explanationSvg: S.solidCard("正方體（四角柱）6 個面與桌面的關係", "正方體", "上下 2 個底面", "四周 4 個直立側面", "共 6 個面", "12 條邊", "8 個頂點", "✅ 扣掉底面(貼桌)與頂面(平行)，剩 4 個側面和桌面垂直！"),
          explanation: "一句話記住：正方體 6 個面中，扣掉底面和平行頂面，四周共有 4 個側面和桌面垂直！"
        },
        similar: [
          {
            stem: "如圖，老師將一個三角柱積木的三角形底面平放在桌上。\n請問三角柱中有多少個面會和桌面垂直？",
            svg: svgPrismOnTable("tri"),
            options: [
              { text: "2", tag: "誤將上下 2 個三角形底面當作垂直面", feedback: "上下 2 個三角形底面是貼桌與互相平行，垂直於桌面的是 3 個長方形側面！" },
              { text: "3", tag: null, feedback: "太棒了！三角柱共有 5 個面，扣掉上下 2 個底面，3 個長方形側面都和桌面垂直！" },
              { text: "4", tag: "誤套長方體 4 個垂直面記憶（未依底面邊數調整）", feedback: "四角柱才有 4 個側面！三角柱底面只有 3 條邊，所以只有 3 個側面和桌面垂直！" },
              { text: "5", tag: "誤認全部的面都和桌面垂直", feedback: "三角柱全部才 5 個面，上下 2 個底面都不垂直於桌面，只剩 3 個側面！" }
            ],
            answer: 1,
            explanationSvg: S.solidCard("三角柱 5 個面與桌面的關係", "三角柱", "上下 2 個三角形", "3 個長方形側面", "共 5 個面", "9 條邊", "6 個頂點", "✅ 三角柱有 3 個直立側面 → 共 3 個面和桌面垂直！"),
            explanation: "一句話記住：角柱有幾個直立側面，就有幾個面和桌面垂直，三角柱是 3 個！"
          },
          {
            stem: "如圖，老師將一個六角柱積木的六邊形底面平放在桌上。\n請問六角柱中有多少個面會和桌面垂直？",
            svg: svgPrismOnTable("hex"),
            options: [
              { text: "2", tag: "誤將上下 2 個底面當作垂直面", feedback: "2 個是上下六邊形底面，垂直於桌面的是直立的側面喔！" },
              { text: "6", tag: null, feedback: "完全正確！六角柱的 6 個長方形側面全部都和桌面互相垂直！" },
              { text: "7", tag: "忘記扣掉與桌面平行的頂面", feedback: "最上面的六邊形頂面和桌面「平行」不垂直，所以是 6 個不是 7 個！" },
              { text: "8", tag: "誤認全部的面都和桌面垂直", feedback: "8 個是六角柱的全部面數，扣掉上下 2 個底面，垂直於桌面的只有 6 個側面！" }
            ],
            answer: 1,
            explanationSvg: S.solidCard("六角柱 8 個面與桌面的關係", "六角柱", "上下 2 個六邊形", "6 個長方形側面", "共 8 個面", "18 條邊", "12 個頂點", "✅ 扣掉上下 2 個底面 → 共有 6 個側面和桌面垂直！"),
            explanation: "一句話記住：六角柱有 6 個直立長方形側面，所以平放時共有 6 個面和桌面垂直！"
          }
        ]
      },

      // ==================== 第 2 題 ====================
      {
        num: 2,
        source: "學力架構仿寫-Q2",
        typeBadge: "🟢 純概念免算",
        concept: "角錐視覺結構（底面 n 邊＋上方 1 尖頂）",
        guidingQuestion: "在腦中立起一座角錐金字塔：底面有幾條邊？從底面每個角連到最上面尖頂又有幾條斜邊？",
        original: {
          stem: "下面是甲、乙、丙三人關於「五角錐」的說法：\n　甲：五角錐每個側面都是三角形。\n　乙：五角錐有 6 個頂點。\n　丙：五角錐有 15 條邊。\n請問哪些人的說法正確？",
          options: [
            { text: "只有甲、乙", tag: null, feedback: "空間結構滿分！五角錐側面皆為三角形(甲○)、5＋1＝6 個頂點(乙○)，但邊數只有 5×2＝10 條(15 條是五角柱，丙×)！" },
            { text: "只有甲、丙", tag: "把角錐邊數與角柱邊數混淆", feedback: "五角錐底面 5 條邊＋側面 5 條斜邊＝10 條邊！15 條邊是「五角柱」，丙錯了！" },
            { text: "只有乙、丙", tag: "誤以為角錐側面不是三角形", feedback: "角錐的側面通通都是三角形(甲○)，丙把五角柱的 15 條邊說成五角錐了(丙×)！" },
            { text: "甲、乙、丙", tag: "把角錐邊數與角柱邊數混淆", feedback: "小心丙的陷阱！五角柱才有 5×3＝15 條邊，五角錐只有 5×2＝10 條邊！" }
          ],
          answer: 0,
          explanationSvg: S.solidCard("五角錐構造總體檢（對比五角柱 15 條邊！）", "五角錐", "1 個五邊形", "5 個三角形", "5＋1 ＝ 6 面", "5×2 ＝ 10 邊", "5＋1 ＝ 6 頂點", "✅ 甲○、乙○、丙×（15 條邊是五角柱！）→ 只有甲、乙！"),
          explanation: "一句話記住：五角錐有 6 個頂點、側面皆為三角形，邊數是 5×2＝10 條（不是五角柱的 15 條）！"
        },
        similar: [
          {
            stem: "下面是甲、乙、丙三人關於「六角錐」的說法：\n　甲：六角錐有 7 個面。\n　乙：六角錐有 12 條邊。\n　丙：六角錐有 12 個頂點。\n請問哪些人的說法正確？",
            options: [
              { text: "只有甲、乙", tag: null, feedback: "完全正確！六角錐 6＋1＝7 個面(甲○)、6×2＝12 條邊(乙○)，頂點只有 6＋1＝7 個(12 個是六角柱，丙×)！" },
              { text: "只有甲、丙", tag: "把角錐頂點數與角柱頂點數混淆", feedback: "六角錐底面 6 個角＋上方 1 個尖頂＝7 個頂點，12 個頂點是「六角柱」喔！" },
              { text: "只有乙、丙", tag: "誤記角錐面數且混淆角錐頂點數", feedback: "六角錐有 1 個底面＋6 個側面＝7 個面(甲○)，丙把六角柱的 12 個頂點背錯了！" },
              { text: "甲、乙、丙", tag: "把角錐頂點數與角柱頂點數混淆", feedback: "角錐上面只有「1 個」尖頂，所以六角錐是 6＋1＝7 個頂點，不是 12 個！" }
            ],
            answer: 0,
            explanationSvg: S.solidCard("六角錐構造體檢：只有 1 個尖頂！", "六角錐", "1 個六邊形", "6 個三角形", "6＋1 ＝ 7 面", "6×2 ＝ 12 邊", "6＋1 ＝ 7 頂點", "✅ 甲○、乙○、丙×（12 頂點是六角柱！）→ 只有甲、乙！"),
            explanation: "一句話記住：六角錐面數 7、邊數 12、頂點數只有 6＋1＝7 個，12 個頂點是六角柱！"
          },
          {
            stem: "下面是甲、乙、丙三人關於「三角錐」的說法：\n　甲：三角錐有 9 條邊。\n　乙：三角錐有 4 個頂點。\n　丙：三角錐每個側面都是三角形。\n請問哪些人的說法正確？",
            options: [
              { text: "只有甲、乙", tag: "把角錐邊數與角柱邊數混淆", feedback: "三角錐底面 3 條＋斜邊 3 條＝6 條邊！9 條邊是「三角柱」，甲錯了！" },
              { text: "只有甲、丙", tag: "把角錐邊數與角柱邊數混淆", feedback: "甲把三角柱的 9 條邊誤當成三角錐！乙說 3＋1＝4 個頂點才是對的！" },
              { text: "只有乙、丙", tag: null, feedback: "超準！三角錐有 3＋1＝4 個頂點(乙○)、側面都是三角形(丙○)，邊數只有 3×2＝6 條(甲×)！" },
              { text: "甲、乙、丙", tag: "把角錐邊數與角柱邊數混淆", feedback: "三角錐只有 3×2＝6 條邊，不是 9 條邊，所以甲錯了！" }
            ],
            answer: 2,
            explanationSvg: S.solidCard("三角錐構造體檢（4 面、6 邊、4 頂點）", "三角錐", "1 個三角形", "3 個三角形", "3＋1 ＝ 4 面", "3×2 ＝ 6 邊", "3＋1 ＝ 4 頂點", "✅ 甲×（9 邊是三角柱）、乙○、丙○ → 只有乙、丙！"),
            explanation: "一句話記住：三角錐底面 3 邊加 3 條斜邊共 6 條邊（非 9 條），所以只有乙和丙正確！"
          }
        ]
      },

      // ==================== 第 3 題 ====================
      {
        num: 3,
        source: "學力架構仿寫-Q3",
        typeBadge: "🟢 純概念免算",
        concept: "角柱（×3）與角錐（×2）邊數結構",
        guidingQuestion: "角柱有三組等數的邊（底邊數×3），角錐只有兩組（底邊數×2），哪個形體乘出來剛好符合題目？",
        original: {
          stem: "請問下列哪種立體形體有 18 條邊？",
          options: [
            { text: "六角柱", tag: null, feedback: "秒殺！角柱邊數＝底邊數×3，六角柱有 6×3＝18 條邊！" },
            { text: "八角錐", tag: "角錐邊數倍數記錯（誤算成 ×2 加 2）", feedback: "八角錐的邊數是 8×2＝16 條，不是 18 條喔！" },
            { text: "五角柱", tag: "角柱邊數計算錯誤", feedback: "五角柱的邊數是 5×3＝15 條，還沒到 18 條！" },
            { text: "十八角錐", tag: "受字面數字直接聯想（未乘以 2）", feedback: "十八角錐光底面就已經 18 條邊，再加 18 條斜邊共有 36 條邊喔！" }
          ],
          answer: 0,
          explanationSvg: S.table("角柱邊數＝底×3；角錐邊數＝底×2", ["立體形體", "邊數結構", "總邊數"], [
            ["六角柱", "上底 6 ＋ 下底 6 ＋ 側邊 6（6×3）", "18 條 ✅"],
            ["八角錐", "底邊 8 ＋ 斜邊 8（8×2）", "16 條"],
            ["五角柱", "5 × 3", "15 條"],
            ["十八角錐", "18 × 2", "36 條"]
          ], 0, "✅ 找 18 條邊：角柱找 18÷3＝六角柱（若是角錐則是九角錐）！"),
          explanation: "一句話記住：角柱邊數是底邊數×3、角錐是×2，所以六角柱 6×3＝18 條邊！"
        },
        similar: [
          {
            stem: "請問下列哪種立體形體有 15 條邊？",
            options: [
              { text: "六角錐", tag: "角錐邊數倍數記錯", feedback: "六角錐邊數是 6×2＝12 條，不是 15 條喔！" },
              { text: "五角柱", tag: null, feedback: "完全正確！五角柱有上底 5＋下底 5＋側邊 5＝5×3＝15 條邊！" },
              { text: "七角柱", tag: "角柱邊數計算錯誤", feedback: "七角柱有 7×3＝21 條邊，超過 15 條囉！" },
              { text: "十五角錐", tag: "受字面數字直接聯想（未乘以 2）", feedback: "十五角錐有 15×2＝30 條邊，不是 15 條喔！" }
            ],
            answer: 1,
            explanationSvg: S.table("比對各選項邊數（15 是奇數，角錐必為偶數！）", ["立體形體", "邊數算式", "總邊數"], [
              ["六角錐", "6 × 2", "12 條"],
              ["五角柱", "5 × 3", "15 條 ✅"],
              ["七角柱", "7 × 3", "21 條"],
              ["十五角錐", "15 × 2", "30 條"]
            ], 1, "💡 秘訣：角錐邊數(×2)永遠是偶數，奇數 15 條邊一定是角柱（15÷3＝五角柱）！"),
            explanation: "一句話記住：五角柱有 5×3＝15 條邊，而且角錐邊數(×2)一定是偶數不可能為 15！"
          },
          {
            stem: "請問下列哪種立體形體有 14 條邊？",
            options: [
              { text: "四角柱", tag: "角柱邊數計算錯誤", feedback: "四角柱有 4×3＝12 條邊，不是 14 條！" },
              { text: "六角錐", tag: "角錐邊數計算錯誤", feedback: "六角錐有 6×2＝12 條邊，要 7×2 才是 14 條！" },
              { text: "七角錐", tag: null, feedback: "太厲害了！14 不能被 3 整除所以不是角柱，14÷2＝7 → 七角錐（7×2＝14 條邊）！" },
              { text: "十四角柱", tag: "受字面數字直接聯想（未乘以 3）", feedback: "十四角柱有 14×3＝42 條邊喔！" }
            ],
            answer: 2,
            explanationSvg: S.table("14 不能被 3 整除（排除角柱）→ 找 14÷2＝七角錐！", ["立體形體", "邊數算式", "總邊數"], [
              ["四角柱", "4 × 3", "12 條"],
              ["六角錐", "6 × 2", "12 條"],
              ["七角錐", "7 × 2", "14 條 ✅"],
              ["十四角柱", "14 × 3", "42 條"]
            ], 2, "✅ 七角錐底面 7 邊 ＋ 7 條斜邊 ＝ 14 條邊！"),
            explanation: "一句話記住：角柱邊數必是 3 的倍數，14 條邊不是 3 的倍數，用 14÷2＝7 秒選七角錐！"
          }
        ]
      },

      // ==================== 第 4 題 ====================
      {
        num: 4,
        source: "學力架構仿寫-Q4",
        typeBadge: "🟢 純概念免算",
        concept: "垂直是「兩面夾 90° 的相對關係」（與水平／傾斜無關）",
        guidingQuestion: "如果把這塊斜板和上面的積木一起「轉正放平」，積木側面和木板之間的 90° 夾角有改變嗎？",
        original: {
          stem: "如圖，將一個長方體禮盒平貼放在一個傾斜的木板 P 面上，請問長方體有多少個面和 P 面垂直？",
          svg: svgPrismOnSlope("長方體禮盒", "P 面", false),
          options: [
            { text: "0", tag: "受重力方向迷思影響（誤認歪斜就沒有垂直）", feedback: "垂直是指兩面夾 90°！不管木板怎麼傾斜，禮盒四周 4 個側面依然和 P 面成 90° 直角！" },
            { text: "2", tag: "只看出左右兩個側面（遺漏前後兩面）", feedback: "別忘了前面和後面兩個側面也一樣垂直於 P 面喔！前後左右共 4 個面！" },
            { text: "3", tag: "立體視角遺漏背面側面", feedback: "畫在紙上雖看不見後面，但長方體四周一共有 4 個側面都和底面 P 垂直！" },
            { text: "4", tag: null, feedback: "空間概念無敵！垂直只看兩面夾角是否 90°，和擺斜擺平無關，四周 4 個側面都和 P 面垂直！" }
          ],
          answer: 3,
          explanationSvg: S.stepFlow("破除「垂直＝直直站著」迷思：旋轉不改變 90° 夾角！", [
            { title: "1. 把圖轉正看", expr: "禮盒平放在桌上" },
            { title: "2. 檢查夾角", expr: "4 個側面 ⊥ 底面" },
            { title: "3. 傾斜不變性", expr: "依然有 4 個面 ⊥ P 面", highlight: true }
          ], "只要底面平貼斜板，四周 4 個側面永遠和斜板成 90° 垂直！"),
          explanation: "一句話記住：垂直看的是兩面夾 90° 不是看有沒有站直，長方體平貼斜板仍有 4 個側面和斜板垂直！"
        },
        similar: [
          {
            stem: "如圖，將一個正方體骰子平貼放在一個傾斜的滑梯 Q 面上，請問正方體有多少個面和 Q 面垂直？",
            svg: svgPrismOnSlope("正方體骰子", "Q 面", true),
            options: [
              { text: "4", tag: null, feedback: "完全正確！正方體底面平貼滑梯 Q 面，四周前後左右 4 個面全部和 Q 面成 90° 垂直！" },
              { text: "0", tag: "受重力方向迷思影響（誤認歪斜就沒有垂直）", feedback: "垂直跟斜不斜沒關係！把滑梯和骰子一起轉平看，4 個側面永遠跟 Q 面夾 90°！" },
              { text: "2", tag: "只看出左右兩個側面（遺漏前後兩面）", feedback: "除了左右 2 面，前面和後面也和 Q 面成 90°，總共是 4 個面！" },
              { text: "1", tag: "混淆平行與垂直（只想到正對的頂面）", feedback: "最上面那個面是和 Q 面「互相平行」，和 Q 面垂直的是四周 4 個面！" }
            ],
            answer: 0,
            explanationSvg: S.stepFlow("空間旋轉不變性：斜著放一樣 4 個側面垂直！", [
              { title: "底面平貼 Q 面", expr: "重合（不垂直）" },
              { title: "相對頂面", expr: "平行（不垂直）" },
              { title: "四周 4 個側面", expr: "全部與 Q 面成 90° ✅", highlight: true }
            ], "✅ 正方體平貼斜滑梯，共有 4 個面和 Q 面垂直！"),
            explanation: "一句話記住：把滑梯和骰子一起轉正來看，四周 4 個側面永遠和 Q 面成 90° 垂直！"
          },
          {
            stem: "如圖，將一個三角柱積木的三角形底面平貼放在一個傾斜的斜板 R 面上，請問這個三角柱有多少個面和 R 面垂直？",
            svg: svgPrismOnSlope("三角柱積木", "R 面", false),
            options: [
              { text: "0", tag: "受重力方向迷思影響（誤認歪斜就沒有垂直）", feedback: "就算放在斜板上，三角柱的側面和底面依然夾 90°，不是 0 個喔！" },
              { text: "2", tag: "誤把上下 2 個底面當作垂直面", feedback: "上下 2 個三角形底面與 R 面是重合和平行，垂直的是 3 個長方形側面！" },
              { text: "3", tag: null, feedback: "太厲害了！三角柱有 3 個側面都垂直於底面，平貼斜板 R 面時這 3 個面也都和 R 面垂直！" },
              { text: "5", tag: "誤認全部 5 個面都和斜板垂直", feedback: "扣掉貼住 R 面的底面和正上方平行的頂面，只有 3 個側面垂直於 R 面！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("遷移到三角柱：側面數 ＝ 與斜板垂直的面數！", [
              { title: "三角柱總面數", expr: "2 底面 ＋ 3 側面" },
              { title: "底面平貼斜板", expr: "3 側面永遠 ⊥ 底面" },
              { title: "與 R 面垂直", expr: "共有 3 個面 ✅", highlight: true }
            ], "✅ 只要是角柱底面平貼斜板，就有「側面數」個面和斜板垂直！"),
            explanation: "一句話記住：三角柱的 3 個側面永遠和底面成 90°，不管板子多斜，依然有 3 個面和 R 面垂直！"
          }
        ]
      },

      // ==================== 第 5 題 ====================
      {
        num: 5,
        source: "學力架構仿寫-Q5",
        typeBadge: "🟢 純概念免算",
        concept: "「不會垂直 ⇔ 找相對平行面」＋直排跳一格法則",
        guidingQuestion: "長方體中唯一「不會」跟塗色面垂直的面，就是跟它「互相平行」的對面！在直排展開圖裡跳過一格會對到誰？",
        original: {
          stem: "如圖是一個長方體的展開圖。將這個展開圖組成長方體後，塗色的面「不會」和下面哪個面垂直？",
          svg: svgVertNet141(["甲", "乙", "塗色", "丙"], { row: 1, label: "丁" }, { row: 2, label: "戊" }, "2"),
          options: [
            { text: "甲", tag: null, feedback: "兩步秒殺！不會垂直就是「相對平行面」，直排中塗色往上跳過乙正是甲！" },
            { text: "乙", tag: "誤將相鄰的垂直面當作不垂直面", feedback: "乙和塗色面直接相連，摺起來成 90° 互相垂直喔！要找「隔一格」的對面！" },
            { text: "丙", tag: "誤將相鄰的垂直面當作不垂直面", feedback: "丙就黏在塗色面正下方，摺起來直接跟塗色面互相垂直！" },
            { text: "丁", tag: "展開圖摺疊空間想像錯誤", feedback: "丁是左邊蓋子，摺起來是左側牆壁，和塗色面互相垂直（丁的對面是戊）！" }
          ],
          answer: 0,
          explanationSvg: S.stepFlow("展開圖找「不會垂直」＝ 找「相對平行面」！", [
            { title: "1. 翻譯題意", expr: "不垂直 ⇔ 互相平行" },
            { title: "2. 看直排 4 格", expr: "甲 — 乙 — 塗色 — 丙" },
            { title: "3. 跳一格找對面", expr: "塗色 跳過乙 → 甲 ✅", highlight: true }
          ], "口訣：直排隔一格＝相對面（甲對塗色、乙對丙、左丁對右戊）！"),
          explanation: "一句話記住：「不會垂直」就是找相對平行面，直排展開圖跳過一格，塗色面正對甲面！"
        },
        similar: [
          {
            stem: "如圖是一個長方體紙盒的展開圖。摺成長方體後，塗色的面「不會」和哪一個面互相垂直？",
            svg: svgVertNet141(["甲", "塗色", "乙", "丙"], { row: 1, label: "丁" }, { row: 2, label: "戊" }, "1"),
            options: [
              { text: "甲", tag: "誤將相鄰的垂直面當作不垂直面", feedback: "甲和塗色面相連，摺起來互成 90° 垂直喔！" },
              { text: "乙", tag: "誤將相鄰的垂直面當作不垂直面", feedback: "乙和塗色面緊緊相連，摺起來是相鄰的垂直面！" },
              { text: "丙", tag: null, feedback: "秒殺！直排「甲—塗色—乙—丙」裡，塗色往下跳過乙正好對到丙，丙與塗色平行不垂直！" },
              { text: "丁", tag: "展開圖摺疊空間想像錯誤", feedback: "丁直接接在塗色面左邊，摺起來當然和塗色面互相垂直！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("直排「甲—塗色—乙—丙」：跳一格鎖定相對面！", [
              { title: "1. 找直排四格", expr: "甲 — 塗色 — 乙 — 丙" },
              { title: "2. 塗色跳一格", expr: "跳過乙 → 對到丙 ✅", highlight: true }
            ], "✅ 丙和塗色互相平行，所以不會互相垂直！"),
            explanation: "一句話記住：找「不會垂直」就是找對面，直排中塗色面往下跳過乙就是丙面！"
          },
          {
            stem: "如圖是一個長方體包裝盒的展開圖。將它摺成長方體後，藍色塗色面「不會」和下列哪一個面垂直？",
            svg: svgVertNet141(["甲", "乙", "丙", "丁"], { row: 1, label: "塗色" }, { row: 2, label: "戊" }, "L"),
            options: [
              { text: "甲", tag: "展開圖摺疊空間想像錯誤", feedback: "中間直排甲、乙、丙、丁摺成四面牆壁，通通都跟左蓋(塗色)互相垂直喔！" },
              { text: "乙", tag: "誤將相鄰的垂直面當作不垂直面", feedback: "乙和塗色面直接相連，摺起來一定互相垂直！" },
              { text: "丁", tag: "展開圖摺疊空間想像錯誤", feedback: "丁是直排四面牆之一，和左邊蓋子(塗色)成 90° 垂直！" },
              { text: "戊", tag: null, feedback: "空間感超強！在 1-4-1 展開圖裡，左邊突出的塗色面和右邊突出的戊面正好是左右相對平行面！" }
            ],
            answer: 3,
            explanationSvg: S.stepFlow("1-4-1 展開圖：中間 4 格圍成圈，左右兩蓋互為對面！", [
              { title: "中間直排 4 格", expr: "甲對丙、乙對丁" },
              { title: "左右兩側耳翼", expr: "左「塗色」對 右「戊」✅", highlight: true }
            ], "✅ 塗色和戊互相平行，所以不會和戊面垂直！"),
            explanation: "一句話記住：1-4-1 展開圖中間四格圍成四面牆，左耳翼塗色面和右耳翼戊面互相平行、不會垂直！"
          }
        ]
      },

      // ==================== 第 6 題 ====================
      {
        num: 6,
        source: "學力架構仿寫-Q6",
        typeBadge: "🟢 純概念免算",
        concept: "柱體／錐體構成要素反推（面、邊、頂點交叉驗證）",
        guidingQuestion: "先看面數與頂點數是否相等：角錐的「面數＝頂點數」，角柱的「頂點數＝底邊數×2、面數＝底邊數＋2」！",
        original: {
          stem: "有一個立體形體，它有 10 個頂點、15 條邊、7 個面。請問這是下列哪一種立體形體？",
          options: [
            { text: "五角錐", tag: "未區分角柱與角錐要素公式", feedback: "五角錐只有 6 個頂點、10 條邊、6 個面，和題目不符喔！" },
            { text: "七角柱", tag: "直接把總面數 7 誤當成七角柱", feedback: "角柱有上下 2 個底面！7 個面要先扣掉 2 個底面，剩 5 個側面才是五角柱！" },
            { text: "五角柱", tag: null, feedback: "三重驗證全中！7－2＝5 個側面（五角柱），頂點 5×2＝10、邊數 5×3＝15 完全吻合！" },
            { text: "十角錐", tag: "直接把頂點數 10 誤當成十角錐", feedback: "十角錐有 11 個頂點、20 條邊、11 個面，完全不符喔！" }
          ],
          answer: 2,
          explanationSvg: S.solidCard("由 7 面、15 邊、10 頂點反推立體形體", "五角柱", "2 個五邊形", "5 個長方形", "5＋2 ＝ 7 面 ✅", "5×3 ＝ 15 邊 ✅", "5×2 ＝ 10 頂點 ✅", "口訣：角柱先「面數－2」或「頂點÷2」或「邊數÷3」皆得 5！"),
          explanation: "一句話記住：角柱「面數－2＝側面數」，7－2＝5，且 5×2＝10 頂點、5×3＝15 邊全吻合，故為五角柱！"
        },
        similar: [
          {
            stem: "有一個立體形體，它有 14 個頂點、21 條邊、9 個面。請問這是下列哪一種立體形體？",
            options: [
              { text: "七角錐", tag: "未區分角柱與角錐要素公式", feedback: "七角錐只有 8 個頂點、14 條邊、8 個面，不是題目要找的形體！" },
              { text: "九角柱", tag: "直接把總面數 9 誤當成九角柱", feedback: "9 個面要先扣掉上下 2 個底面，剩下 7 個側面，所以是七角柱不是九角柱！" },
              { text: "七角柱", tag: null, feedback: "完全正確！9－2＝7、14÷2＝7、21÷3＝7，三個條件都指向七角柱！" },
              { text: "十四角錐", tag: "直接把頂點數 14 誤當成十四角錐", feedback: "十四角錐有 15 個頂點和 28 條邊喔！" }
            ],
            answer: 2,
            explanationSvg: S.solidCard("三把鑰匙同時開鎖：面－2、邊÷3、頂÷2 都是 7！", "七角柱", "2 個七邊形", "7 個長方形", "7＋2 ＝ 9 面 ✅", "7×3 ＝ 21 邊 ✅", "7×2 ＝ 14 頂點 ✅", "✅ 答案鎖定：七角柱！"),
            explanation: "一句話記住：9 個面扣掉上下 2 個底面剩 7 個側面，搭配 14 頂點與 21 邊，必為七角柱！"
          },
          {
            stem: "有一個立體形體，它有 8 個頂點、14 條邊、8 個面。請問這是下列哪一種立體形體？",
            options: [
              { text: "七角錐", tag: null, feedback: "一眼看穿！面數(8)＝頂點數(8)必為角錐！扣掉 1 個底面（或 1 個尖頂）得 8－1＝7 → 七角錐（邊 7×2＝14）！" },
              { text: "八角錐", tag: "直接把總面數 8 誤當成八角錐（忘減 1）", feedback: "角錐要扣掉底面或尖頂 1 個：八角錐有 9 個面、9 個頂點、16 條邊喔！" },
              { text: "六角柱", tag: "只看 8 個面就猜六角柱（未核對頂點與邊數）", feedback: "六角柱雖然也是 8 個面，但它有 12 個頂點、18 條邊，和題目的 8 頂點、14 邊不符喔！" },
              { text: "七角柱", tag: "混淆角錐與角柱特徵", feedback: "七角柱有 9 個面、14 個頂點、21 條邊，和題目不符！" }
            ],
            answer: 0,
            explanationSvg: S.solidCard("破題密碼：面數＝頂點數＝8，必為角錐！", "七角錐", "1 個七邊形", "7 個三角形", "7＋1 ＝ 8 面 ✅", "7×2 ＝ 14 邊 ✅", "7＋1 ＝ 8 頂點 ✅", "✅ 8－1＝7（且邊數 14÷2＝7）→ 七角錐！"),
            explanation: "一句話記住：只有角錐的「面數＝頂點數」，用 8－1＝7（或邊數 14÷2＝7）立刻鎖定七角錐！"
          }
        ]
      },

      // ==================== 第 7 題 ====================
      {
        num: 7,
        source: "學力架構仿寫-Q7",
        typeBadge: "🟢 純概念免算",
        concept: "柱體垂直側面 vs. 錐體傾斜側面＋球體切面性質",
        guidingQuestion: "想一想真實生活中的帳篷（錐體）和西瓜（球體）：錐體側面是直的還是斜的？西瓜切在哪裡圓最大？",
        original: {
          stem: "下面是小宇、小傑、小晴三人關於柱體、錐體和球的說法：\n　小宇說：六角柱的兩個底面互相平行，而且底面和每個側面都互相垂直。\n　小傑說：六角錐的底面和每個側面也都互相垂直。\n　小晴說：將一顆球不論平切或斜切，切出來的剖面都是圓形，且通過球心的切面最大。\n請問哪些人的說法正確？",
          options: [
            { text: "只有小宇", tag: "不確定球體斜切剖面是否仍為圓形", feedback: "球體高度對稱，不管平切或斜切，切面「一定都是圓形」且過球心最大，小晴也對喔！" },
            { text: "只有小宇和小晴", tag: null, feedback: "概念全對！柱體側面直立垂直底面(小宇○)，球切面皆圓過球心最大(小晴○)；錐體側面斜往尖頂不垂直底面(小傑×)！" },
            { text: "只有小傑和小晴", tag: "誤將柱體側面垂直底面的性質套用到角錐", feedback: "想想金字塔或帳篷！角錐的側面是「斜斜往尖頂靠攏」的，和底面不會成 90° 垂直喔！" },
            { text: "三人都正確", tag: "誤將柱體側面垂直底面的性質套用到角錐", feedback: "小傑說錯了！角錐的側面是斜的，不和底面垂直喔！" }
          ],
          answer: 1,
          explanationSvg: S.table("柱體、錐體、球體核心性質對照表", ["說法", "空間幾何本質", "對錯"], [
            ["小宇（六角柱）", "上下兩底面平行，6 個側面直立 ⊥ 底面", "✅ 正確"],
            ["小傑（六角錐）", "錐體側面像帳篷斜往尖頂，與底面夾銳角", "❌ 錯誤"],
            ["小晴（球體切面）", "球任一方向切面都是圓，過球心（直徑）最大", "✅ 正確"]
          ], 1, "✅ 只有小宇和小晴正確！"),
          explanation: "一句話記住：柱體側面垂直底面、錐體側面斜向尖頂不垂直、球體任切皆為圓且過球心最大！"
        },
        similar: [
          {
            stem: "下面是阿凱、小琳、小豪三人關於柱體、錐體和球的說法：\n　阿凱說：圓柱的兩個圓形底面大小相同且互相平行。\n　小琳說：把一顆球隨便切一刀，不論有沒有通過球心，切出來的圓都一樣大。\n　小豪說：四角錐的 4 個側面都是三角形，且會相交於頂端一個尖頂。\n請問哪些人的說法正確？",
            options: [
              { text: "只有阿凱和小豪", tag: null, feedback: "完全正確！圓柱兩底面全等平行(阿凱○)、四角錐側面皆三角形匯聚尖頂(小豪○)；球切面過球心才最大(小琳×)！" },
              { text: "只有阿凱和小琳", tag: "誤認球體任何位置的切面圓大小都相同", feedback: "想想切柳丁！只切邊邊只會得到小圓片，切在正中央（通過球心）才會得到最大的圓！" },
              { text: "只有小琳和小豪", tag: "誤認球體切面大小皆相同且誤判圓柱性質", feedback: "圓柱上下底面全等且平行(阿凱○)；球越偏離球心切出的圓越小(小琳×)！" },
              { text: "三人都正確", tag: "誤認球體任何位置的切面圓大小都相同", feedback: "小琳說錯了！球體切面「通過球心時最大」，越靠邊緣切出來的圓越小！" }
            ],
            answer: 0,
            explanationSvg: S.table("三位同學說法逐一檢核", ["同學", "核心性質查核", "判定"], [
              ["阿凱（圓柱）", "上下兩圓形底面全等且互相平行", "✅ 正確"],
              ["小琳（球體）", "切邊邊的圓比較小，過球心才最大", "❌ 錯誤"],
              ["小豪（四角錐）", "4 個三角形側面共交於 1 個頂點", "✅ 正確"]
            ], 1, "✅ 只有阿凱和小豪正確！"),
            explanation: "一句話記住：球體任何切面雖都是圓形，但「通過球心」才最大、越偏越小，故只有阿凱和小豪對！"
          },
          {
            stem: "下面是小美、小安、小明三人關於柱體、錐體和球的說法：\n　小美說：三角柱有 2 個全等且互相平行的三角形底面，側面都是長方形。\n　小安說：球體表面上每一點到球心的距離都一樣長，這段距離稱為球的半徑。\n　小明說：五角錐有 2 個互相平行的五邊形底面。\n請問哪些人的說法正確？",
            options: [
              { text: "只有小美", tag: "未掌握球心與球半徑定義", feedback: "小安對球半徑的定義完全正確！球表面任一點到球心的距離都是半徑喔！" },
              { text: "只有小美和小安", tag: null, feedback: "超穩！三角柱兩底面平行(小美○)、球面到球心等距為半徑(小安○)；五角錐只有 1 個底面(小明×)！" },
              { text: "只有小安和小明", tag: "混淆角錐與角柱底面個數", feedback: "角錐頂端是尖點，全部都只有「1 個」底面，有 2 個平行底面的是五角柱！" },
              { text: "三人都正確", tag: "混淆角錐與角柱底面個數", feedback: "小明說錯了！五角錐只有 1 個五邊形底面，上面是 1 個尖頂！" }
            ],
            answer: 1,
            explanationSvg: S.table("區分柱體(2 底面)、錐體(1 底面)、球體(半徑等長)", ["同學", "幾何定義查核", "判定"], [
              ["小美（三角柱）", "2 個全等平行三角形底面＋3 長方形側面", "✅ 正確"],
              ["小安（球半徑）", "球面各點到球心距離相等＝半徑", "✅ 正確"],
              ["小明（五角錐）", "角錐只有 1 個底面（2 底面是角柱！）", "❌ 錯誤"]
            ], 2, "✅ 只有小美和小安正確！"),
            explanation: "一句話記住：柱體才有 2 個平行底面，錐體只有 1 個底面加 1 個尖頂，故只有小美和小安正確！"
          }
        ]
      },

      // ==================== 第 8 題 ====================
      {
        num: 8,
        source: "學力架構仿寫-Q8",
        typeBadge: "🟢 純概念免算",
        concept: "橫向展開圖「跳一格找相對平行面」",
        guidingQuestion: "看中間那一條橫排的 4 個面，從塗色面往旁邊「跳過 1 格」會落到哪一個面？",
        original: {
          stem: "如圖是一個長方體的展開圖。將這個展開圖組成長方體後，與塗色面「互相平行」的是哪一個面？",
          svg: svgHorizNet141(["P", "塗色", "Q", "R"], { col: 2, label: "M" }, { col: 0, label: "N" }, "1"),
          options: [
            { text: "M 面", tag: "展開圖摺疊方向錯誤（誤認斜對角為平行面）", feedback: "M 面是上方耳翼，摺起來是上蓋，和底蓋 N 面才互相平行，和塗色面是垂直的！" },
            { text: "P 面", tag: "誤將相鄰的垂直面當作平行面", feedback: "P 面直接黏在塗色面左邊，摺起來是相鄰的 90° 垂直面喔！" },
            { text: "Q 面", tag: "誤將相鄰的垂直面當作平行面", feedback: "Q 面直接黏在塗色面右邊，摺起來互相垂直，要「跳過 Q」才是對面！" },
            { text: "R 面", tag: null, feedback: "一秒命中！橫排「P—塗色—Q—R」中，塗色面往右跳過 Q 面正是相對平行的 R 面！" }
          ],
          answer: 3,
          explanationSvg: S.stepFlow("橫排 4 格「P — 塗色 — Q — R」一樣用跳一格法則！", [
            { title: "1. 找 4 格橫排", expr: "P — 塗色 — Q — R" },
            { title: "2. 跳過 1 格", expr: "塗色 跳過 Q → R ✅", highlight: true }
          ], "三組平行對面：P↔Q、塗色↔R、上蓋 M↔下蓋 N！"),
          explanation: "一句話記住：橫排「P—塗色—Q—R」跳過一格找對面，塗色面跳過 Q 就是互相平行的 R 面！"
        },
        similar: [
          {
            stem: "如圖是一個長方體紙盒的展開圖。將這個展開圖摺成長方體後，和塗色面「互相平行」的是哪一個面？",
            svg: svgHorizNet141(["A", "B", "C", "塗色"], { col: 1, label: "E" }, { col: 2, label: "D" }, "3"),
            options: [
              { text: "A 面", tag: "展開圖跳格數錯誤（跳過兩格）", feedback: "從塗色跳到 A 中間跳過了 B 和 C「兩格」了！只能跳「一格」對到 B 面（A 對 C）！" },
              { text: "B 面", tag: null, feedback: "太準了！橫排「A—B—C—塗色」裡，塗色往左跳過 C 剛好落到相對平行的 B 面！" },
              { text: "C 面", tag: "誤將相鄰的垂直面當作平行面", feedback: "C 面和塗色面直接相連，摺起來是互相垂直的鄰面！" },
              { text: "D 面", tag: "展開圖摺疊方向錯誤", feedback: "D 面是下蓋，它的平行對面是上蓋 E 面，和塗色面互相垂直！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("橫排 4 格往左跳 1 格找平行對面！", [
              { title: "1. 看橫排 4 格", expr: "A — B — C — 塗色" },
              { title: "2. 往左跳過 C", expr: "塗色 跳過 C → B ✅", highlight: true }
            ], "三組對面：A↔C、B↔塗色、E↔D！"),
            explanation: "一句話記住：橫排「A—B—C—塗色」只跳一格，塗色往左跳過 C 正好對到平行的 B 面！"
          },
          {
            stem: "如圖是一個長方體禮盒的展開圖。組合成長方體之後，哪一個面會和藍色塗色面「互相平行」？",
            svg: svgHorizNet141(["甲", "乙", "丙", "丁"], { col: 1, label: "塗色" }, { col: 3, label: "戊" }, "T"),
            options: [
              { text: "甲面", tag: "展開圖摺疊空間想像錯誤", feedback: "中間橫排甲乙丙丁圍成四周牆壁，全部都和上蓋(塗色面)成 90° 垂直喔！" },
              { text: "乙面", tag: "誤將相鄰的垂直面當作平行面", feedback: "乙面緊連塗色面下方，摺起來是垂直牆壁，不是平行面！" },
              { text: "丙面", tag: "展開圖摺疊空間想像錯誤", feedback: "丙面是中間牆壁之一（對面是甲面），和上蓋塗色面互相垂直！" },
              { text: "戊面", tag: null, feedback: "空間感滿分！中間甲乙丙丁圍成四面牆，上蓋塗色面和下蓋戊面正好互相平行！" }
            ],
            answer: 3,
            explanationSvg: S.stepFlow("1-4-1 橫向展開圖：上下兩蓋永遠互相平行！", [
              { title: "中間 4 格圍牆", expr: "甲↔丙、乙↔丁" },
              { title: "上下兩蓋相對", expr: "上「塗色」↔ 下「戊」✅", highlight: true }
            ], "✅ 不論上下蓋黏在哪一格，上下兩蓋永遠互相平行！"),
            explanation: "一句話記住：1-4-1 展開圖中間四格圍成四面牆，上方塗色面和下方戊面互相平行！"
          }
        ]
      },

      // ==================== 第 9 題 ====================
      {
        num: 9,
        source: "學力架構仿寫-Q9",
        typeBadge: "🟢 純概念免算",
        concept: "階梯展開圖「Z 字型頭尾＝相對面」法則",
        guidingQuestion: "沒有 3 格直線時別慌張！在展開圖上畫出一個「Z 字型」（拐兩次彎走 4 格），頭尾兩端就是相對平行面！",
        original: {
          stem: "如圖是一個正方體的展開圖（階梯型），面上標有 1 到 6 的數字。\n將它摺成正方體後，哪一個面「不會」和 1 號面互相垂直？",
          svg: svgCubeStairNet("222", ["1", "2", "3", "4", "5", "6"], "1"),
          options: [
            { text: "2 號面", tag: "誤將相鄰面當作相對面", feedback: "2 號面和 1 號面直接相連，摺起來互成 90° 垂直喔！" },
            { text: "3 號面", tag: "階梯展開圖折疊空間誤判", feedback: "把 3 號當地板時，2 號站起來當北牆、1 號轉過來當西牆，1 號和 3 號互相垂直！" },
            { text: "4 號面", tag: null, feedback: "Z 字型法則秒殺！沿著 1→2→3→4 剛好形成一個 Z 字型，頭尾 1 號與 4 號是相對平行面，不會垂直！" },
            { text: "6 號面", tag: "直覺猜最遠端數字（未依 Z 字型折疊）", feedback: "別只看距離最遠！6 號面其實是 3 號面的對面（3→4→5→6 成 Z 字），1 號的對面是 4 號！" }
          ],
          answer: 2,
          explanationSvg: S.stepFlow("2-2-2 階梯展開圖秘技：Z 字型頭尾 ＝ 相對面！", [
            { title: "1. 翻譯題意", expr: "不和 1 垂直 ＝ 找 1 對面" },
            { title: "2. 畫 Z 字型", expr: "1 → 2 → 3 → 4" },
            { title: "3. 頭尾即對面", expr: "1 號 ↔ 4 號 ✅", highlight: true }
          ], "三組 Z 字相對面：1↔4、2↔5、3↔6！"),
          explanation: "一句話記住：階梯展開圖用「Z 字型頭尾法則」，從 1 走 1→2→3→4，1 號與 4 號相對平行不會垂直！"
        },
        similar: [
          {
            stem: "如圖是一個正方體的展開圖（階梯型），面上標有 1 到 6 的數字。\n將它摺成正方體後，哪一個面「不會」和 5 號面互相垂直？",
            svg: svgCubeStairNet("222", ["3", "1", "5", "2", "6", "4"], "5"),
            options: [
              { text: "1 號面", tag: "誤將相鄰面當作相對面", feedback: "1 號和 5 號直接相連，摺起來一定互相垂直（1 號的對面是 6 號）！" },
              { text: "2 號面", tag: "誤將相鄰面當作相對面", feedback: "2 號直接連在 5 號右邊，摺起來互成 90° 垂直喔！" },
              { text: "4 號面", tag: null, feedback: "沒被亂序數字騙到！沿 5→2→6→4 走出 Z 字型，頭尾 5 號與 4 號相對平行，不會垂直！" },
              { text: "6 號面", tag: "階梯展開圖折疊空間誤判", feedback: "5 號當地板時，2 號站東牆、6 號轉南牆（都垂直 5 號），4 號才蓋上屋頂平行 5 號！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("數字打亂照樣秒殺：從 5 號出發畫 Z 字型！", [
              { title: "1. 找 5 號位置", expr: "中排左格(當地板)" },
              { title: "2. 走 Z 字 4 格", expr: "5 → 2 → 6 → 4" },
              { title: "3. 鎖定對面", expr: "5 號 ↔ 4 號 ✅", highlight: true }
            ], "三組相對面：3↔2、1↔6、5↔4！"),
            explanation: "一句話記住：別背數字位置，從 5 號沿階梯畫 Z 字型「5→2→6→4」，頭尾 5 與 4 相對不垂直！"
          },
          {
            stem: "如圖是一個正方體的展開圖（3-3 型），面上標有 1 到 6 的數字。\n將它摺成正方體後，哪一個面「不會」和 2 號面互相垂直？",
            svg: svgCubeStairNet("33", ["1", "2", "3", "4", "5", "6"], "2"),
            options: [
              { text: "1 號面", tag: "誤將相鄰面當作相對面", feedback: "1 號就在 2 號左邊，摺起來直接互相垂直（1 的對面是 3）！" },
              { text: "3 號面", tag: "誤將相鄰面當作相對面", feedback: "3 號就在 2 號右邊，摺起來互相垂直喔！" },
              { text: "4 號面", tag: "階梯展開圖折疊空間誤判", feedback: "3 號當底面時，2 號站西牆、4 號站南牆（互垂），5 號才轉去東牆正對 2 號！" },
              { text: "5 號面", tag: null, feedback: "太厲害了！先用跳一格配出 1↔3 與 4↔6，剩下的 2 與 5（Z 字型 2→3→4→5）正好相對平行！" }
            ],
            answer: 3,
            explanationSvg: S.stepFlow("3-3 展開圖：先跳一格消去兩組，再 Z 字鎖定！", [
              { title: "1. 上排跳一格", expr: "1 號 ↔ 3 號" },
              { title: "2. 下排跳一格", expr: "4 號 ↔ 6 號" },
              { title: "3. Z 字／剩餘組", expr: "2 號 ↔ 5 號 ✅", highlight: true }
            ], "✅ 2 號和 5 號互相平行，所以不會互相垂直！"),
            explanation: "一句話記住：上排跳一格 1↔3、下排跳一格 4↔6，最後 2→3→4→5 成 Z 字型，2 號與 5 號相對不垂直！"
          }
        ]
      },

      // ==================== 第 10 題 ====================
      {
        num: 10,
        source: "學力架構仿寫-Q10",
        typeBadge: "🟢 純概念免算",
        concept: "斜板垂直不變性遷移至一般 n 角柱",
        guidingQuestion: "想一想這個角柱有幾個直立的長方形側面？不管放平桌還是放斜板，每個側面永遠和底面成幾度？",
        original: {
          stem: "如圖，將一個六角柱積木的底面平貼在一個傾斜的木板 G 面上，請問這個六角柱共有多少個面和 G 面互相垂直？",
          svg: svgPrismOnSlope("六角柱積木", "G 面", false),
          options: [
            { text: "0 個", tag: "受重力方向迷思影響（誤認歪斜就沒有垂直）", feedback: "木板傾斜不改變兩面之間的 90° 夾角！六角柱的 6 個側面依然全都和 G 面垂直！" },
            { text: "2 個", tag: "誤將上下 2 個平行底面當作垂直面", feedback: "上下 2 個六邊形底面和 G 面分別是重合與「平行」，垂直的是 6 個側面！" },
            { text: "6 個", tag: null, feedback: "遷移滿分！六角柱的 6 個側面永遠垂直於底面，底面貼齊斜板 G 面時，這 6 個面也都和 G 面垂直！" },
            { text: "8 個", tag: "誤將六角柱全部 8 個面都算入垂直面", feedback: "8 個是六角柱的全部面數，必須扣掉貼住 G 面的底面和正上方平行的頂面，剩 6 個！" }
          ],
          answer: 2,
          explanationSvg: S.solidCard("六角柱平貼斜板 G 面：垂直只看 90° 夾角！", "六角柱", "2 個六邊形(重合/平行)", "6 個長方形(全⊥G面)", "共 8 個面", "18 條邊", "12 個頂點", "✅ 側面數＝6 → 共有 6 個面和斜板 G 面互相垂直！"),
          explanation: "一句話記住：六角柱的 6 個側面永遠和底面成 90°，底面平貼斜板 G 面時，共有 6 個面和 G 面垂直！"
        },
        similar: [
          {
            stem: "如圖，將一個七角柱積木的底面平貼在一個傾斜的木板 H 面上，請問這個七角柱共有多少個面和 H 面互相垂直？",
            svg: svgPrismOnSlope("七角柱積木", "H 面", false),
            options: [
              { text: "0 個", tag: "受重力方向迷思影響（誤認歪斜就沒有垂直）", feedback: "斜板只是把整個積木一起傾斜，七角柱的 7 個側面和 H 面夾角依然是 90°！" },
              { text: "7 個", tag: null, feedback: "完全正確！七角柱有 7 個側面垂直於底面，平貼斜板 H 面時就有 7 個面和 H 面垂直！" },
              { text: "2 個", tag: "誤將上下 2 個平行底面當作垂直面", feedback: "上下 2 個七邊形底面與 H 面重合或平行，和 H 面垂直的是 7 個側面！" },
              { text: "9 個", tag: "誤將七角柱全部 9 個面都算入垂直面", feedback: "七角柱全部 9 個面要扣掉上下 2 個底面，剩下 7 個側面才和 H 面垂直！" }
            ],
            answer: 1,
            explanationSvg: S.solidCard("七角柱平貼斜板 H 面：7 個側面全部 ⊥ H 面！", "七角柱", "2 個七邊形(不垂直)", "7 個側面(全⊥H面)", "共 9 個面", "21 條邊", "14 個頂點", "✅ 共有 7 個面和斜板 H 面互相垂直！"),
            explanation: "一句話記住：n 角柱底面平貼斜板時，永遠有 n 個側面和斜板垂直，七角柱就是 7 個！"
          },
          {
            stem: "如圖，將一個八角柱積木的底面平貼在一個傾斜的木板 K 面上，請問這個八角柱共有多少個面和 K 面互相垂直？",
            svg: svgPrismOnSlope("八角柱積木", "K 面", false),
            options: [
              { text: "0 個", tag: "受重力方向迷思影響（誤認歪斜就沒有垂直）", feedback: "只要底面平貼 K 面，八角柱的側面就和 K 面保持 90° 垂直，不是 0 個！" },
              { text: "2 個", tag: "誤將上下 2 個平行底面當作垂直面", feedback: "2 個是上下底面，垂直於 K 面的是四周 8 個長方形側面！" },
              { text: "10 個", tag: "誤將八角柱全部 10 個面都算入垂直面", feedback: "10 個是全部面數，要扣掉貼板底面和平行頂面，剩 8 個側面！" },
              { text: "8 個", tag: null, feedback: "滿分通關！八角柱的 8 個側面永遠與底面垂直，平貼斜板 K 面時仍有 8 個面與 K 面垂直！" }
            ],
            answer: 3,
            explanationSvg: S.solidCard("八角柱平貼斜板 K 面：8 個側面全部 ⊥ K 面！", "八角柱", "2 個八邊形(不垂直)", "8 個側面(全⊥K面)", "共 10 個面", "24 條邊", "16 個頂點", "✅ 共有 8 個面和斜板 K 面互相垂直！"),
            explanation: "一句話記住：八角柱有 8 個直立側面和底面成 90°，平貼斜板 K 面時共有 8 個面和 K 面垂直！"
          }
        ]
      }
    ]
  };
})();
