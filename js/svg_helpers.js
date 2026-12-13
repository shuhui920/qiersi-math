// =========================================================================
// 五上數學共用視覺化 SVG 圖解產生器 (window.MATH_SVG)
// 專為國小五年級設計：清晰、大字體、免外部圖檔、手機平板高解析縮放
// =========================================================================
(function () {
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function wrap(title, body, footer, h, w) {
    w = w || 540;
    h = h || 190;
    return (
      '<svg viewBox="0 0 ' + w + ' ' + h + '" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="' + w + '" height="' + h + '" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      (title ? '<text x="' + (w / 2) + '" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">' + esc(title) + '</text>' : '') +
      body +
      (footer ? '<text x="' + (w / 2) + '" y="' + (h - 12) + '" text-anchor="middle" font-size="13.5" font-weight="900" fill="#059669">' + esc(footer) + '</text>' : '') +
      '</svg>'
    );
  }

  // 1. 因數配對卡片圖：pairs = [[1,24],[2,12],[3,8],[4,6]]
  function factorPairs(title, n, pairs, footer) {
    var cols = Math.min(pairs.length, 5);
    var rows = Math.ceil(pairs.length / cols);
    var cellW = Math.floor(490 / Math.max(cols, 1));
    var startX = Math.floor((540 - cellW * cols) / 2);
    var body = '<text x="270" y="47" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">把 ' + esc(n) + ' 拆成兩數相乘（找因數要「成對」找才不會漏！）</text>';
    pairs.forEach(function (p, i) {
      var r = Math.floor(i / cols);
      var c = i % cols;
      var x = startX + c * cellW + 4;
      var y = 60 + r * 46;
      body +=
        '<rect x="' + x + '" y="' + y + '" width="' + (cellW - 8) + '" height="36" rx="8" fill="#ffffff" stroke="#3b82f6" stroke-width="1.8"/>' +
        '<text x="' + (x + (cellW - 8) / 2) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="14.5" font-weight="800" fill="#1e293b">' + esc(p[0]) + ' × ' + esc(p[1]) + '</text>';
    });
    return wrap(title, body, footer, 94 + rows * 46);
  }

  // 2. 兩組清單對照圈選圖（公因數／公倍數／篩選比對）
  function commonCompare(title, labelA, listA, labelB, listB, commonArr, footer) {
    var commonSet = {};
    (commonArr || []).forEach(function (v) { commonSet[String(v)] = true; });
    function drawRow(label, list, y, accent) {
      var s = '<text x="16" y="' + (y + 22) + '" font-size="13.5" font-weight="800" fill="#1e293b">' + esc(label) + '</text>';
      var maxItems = Math.min(list.length, 9);
      var step = Math.min(46, Math.floor(415 / Math.max(maxItems, 1)));
      for (var i = 0; i < maxItems; i++) {
        var val = String(list[i]);
        var isCom = !!commonSet[val];
        var x = 112 + i * step;
        s +=
          '<rect x="' + x + '" y="' + y + '" width="' + (step - 5) + '" height="32" rx="8" fill="' + (isCom ? "#dcfce7" : "#ffffff") + '" stroke="' + (isCom ? "#059669" : accent) + '" stroke-width="' + (isCom ? 2.4 : 1.4) + '"/>' +
          '<text x="' + (x + (step - 5) / 2) + '" y="' + (y + 21) + '" text-anchor="middle" font-size="13.5" font-weight="' + (isCom ? 900 : 700) + '" fill="' + (isCom ? "#065f46" : "#334155") + '">' + esc(val) + '</text>';
      }
      return s;
    }
    var body =
      drawRow(labelA, listA, 42, "#93c5fd") +
      drawRow(labelB, listB, 88, "#fcd34d") +
      '<text x="270" y="142" text-anchor="middle" font-size="12.5" font-weight="700" fill="#047857">🟩 綠色框＝兩邊都出現的共同數（公因數／公倍數）</text>';
    return wrap(title, body, footer, 174);
  }

  // 3. 倍數週期時間軸（公倍數重疊點）
  function timelineMultiples(title, labelA, numsA, labelB, numsB, commonNums, maxVal, footer) {
    var x1 = 96, x2 = 508, span = x2 - x1;
    var comMap = {};
    (commonNums || []).forEach(function (v) { comMap[v] = true; });
    var body =
      '<text x="16" y="64" font-size="13" font-weight="800" fill="#1d4ed8">' + esc(labelA) + '</text>' +
      '<line x1="' + x1 + '" y1="60" x2="' + x2 + '" y2="60" stroke="#93c5fd" stroke-width="3"/>' +
      '<text x="16" y="114" font-size="13" font-weight="800" fill="#b45309">' + esc(labelB) + '</text>' +
      '<line x1="' + x1 + '" y1="110" x2="' + x2 + '" y2="110" stroke="#fcd34d" stroke-width="3"/>';

    (numsA || []).forEach(function (v) {
      var px = x1 + Math.round((v / maxVal) * span);
      var isC = !!comMap[v];
      body +=
        '<circle cx="' + px + '" cy="60" r="' + (isC ? 7 : 5) + '" fill="' + (isC ? "#059669" : "#2563eb") + '"/>' +
        '<text x="' + px + '" y="46" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + (isC ? "#059669" : "#1d4ed8") + '">' + v + '</text>';
    });
    (numsB || []).forEach(function (v) {
      var px = x1 + Math.round((v / maxVal) * span);
      var isC = !!comMap[v];
      body +=
        '<circle cx="' + px + '" cy="110" r="' + (isC ? 7 : 5) + '" fill="' + (isC ? "#059669" : "#d97706") + '"/>' +
        '<text x="' + px + '" y="132" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + (isC ? "#059669" : "#b45309") + '">' + v + '</text>';
      if (isC) {
        body += '<line x1="' + px + '" y1="67" x2="' + px + '" y2="103" stroke="#059669" stroke-width="2.2" stroke-dasharray="3 3"/>';
      }
    });
    return wrap(title, body, footer, 168);
  }

  // 4. 3/2/5 倍數各位數字拆解圖
  function digitSumBox(title, digits, sumText, verdictText, isOk, footer) {
    var step = 52;
    var startX = Math.max(24, Math.floor((340 - digits.length * step) / 2));
    var body = "";
    digits.forEach(function (d, i) {
      var x = startX + i * step;
      var isBox = (d === "□" || d === "?");
      body +=
        '<rect x="' + x + '" y="46" width="40" height="44" rx="8" fill="' + (isBox ? "#fef3c7" : "#ffffff") + '" stroke="' + (isBox ? "#d97706" : "#3b82f6") + '" stroke-width="2.2"/>' +
        '<text x="' + (x + 20) + '" y="76" text-anchor="middle" font-size="22" font-weight="900" fill="' + (isBox ? "#b45309" : "#0f172a") + '">' + esc(d) + '</text>';
      if (i < digits.length - 1) {
        body += '<text x="' + (x + 46) + '" y="74" text-anchor="middle" font-size="16" font-weight="800" fill="#64748b">+</text>';
      }
    });
    var rx = startX + digits.length * step + 8;
    body +=
      '<rect x="' + Math.min(rx, 355) + '" y="44" width="165" height="48" rx="10" fill="' + (isOk ? "#dcfce7" : "#fee2e2") + '" stroke="' + (isOk ? "#059669" : "#e11d48") + '" stroke-width="2"/>' +
      '<text x="' + (Math.min(rx, 355) + 82) + '" y="65" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0f172a">' + esc(sumText) + '</text>' +
      '<text x="' + (Math.min(rx, 355) + 82) + '" y="84" text-anchor="middle" font-size="13" font-weight="900" fill="' + (isOk ? "#059669" : "#be123c") + '">' + esc(verdictText) + '</text>';
    return wrap(title, body, footer, 134);
  }

  // 5. 分數長條視覺比較圖：bars = [{ label, total, filled, color, note }]
  function fractionBars(title, bars, footer) {
    var body = "";
    var barX = 110, barW = 310;
    bars.forEach(function (b, idx) {
      var y = 42 + idx * 42;
      var col = b.color || (idx % 2 === 0 ? "#3b82f6" : "#10b981");
      body += '<text x="16" y="' + (y + 20) + '" font-size="14" font-weight="800" fill="#1e293b">' + esc(b.label) + '</text>';
      var segW = barW / b.total;
      for (var s = 0; s < b.total; s++) {
        var fill = s < b.filled ? col : "#ffffff";
        var op = s < b.filled ? "0.82" : "1";
        body += '<rect x="' + (barX + s * segW) + '" y="' + y + '" width="' + segW + '" height="28" fill="' + fill + '" fill-opacity="' + op + '" stroke="#334155" stroke-width="1.2"/>';
      }
      if (b.note) {
        body += '<text x="' + (barX + barW + 10) + '" y="' + (y + 20) + '" font-size="13" font-weight="800" fill="' + col + '">' + esc(b.note) + '</text>';
      }
    });
    return wrap(title, body, footer, 66 + bars.length * 42);
  }

  // 6. 擴分／約分分子分母同乘除轉換圖
  function fractionTransform(title, n1, d1, opText, n2, d2, footer) {
    var body =
      // 左分數
      '<rect x="75" y="48" width="90" height="86" rx="12" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>' +
      '<text x="120" y="80" text-anchor="middle" font-size="24" font-weight="900" fill="#1e3a8a">' + esc(n1) + '</text>' +
      '<line x1="92" y1="91" x2="148" y2="91" stroke="#1e3a8a" stroke-width="3"/>' +
      '<text x="120" y="121" text-anchor="middle" font-size="24" font-weight="900" fill="#1e3a8a">' + esc(d1) + '</text>' +
      // 上下同步箭頭
      '<path d="M 176 66 Q 270 36 364 66" fill="none" stroke="#e11d48" stroke-width="2.6"/>' +
      '<polygon points="357,59 368,67 355,70" fill="#e11d48"/>' +
      '<text x="270" y="46" text-anchor="middle" font-size="14" font-weight="900" fill="#be123c">' + esc(opText) + '</text>' +
      '<path d="M 176 116 Q 270 146 364 116" fill="none" stroke="#e11d48" stroke-width="2.6"/>' +
      '<polygon points="357,123 368,115 355,112" fill="#e11d48"/>' +
      '<text x="270" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#be123c">' + esc(opText) + '</text>' +
      '<text x="270" y="98" text-anchor="middle" font-size="26" font-weight="900" fill="#059669">＝</text>' +
      // 右分數
      '<rect x="375" y="48" width="90" height="86" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2.4"/>' +
      '<text x="420" y="80" text-anchor="middle" font-size="24" font-weight="900" fill="#065f46">' + esc(n2) + '</text>' +
      '<line x1="392" y1="91" x2="448" y2="91" stroke="#065f46" stroke-width="3"/>' +
      '<text x="420" y="121" text-anchor="middle" font-size="24" font-weight="900" fill="#065f46">' + esc(d2) + '</text>';
    return wrap(title, body, footer, 178);
  }

  // 7. 分數／通用數線標點圖（可用於題目圖或解析圖）
  // ticks: total intervals, labels: [{ pos, text }], marks: [{ pos, label, color, sub }]
  function numberLine(title, totalTicks, labels, marks, footer) {
    var x1 = 44, x2 = 496, span = x2 - x1;
    var step = span / totalTicks;
    var y = 84;
    var body =
      '<line x1="26" y1="' + y + '" x2="516" y2="' + y + '" stroke="#1e293b" stroke-width="2.5"/>' +
      '<polygon points="516,' + (y - 6) + ' 528,' + y + ' 516,' + (y + 6) + '" fill="#1e293b"/>';
    for (var i = 0; i <= totalTicks; i++) {
      var tx = x1 + i * step;
      var isEnd = (i === 0 || i === totalTicks);
      body += '<line x1="' + tx + '" y1="' + (y - (isEnd ? 11 : 7)) + '" x2="' + tx + '" y2="' + (y + (isEnd ? 11 : 7)) + '" stroke="#1e293b" stroke-width="' + (isEnd ? 2.6 : 1.5) + '"/>';
    }
    (labels || []).forEach(function (l) {
      var lx = x1 + l.pos * step;
      body += '<text x="' + lx + '" y="' + (y + 28) + '" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">' + esc(l.text) + '</text>';
    });
    (marks || []).forEach(function (m) {
      var mx = x1 + m.pos * step;
      var col = m.color || "#dc2626";
      body +=
        '<text x="' + mx + '" y="46" text-anchor="middle" font-size="14" font-weight="900" fill="' + col + '">' + esc(m.label) + '</text>' +
        (m.sub ? '<text x="' + mx + '" y="61" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">' + esc(m.sub) + '</text>' : '') +
        '<line x1="' + mx + '" y1="' + (m.sub ? 64 : 52) + '" x2="' + mx + '" y2="' + (y - 6) + '" stroke="' + col + '" stroke-width="2"/>' +
        '<circle cx="' + mx + '" cy="' + y + '" r="5.5" fill="' + col + '"/>';
    });
    return wrap(title, body, footer, footer ? 148 : 126);
  }

  // 8. 三角形邊角示意圖
  // opts: { a, b, c (angles at top, left, right), sLeft, sRight, sBottom, note, isRight }
  function triangleDiagram(title, opts, footer) {
    opts = opts || {};
    var pTop = opts.isRight ? [160, 48] : [270, 46];
    var pL = [160, 142];
    var pR = [380, 142];
    var body =
      '<polygon points="' + pTop[0] + ',' + pTop[1] + ' ' + pL[0] + ',' + pL[1] + ' ' + pR[0] + ',' + pR[1] + '" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.6"/>';
    if (opts.isRight) {
      body += '<rect x="160" y="128" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2"/>';
    }
    if (opts.a) body += '<text x="' + (pTop[0] + (opts.isRight ? 18 : 0)) + '" y="' + (pTop[1] + 24) + '" text-anchor="middle" font-size="14" font-weight="900" fill="#be123c">' + esc(opts.a) + '</text>';
    if (opts.b) body += '<text x="' + (pL[0] + 26) + '" y="' + (pL[1] - 10) + '" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">' + esc(opts.b) + '</text>';
    if (opts.c) body += '<text x="' + (pR[0] - 28) + '" y="' + (pR[1] - 10) + '" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">' + esc(opts.c) + '</text>';
    if (opts.sLeft) body += '<text x="' + ((pTop[0] + pL[0]) / 2 - 22) + '" y="' + ((pTop[1] + pL[1]) / 2) + '" text-anchor="end" font-size="14" font-weight="800" fill="#0f172a">' + esc(opts.sLeft) + '</text>';
    if (opts.sRight) body += '<text x="' + ((pTop[0] + pR[0]) / 2 + 22) + '" y="' + ((pTop[1] + pR[1]) / 2) + '" text-anchor="start" font-size="14" font-weight="800" fill="#0f172a">' + esc(opts.sRight) + '</text>';
    if (opts.sBottom) body += '<text x="' + ((pL[0] + pR[0]) / 2) + '" y="' + (pL[1] + 20) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#0f172a">' + esc(opts.sBottom) + '</text>';
    if (opts.note) body += '<text x="415" y="96" font-size="13" font-weight="800" fill="#b45309">' + esc(opts.note) + '</text>';
    return wrap(title, body, footer, 190);
  }

  // 9. 多邊形切割三角形示意圖（n = 4..8）
  function polygonCut(title, n, footer) {
    var cx = 185, cy = 104, r = 56;
    var pts = [];
    for (var i = 0; i < n; i++) {
      var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      pts.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)]);
    }
    var polyPts = pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    var diags = "";
    for (var j = 2; j <= n - 2; j++) {
      diags += '<line x1="' + pts[0][0].toFixed(1) + '" y1="' + pts[0][1].toFixed(1) + '" x2="' + pts[j][0].toFixed(1) + '" y2="' + pts[j][1].toFixed(1) + '" stroke="#e11d48" stroke-width="2" stroke-dasharray="5 3"/>';
    }
    var tris = n - 2;
    var sumDeg = tris * 180;
    var body =
      '<polygon points="' + polyPts + '" fill="#dbeafe" fill-opacity="0.6" stroke="#1d4ed8" stroke-width="2.4"/>' +
      diags +
      '<circle cx="' + pts[0][0].toFixed(1) + '" cy="' + pts[0][1].toFixed(1) + '" r="4.5" fill="#e11d48"/>' +
      '<rect x="278" y="54" width="234" height="96" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
      '<text x="395" y="80" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">' + n + ' 邊形可切成 ' + tris + ' 個三角形</text>' +
      '<text x="395" y="108" text-anchor="middle" font-size="14" font-weight="800" fill="#be123c">180° × (' + n + ' − 2) ＝ ' + sumDeg + '°</text>' +
      '<text x="395" y="134" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">正 ' + n + ' 邊形每內角＝' + Math.round((sumDeg / n) * 10) / 10 + '°</text>';
    return wrap(title, body, footer, 186);
  }

  // 10. 扇形圓心角圖（支援題目圖與解析圖）
  function sectorCircle(title, deg, labelText, color, footer) {
    color = color || "#3b82f6";
    var cx = 190, cy = 104, r = 56;
    var rad = (deg * Math.PI) / 180;
    var x2 = cx + r * Math.cos(-rad);
    var y2 = cy + r * Math.sin(-rad);
    var largeArc = deg > 180 ? 1 : 0;
    var path = deg >= 360
      ? '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + color + '" fill-opacity="0.35" stroke="' + color + '" stroke-width="2.5"/>'
      : '<path d="M ' + cx + ' ' + cy + ' L ' + (cx + r) + ' ' + cy + ' A ' + r + ' ' + r + ' 0 ' + largeArc + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="' + color + '" fill-opacity="0.35" stroke="' + color + '" stroke-width="2.5"/>';
    var body =
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>' +
      path +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#0f172a"/>' +
      '<rect x="285" y="56" width="225" height="90" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
      '<text x="397" y="84" text-anchor="middle" font-size="16" font-weight="900" fill="#1e3a8a">圓心角 ＝ ' + deg + '°</text>' +
      '<text x="397" y="112" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">' + esc(labelText || (deg + '° ÷ 360°')) + '</text>' +
      '<text x="397" y="135" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">完整一圈周角 ＝ 360°</text>';
    return wrap(title, body, footer, 186);
  }

  // 11. 方格紙線對稱示意圖
  // leftCells: [[r,c], ...], rightCells: [[r,c], ...], cols (even), rows
  function symmetryGrid(title, cols, rows, leftCells, rightCells, showAxis, footer) {
    var cell = Math.min(26, Math.floor(110 / rows));
    var gw = cols * cell;
    var gh = rows * cell;
    var ox = Math.floor((540 - gw) / 2);
    var oy = 40;
    var body = "";
    // Grid background
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        body += '<rect x="' + (ox + c * cell) + '" y="' + (oy + r * cell) + '" width="' + cell + '" height="' + cell + '" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>';
      }
    }
    (leftCells || []).forEach(function (pt) {
      body += '<rect x="' + (ox + pt[1] * cell + 1) + '" y="' + (oy + pt[0] * cell + 1) + '" width="' + (cell - 2) + '" height="' + (cell - 2) + '" fill="#3b82f6" fill-opacity="0.75"/>';
    });
    (rightCells || []).forEach(function (pt) {
      body += '<rect x="' + (ox + pt[1] * cell + 1) + '" y="' + (oy + pt[0] * cell + 1) + '" width="' + (cell - 2) + '" height="' + (cell - 2) + '" fill="#10b981" fill-opacity="0.75"/>';
    });
    if (showAxis !== false) {
      var ax = ox + (cols / 2) * cell;
      body += '<line x1="' + ax + '" y1="' + (oy - 8) + '" x2="' + ax + '" y2="' + (oy + gh + 8) + '" stroke="#e11d48" stroke-width="3" stroke-dasharray="6 4"/>';
      body += '<text x="' + (ax + 8) + '" y="' + (oy - 2) + '" font-size="11.5" font-weight="900" fill="#be123c">對稱軸</text>';
    }
    return wrap(title, body, footer, oy + gh + 38);
  }

  // 12. 步驟流程方塊圖（四則運算順序、連除、情境列式）
  // steps = [{ title, expr, highlight }]
  function stepFlow(title, steps, footer) {
    var n = steps.length;
    var gap = 22;
    var boxW = Math.floor((500 - (n - 1) * gap) / n);
    var startX = Math.floor((540 - (n * boxW + (n - 1) * gap)) / 2);
    var body = "";
    steps.forEach(function (st, i) {
      var x = startX + i * (boxW + gap);
      var hi = !!st.highlight;
      body +=
        '<rect x="' + x + '" y="46" width="' + boxW + '" height="78" rx="10" fill="' + (hi ? "#ecfdf5" : "#ffffff") + '" stroke="' + (hi ? "#059669" : "#3b82f6") + '" stroke-width="' + (hi ? 2.5 : 1.8) + '"/>' +
        '<text x="' + (x + boxW / 2) + '" y="68" text-anchor="middle" font-size="12" font-weight="800" fill="' + (hi ? "#047857" : "#1d4ed8") + '">' + esc(st.title) + '</text>' +
        '<text x="' + (x + boxW / 2) + '" y="102" text-anchor="middle" font-size="14.5" font-weight="900" fill="#0f172a">' + esc(st.expr) + '</text>';
      if (i < n - 1) {
        var ax = x + boxW + 4;
        body += '<text x="' + (ax + 6) + '" y="91" text-anchor="middle" font-size="18" font-weight="900" fill="#64748b">→</text>';
      }
    });
    return wrap(title, body, footer, 158);
  }

  // 13. 分配律面積模型圖：h × (w1 ± w2)
  function distributiveBox(title, hLabel, w1Label, w2Label, op, eqText, footer) {
    var body =
      '<rect x="95" y="48" width="190" height="72" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>' +
      '<rect x="285" y="48" width="150" height="72" fill="' + (op === "-" ? "#fee2e2" : "#dcfce7") + '" stroke="' + (op === "-" ? "#e11d48" : "#059669") + '" stroke-width="2.2" ' + (op === "-" ? 'stroke-dasharray="5 3"' : '') + '/>' +
      '<text x="82" y="90" text-anchor="end" font-size="15" font-weight="900" fill="#1e3a8a">' + esc(hLabel) + '</text>' +
      '<text x="190" y="90" text-anchor="middle" font-size="15" font-weight="800" fill="#1d4ed8">' + esc(hLabel) + ' × ' + esc(w1Label) + '</text>' +
      '<text x="360" y="90" text-anchor="middle" font-size="15" font-weight="800" fill="' + (op === "-" ? "#be123c" : "#047857") + '">' + (op === "-" ? "扣掉 " : "+ ") + esc(hLabel) + ' × ' + esc(w2Label) + '</text>' +
      '<text x="190" y="41" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">' + esc(w1Label) + '</text>' +
      '<text x="360" y="41" text-anchor="middle" font-size="13" font-weight="800" fill="' + (op === "-" ? "#be123c" : "#047857") + '">' + esc(w2Label) + '</text>' +
      '<text x="270" y="144" text-anchor="middle" font-size="14.5" font-weight="900" fill="#0f172a">' + esc(eqText) + '</text>';
    return wrap(title, body, footer, 174);
  }

  // 14. 平面圖形底與高對應圖（shape: "parallelogram" | "triangle" | "trapezoid" | "obtuse_triangle"）
  function areaFigure(title, shape, baseLabel, heightLabel, topLabel, formulaText, footer) {
    var body = "";
    if (shape === "parallelogram") {
      body +=
        '<polygon points="150,52 330,52 290,132 110,132" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<line x1="110" y1="132" x2="290" y2="132" stroke="#1d4ed8" stroke-width="4.5"/>' +
        '<line x1="150" y1="52" x2="150" y2="132" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/>' +
        '<rect x="150" y="120" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
        '<text x="200" y="152" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">底＝' + esc(baseLabel) + '</text>' +
        '<text x="168" y="96" font-size="13.5" font-weight="900" fill="#dc2626">高＝' + esc(heightLabel) + '</text>';
    } else if (shape === "obtuse_triangle") {
      body +=
        '<polygon points="105,52 175,132 305,132" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<line x1="175" y1="132" x2="305" y2="132" stroke="#1d4ed8" stroke-width="4.5"/>' +
        '<line x1="95" y1="132" x2="175" y2="132" stroke="#64748b" stroke-width="1.8" stroke-dasharray="4 3"/>' +
        '<line x1="105" y1="52" x2="105" y2="132" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/>' +
        '<rect x="105" y="120" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
        '<text x="240" y="152" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">底＝' + esc(baseLabel) + '</text>' +
        '<text x="98" y="96" text-anchor="end" font-size="13.5" font-weight="900" fill="#dc2626">外高＝' + esc(heightLabel) + '</text>';
    } else if (shape === "trapezoid") {
      body +=
        '<polygon points="155,52 265,52 315,132 105,132" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<line x1="155" y1="52" x2="265" y2="52" stroke="#059669" stroke-width="4"/>' +
        '<line x1="105" y1="132" x2="315" y2="132" stroke="#1d4ed8" stroke-width="4"/>' +
        '<line x1="155" y1="52" x2="155" y2="132" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/>' +
        '<rect x="155" y="120" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
        '<text x="210" y="45" text-anchor="middle" font-size="13.5" font-weight="900" fill="#059669">上底＝' + esc(topLabel || "") + '</text>' +
        '<text x="210" y="152" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1d4ed8">下底＝' + esc(baseLabel) + '</text>' +
        '<text x="172" y="96" font-size="13.5" font-weight="900" fill="#dc2626">高＝' + esc(heightLabel) + '</text>';
    } else {
      body +=
        '<polygon points="215,52 110,132 315,132" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2.4"/>' +
        '<line x1="110" y1="132" x2="315" y2="132" stroke="#1d4ed8" stroke-width="4.5"/>' +
        '<line x1="215" y1="52" x2="215" y2="132" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 3"/>' +
        '<rect x="215" y="120" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
        '<text x="212" y="152" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">底＝' + esc(baseLabel) + '</text>' +
        '<text x="232" y="96" font-size="13.5" font-weight="900" fill="#dc2626">高＝' + esc(heightLabel) + '</text>';
    }
    if (formulaText) {
      body +=
        '<rect x="342" y="60" width="180" height="68" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
        '<text x="432" y="98" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f172a">' + esc(formulaText) + '</text>';
    }
    return wrap(title, body, footer, 186);
  }

  // 15. 等底等高平行線比較圖
  function equalBaseHeight(title, baseLabel, heightLabel, footer) {
    var body =
      '<line x1="35" y1="48" x2="505" y2="48" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="6 4"/>' +
      '<line x1="35" y1="132" x2="505" y2="132" stroke="#1d4ed8" stroke-width="2.6"/>' +
      '<text x="465" y="42" font-size="11.5" font-weight="800" fill="#dc2626">平行線（處處等高）</text>' +
      // 三角形 A
      '<polygon points="105,48 65,132 145,132" fill="#3b82f6" fill-opacity="0.28" stroke="#1d4ed8" stroke-width="2"/>' +
      '<text x="105" y="108" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">甲</text>' +
      // 三角形 B
      '<polygon points="275,48 195,132 275,132" fill="#10b981" fill-opacity="0.28" stroke="#059669" stroke-width="2"/>' +
      '<text x="248" y="108" text-anchor="middle" font-size="14" font-weight="900" fill="#065f46">乙</text>' +
      // 三角形 C（斜歪）
      '<polygon points="455,48 335,132 415,132" fill="#f59e0b" fill-opacity="0.28" stroke="#d97706" stroke-width="2"/>' +
      '<text x="392" y="108" text-anchor="middle" font-size="14" font-weight="900" fill="#b45309">丙</text>' +
      '<text x="105" y="150" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">底＝' + esc(baseLabel) + '</text>' +
      '<text x="235" y="150" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">底＝' + esc(baseLabel) + '</text>' +
      '<text x="375" y="150" text-anchor="middle" font-size="12.5" font-weight="800" fill="#d97706">底＝' + esc(baseLabel) + '</text>' +
      '<text x="480" y="96" text-anchor="middle" font-size="12.5" font-weight="900" fill="#dc2626">高＝' + esc(heightLabel) + '</text>';
    return wrap(title, body, footer, 184);
  }

  // 16. 柱體／錐體／球體結構特徵卡
  function solidCard(title, solidName, baseDesc, sideDesc, faces, edges, vertices, footer) {
    var body =
      '<rect x="22" y="40" width="496" height="42" rx="10" fill="#eff6ff" stroke="#3b82f6" stroke-width="2"/>' +
      '<text x="270" y="66" text-anchor="middle" font-size="16" font-weight="900" fill="#1e3a8a">' + esc(solidName) + '｜底面：' + esc(baseDesc) + '｜側面：' + esc(sideDesc) + '</text>' +
      // 三欄數字卡
      '<rect x="22" y="94" width="154" height="58" rx="10" fill="#ffffff" stroke="#059669" stroke-width="2"/>' +
      '<text x="99" y="116" text-anchor="middle" font-size="12.5" font-weight="800" fill="#047857">面的總數</text>' +
      '<text x="99" y="142" text-anchor="middle" font-size="18" font-weight="900" fill="#065f46">' + esc(faces) + '</text>' +
      '<rect x="193" y="94" width="154" height="58" rx="10" fill="#ffffff" stroke="#d97706" stroke-width="2"/>' +
      '<text x="270" y="116" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b45309">邊的總數</text>' +
      '<text x="270" y="142" text-anchor="middle" font-size="18" font-weight="900" fill="#92400e">' + esc(edges) + '</text>' +
      '<rect x="364" y="94" width="154" height="58" rx="10" fill="#ffffff" stroke="#7c3aed" stroke-width="2"/>' +
      '<text x="441" y="116" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6d28d9">頂點總數</text>' +
      '<text x="441" y="142" text-anchor="middle" font-size="18" font-weight="900" fill="#5b21b6">' + esc(vertices) + '</text>';
    return wrap(title, body, footer, 186);
  }

  // 17. 通用視覺比較表（rows = [[col1, col2, ...], ...]）
  function table(title, headers, rows, hiRowIdx, footer) {
    var cols = headers.length;
    var cw = Math.floor(500 / cols);
    var ox = 20, oy = 38, rh = 30;
    var body = '<rect x="' + ox + '" y="' + oy + '" width="' + (cw * cols) + '" height="' + rh + '" rx="6" fill="#1e40af"/>';
    headers.forEach(function (h, ci) {
      body += '<text x="' + (ox + ci * cw + cw / 2) + '" y="' + (oy + 20) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">' + esc(h) + '</text>';
    });
    rows.forEach(function (r, ri) {
      var y = oy + (ri + 1) * rh;
      var hi = ri === hiRowIdx;
      body += '<rect x="' + ox + '" y="' + y + '" width="' + (cw * cols) + '" height="' + rh + '" fill="' + (hi ? "#dcfce7" : (ri % 2 === 0 ? "#ffffff" : "#f8fafc")) + '" stroke="#e2e8f0"/>';
      r.forEach(function (cell, ci) {
        body += '<text x="' + (ox + ci * cw + cw / 2) + '" y="' + (y + 20) + '" text-anchor="middle" font-size="13" font-weight="' + (hi ? 900 : 700) + '" fill="' + (hi ? "#065f46" : "#1e293b") + '">' + esc(cell) + '</text>';
      });
    });
    return wrap(title, body, footer, oy + (rows.length + 1) * rh + 34);
  }

  window.MATH_SVG = {
    wrap: wrap,
    factorPairs: factorPairs,
    commonCompare: commonCompare,
    timelineMultiples: timelineMultiples,
    digitSumBox: digitSumBox,
    fractionBars: fractionBars,
    fractionTransform: fractionTransform,
    numberLine: numberLine,
    triangleDiagram: triangleDiagram,
    polygonCut: polygonCut,
    sectorCircle: sectorCircle,
    symmetryGrid: symmetryGrid,
    stepFlow: stepFlow,
    distributiveBox: distributiveBox,
    areaFigure: areaFigure,
    equalBaseHeight: equalBaseHeight,
    solidCard: solidCard,
    table: table
  };
})();
