// =========================================================================
// 第 07 回：第 5 單元(下) 扇形圓心角與複合幾何（學力架構・全新改數原創題庫＋圖表破題版）
// 10 題同架構改數主體題 ＋ 20 題變式類似題 ＝ 30 題（每題附專屬 SVG 圖解與選項迷思標籤）
// =========================================================================
(function () {
  var S = window.MATH_SVG;

  // -------------------- 題目與解析專屬 SVG 產生器 --------------------

  // Q1 同心圓疊合驗證圖（證明半徑不同、幾分之幾圓相同時圓心角完全重疊）
  function expConcentricSectorSVG(title, deg, fracText, rBig, rSmall, wrongNote, footer) {
    var cx = 145, cy = 116, R1 = 62, R2 = 34;
    var rad = (deg * Math.PI) / 180;
    var x1 = cx + R1 * Math.cos(-rad), y1 = cy + R1 * Math.sin(-rad);
    var x2 = cx + R2 * Math.cos(-rad), y2 = cy + R2 * Math.sin(-rad);
    var lg = deg > 180 ? 1 : 0;
    var body =
      '<circle cx="' + cx + '" cy="' + cy + '" r="' + R1 + '" fill="none" stroke="#cbd5e1" stroke-dasharray="4 3"/>' +
      '<path d="M ' + cx + ' ' + cy + ' L ' + (cx + R1) + ' ' + cy + ' A ' + R1 + ' ' + R1 + ' 0 ' + lg + ' 0 ' + x1.toFixed(1) + ' ' + y1.toFixed(1) + ' Z" fill="#93c5fd" fill-opacity="0.45" stroke="#2563eb" stroke-width="2.2"/>' +
      '<path d="M ' + cx + ' ' + cy + ' L ' + (cx + R2) + ' ' + cy + ' A ' + R2 + ' ' + R2 + ' 0 ' + lg + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="#f59e0b" fill-opacity="0.55" stroke="#d97706" stroke-width="2.2"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#0f172a"/>' +
      '<text x="' + (cx + 14) + '" y="' + (cy - 10) + '" font-size="13" font-weight="900" fill="#be123c">' + deg + '°</text>' +
      '<rect x="238" y="42" width="282" height="106" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
      '<text x="379" y="68" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">大圓(半徑 ' + rBig + ') 與 小圓(半徑 ' + rSmall + ')</text>' +
      '<text x="379" y="94" text-anchor="middle" font-size="14" font-weight="900" fill="#059669">同為 ' + fracText + ' 圓 → 圓心角重疊皆 ' + deg + '°！</text>' +
      '<text x="379" y="122" text-anchor="middle" font-size="12.5" font-weight="800" fill="#be123c">' + wrongNote + '</text>';
    return S.wrap(title, body, footer, 186);
  }

  // Q4 圓形剪成兩扇形圖（題目附圖＆解析圖）
  function makeSplitCircleSVG(smallDeg, bigName, smallName, isRight, showAns) {
    var cx = showAns ? 165 : 270;
    var cy = 104, r = 64;
    var rad = (smallDeg * Math.PI) / 180;
    var x2 = cx + r * Math.cos(-rad);
    var y2 = cy + r * Math.sin(-rad);
    var bigDeg = 360 - smallDeg;
    var smallPath = '<path d="M ' + cx + ' ' + cy + ' L ' + (cx + r) + ' ' + cy + ' A ' + r + ' ' + r + ' 0 0 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="#fde68a" stroke="#d97706" stroke-width="2.4"/>';
    var bigPath = '<path d="M ' + cx + ' ' + cy + ' L ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' A ' + r + ' ' + r + ' 0 1 0 ' + (cx + r) + ' ' + cy + ' Z" fill="#bfdbfe" stroke="#2563eb" stroke-width="2.4"/>';
    var rightMark = isRight
      ? '<rect x="' + cx + '" y="' + (cy - 14) + '" width="14" height="14" fill="none" stroke="#dc2626" stroke-width="2.2"/>'
      : '<text x="' + (cx + 24 * Math.cos(-rad / 2) + 8).toFixed(1) + '" y="' + (cy + 24 * Math.sin(-rad / 2) + 4).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="900" fill="#be123c">' + smallDeg + '°</text>';
    var body =
      bigPath + smallPath + rightMark +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#0f172a"/>' +
      '<text x="' + (cx - 28) + '" y="' + (cy + 26) + '" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">' + bigName + '</text>' +
      '<text x="' + (cx + 42 * Math.cos(-rad / 2)).toFixed(1) + '" y="' + (cy + 42 * Math.sin(-rad / 2) + 4).toFixed(1) + '" text-anchor="middle" font-size="13.5" font-weight="900" fill="#92400e">' + smallName + '</text>';
    if (showAns) {
      body +=
        '<rect x="262" y="48" width="256" height="108" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
        '<text x="390" y="76" text-anchor="middle" font-size="14" font-weight="900" fill="#92400e">' + smallName + ' ＝ ' + smallDeg + '°</text>' +
        '<text x="390" y="104" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">' + bigName + ' ＝ 360° − ' + smallDeg + '° ＝ ' + bigDeg + '°</text>' +
        '<text x="390" y="132" text-anchor="middle" font-size="13.5" font-weight="900" fill="#059669">兩者相差 ' + (bigDeg - smallDeg) + '°！</text>';
      return S.wrap("完整圓形＝360°，剪開兩扇形互補成一圈", body, bigName + " 也是標準扇形（優弧扇形），圓心角＝" + bigDeg + "°！", 196);
    }
    return (
      '<svg viewBox="0 0 540 192" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:460px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="192" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q5 四張扇形辨識卡（題目附圖＆解析圖）
  // cards = [{ name, kind: "sector"|"semicircle"|"reflex"|"offcenter"|"segment"|"onrim", deg }]
  function makeSectorIdQuizSVG(cards, showVerdict) {
    var body = "";
    cards.forEach(function (c, i) {
      var cx = 74 + i * 130;
      var cy = showVerdict ? 96 : 86;
      var r = 44;
      var isOk = (c.kind === "sector" || c.kind === "semicircle" || c.kind === "reflex");
      var shape = "";
      if (c.kind === "sector" || c.kind === "reflex") {
        var deg = c.deg || 90;
        var rad = (deg * Math.PI) / 180;
        var x2 = cx + r * Math.cos(-rad);
        var y2 = cy + r * Math.sin(-rad);
        var lg = deg > 180 ? 1 : 0;
        shape = '<path d="M ' + cx + ' ' + cy + ' L ' + (cx + r) + ' ' + cy + ' A ' + r + ' ' + r + ' 0 ' + lg + ' 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="#60a5fa" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2"/>';
      } else if (c.kind === "semicircle") {
        shape = '<path d="M ' + (cx - r) + ' ' + cy + ' L ' + (cx + r) + ' ' + cy + ' A ' + r + ' ' + r + ' 0 0 0 ' + (cx - r) + ' ' + cy + ' Z" fill="#60a5fa" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2"/>';
      } else if (c.kind === "offcenter") {
        // 頂點故意偏左下，不在圓心 O
        var vx = cx - 18, vy = cy + 16;
        var a1 = -0.25, a2 = -1.65;
        var p1x = cx + r * Math.cos(a1), p1y = cy + r * Math.sin(a1);
        var p2x = cx + r * Math.cos(a2), p2y = cy + r * Math.sin(a2);
        shape = '<path d="M ' + vx + ' ' + vy + ' L ' + p1x.toFixed(1) + ' ' + p1y.toFixed(1) + ' A ' + r + ' ' + r + ' 0 0 0 ' + p2x.toFixed(1) + ' ' + p2y.toFixed(1) + ' Z" fill="#60a5fa" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2"/>';
      } else if (c.kind === "segment") {
        // 弓形：一條直弦不經過圓心
        var sx1 = cx - 34, sy1 = cy - 28, sx2 = cx + 34, sy2 = cy - 28;
        shape = '<path d="M ' + sx1 + ' ' + sy1 + ' L ' + sx2 + ' ' + sy2 + ' A ' + r + ' ' + r + ' 0 0 0 ' + sx1 + ' ' + sy1 + ' Z" fill="#60a5fa" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2"/>';
      } else if (c.kind === "onrim") {
        // 頂點落在圓周底部，兩條弦連向圓周
        var rx = cx, ry = cy + r;
        var q1x = cx + 38, q1y = cy - 22;
        var q2x = cx - 38, q2y = cy - 22;
        shape = '<path d="M ' + rx + ' ' + ry + ' L ' + q1x + ' ' + q1y + ' A ' + r + ' ' + r + ' 0 0 0 ' + q2x + ' ' + q2y + ' Z" fill="#60a5fa" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2"/>';
      }
      var borderCol = showVerdict ? (isOk ? "#059669" : "#e11d48") : "#cbd5e1";
      var bgCol = showVerdict ? (isOk ? "#f0fdf4" : "#fff1f2") : "#f8fafc";
      body +=
        '<rect x="' + (cx - 58) + '" y="' + (showVerdict ? 36 : 16) + '" width="116" height="' + (showVerdict ? 132 : 138) + '" rx="10" fill="' + bgCol + '" stroke="' + borderCol + '" stroke-width="2"/>' +
        '<text x="' + cx + '" y="' + (showVerdict ? 54 : 34) + '" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">' + c.name + '</text>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" stroke="#64748b" stroke-width="1.6"/>' +
        shape +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#dc2626"/>' +
        '<text x="' + (cx + 7) + '" y="' + (cy + 13) + '" font-size="11.5" font-weight="900" fill="#dc2626">O</text>';
      if (showVerdict) {
        body += '<text x="' + cx + '" y="158" text-anchor="middle" font-size="12" font-weight="900" fill="' + (isOk ? "#059669" : "#be123c") + '">' + (isOk ? "✅ 頂點在圓心 O" : "❌ 頂點不在 O") + '</text>';
      }
    });
    if (showVerdict) {
      return S.wrap("檢驗扇形兩大條件：頂點在圓心 O ＋ 兩條直邊是半徑與該圓弧", body, "半圓(180°)與大於半圓的優弧，只要頂點在圓心 O 都是標準扇形！", 198);
    }
    return (
      '<svg viewBox="0 0 540 166" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:540px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="166" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q6 扇形連弦成等腰三角形圖（題目附圖＆解析圖）
  function makeSectorChordSVG(deg, fracText, angName, showSolution) {
    var cx = showSolution ? 140 : 220;
    var cy = 148, r = 96;
    var rad = (deg * Math.PI) / 180;
    var x1 = cx + r, y1 = cy;
    var x2 = cx + r * Math.cos(-rad), y2 = cy + r * Math.sin(-rad);
    var baseAng = Math.round((180 - deg) / 2);
    var body =
      '<path d="M ' + cx + ' ' + cy + ' L ' + x1 + ' ' + y1 + ' A ' + r + ' ' + r + ' 0 0 0 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) + ' Z" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2.4"/>' +
      '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#0f172a"/>' +
      '<text x="' + (cx - 12) + '" y="' + (cy + 4) + '" font-size="13" font-weight="900" fill="#0f172a">O</text>' +
      '<text x="' + (x1 - 24) + '" y="' + (y1 - 8) + '" text-anchor="middle" font-size="14" font-weight="900" fill="#be123c">' + angName + '</text>' +
      '<text x="' + ((cx + x1) / 2) + '" y="' + (cy + 18) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1d4ed8">' + (showSolution ? "半徑＝半徑" : fracText + " 圓扇形") + '</text>';
    if (showSolution) {
      body +=
        '<text x="' + (cx + 26) + '" y="' + (cy - 10) + '" font-size="12.5" font-weight="900" fill="#1e3a8a">' + deg + '°</text>' +
        '<rect x="275" y="44" width="244" height="108" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
        '<text x="397" y="70" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">步驟1：圓心角＝360°×' + fracText + '＝' + deg + '°</text>' +
        '<text x="397" y="98" text-anchor="middle" font-size="13.5" font-weight="800" fill="#2563eb">步驟2：兩條半徑等長 → 等腰三角形</text>' +
        '<text x="397" y="128" text-anchor="middle" font-size="14.5" font-weight="900" fill="#059669">' + angName + '＝(180°−' + deg + '°)÷2＝' + baseAng + '°</text>';
      return S.wrap("扇形兩半徑等長 → 隱藏的「等腰三角形」！", body, "先求圓心角 " + deg + "°，再用 (180°−頂角)÷2 求出底角 " + baseAng + "°！", 190);
    }
    return (
      '<svg viewBox="0 0 540 182" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="182" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q7 兩塊三角板（45-45-90 與 30-60-90）拼接／重疊求角圖
  function makeSetSquaresSVG(mode, showSolution) {
    var body = "";
    var title = "", footer = "";
    if (mode === "straight_75") {
      // O=(270,152), 左 30-60-90（60°靠O）, 右 45-45-90（45°靠O）, 中間夾 ∠1 = 75°
      body =
        '<line x1="90" y1="152" x2="450" y2="152" stroke="#0f172a" stroke-width="2.5"/>' +
        '<polygon points="270,152 198,152 198,28" fill="#bfdbfe" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="2.3"/>' +
        '<rect x="198" y="140" width="12" height="12" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>' +
        '<polygon points="270,152 378,152 378,44" fill="#fde68a" fill-opacity="0.72" stroke="#d97706" stroke-width="2.3"/>' +
        '<rect x="366" y="140" width="12" height="12" fill="none" stroke="#d97706" stroke-width="1.8"/>' +
        '<path d="M 252 121 A 36 36 0 0 1 295 127" fill="none" stroke="#e11d48" stroke-width="3"/>' +
        '<text x="275" y="112" text-anchor="middle" font-size="15" font-weight="900" fill="#be123c">∠1</text>' +
        '<text x="216" y="70" font-size="12" font-weight="800" fill="#1e3a8a">乙(30-60-90)</text>' +
        '<text x="330" y="128" font-size="12" font-weight="800" fill="#92400e">甲(45-45-90)</text>';
      if (showSolution) {
        body +=
          '<text x="242" y="145" text-anchor="middle" font-size="13" font-weight="900" fill="#1d4ed8">60°</text>' +
          '<text x="303" y="145" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706">45°</text>';
        title = "標上三角板標準角，再利用平角 180° 秒解！";
        footer = "平角 180° − 60° − 45° ＝ 75°！";
      }
    } else if (mode === "overlap_15") {
      // 兩塊三角板同頂點 O(145,156) 對齊底邊：藍 60°、橘 45°，中間夾 ∠1 = 15°
      body =
        '<line x1="95" y1="156" x2="430" y2="156" stroke="#0f172a" stroke-width="2.2"/>' +
        '<polygon points="145,156 220,156 220,26" fill="#bfdbfe" fill-opacity="0.65" stroke="#1d4ed8" stroke-width="2.3"/>' +
        '<rect x="208" y="144" width="12" height="12" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>' +
        '<polygon points="145,156 270,156 270,31" fill="#fde68a" fill-opacity="0.58" stroke="#d97706" stroke-width="2.3"/>' +
        '<rect x="258" y="144" width="12" height="12" fill="none" stroke="#d97706" stroke-width="1.8"/>' +
        '<path d="M 183 90 A 76 76 0 0 1 199 102" fill="none" stroke="#e11d48" stroke-width="3.2"/>' +
        '<text x="200" y="88" font-size="15" font-weight="900" fill="#be123c">∠1</text>' +
        '<text x="145" y="173" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0f172a">共用頂點 O</text>' +
        '<text x="345" y="76" font-size="12.5" font-weight="800" fill="#1d4ed8">藍色：30°-60°-90°</text>' +
        '<text x="345" y="102" font-size="12.5" font-weight="800" fill="#b45309">橘色：45°-45°-90°</text>';
      if (showSolution) {
        body +=
          '<text x="345" y="132" font-size="14" font-weight="900" fill="#059669">∠1 ＝ 60° − 45° ＝ 15°</text>';
        title = "兩斜邊都從 O 點翹起來：大角減小角！";
        footer = "藍色斜邊翹起 60°、橘色斜邊翹起 45°，夾角＝ 60° − 45° ＝ 15°！";
      }
    } else {
      // straight_105: O=(270,152), 左 30-60-90（30°靠O）, 右 45-45-90（45°靠O）, 中間夾 ∠1 = 105°
      body =
        '<line x1="85" y1="152" x2="455" y2="152" stroke="#0f172a" stroke-width="2.5"/>' +
        '<polygon points="270,152 136,152 136,75" fill="#bfdbfe" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="2.3"/>' +
        '<rect x="136" y="140" width="12" height="12" fill="none" stroke="#1d4ed8" stroke-width="1.8"/>' +
        '<polygon points="270,152 378,152 378,44" fill="#fde68a" fill-opacity="0.72" stroke="#d97706" stroke-width="2.3"/>' +
        '<rect x="366" y="140" width="12" height="12" fill="none" stroke="#d97706" stroke-width="1.8"/>' +
        '<path d="M 239 134 A 36 36 0 0 1 295 127" fill="none" stroke="#e11d48" stroke-width="3"/>' +
        '<text x="268" y="108" text-anchor="middle" font-size="15" font-weight="900" fill="#be123c">∠1</text>' +
        '<text x="150" y="130" font-size="11.5" font-weight="800" fill="#1e3a8a">乙(30-60-90)</text>' +
        '<text x="325" y="130" font-size="11.5" font-weight="800" fill="#92400e">甲(45-45-90)</text>';
      if (showSolution) {
        body +=
          '<text x="230" y="146" text-anchor="middle" font-size="13" font-weight="900" fill="#1d4ed8">30°</text>' +
          '<text x="303" y="146" text-anchor="middle" font-size="13" font-weight="900" fill="#d97706">45°</text>';
        title = "標上 30° 與 45°，再用平角 180° 減掉！";
        footer = "平角 180° − 30° − 45° ＝ 105°！";
      }
    }
    if (showSolution) {
      return S.wrap(title, body, footer, 206);
    }
    return (
      '<svg viewBox="0 0 540 186" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="186" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q8 平行四邊形 ABED ＋ 等腰三角形 DEC（DE＝DC）
  function makeParaIsoSVG(angA, showSolution) {
    var angB = 180 - angA;
    var ang1 = 180 - 2 * angB;
    // A(145,52), D(305,52), E(255,146), B(95,146), C(355,146)
    // DE = sqrt(50^2+94^2) = 106.5; DC = sqrt(50^2+94^2) = 106.5 -> EXACTLY isosceles!
    var body =
      '<polygon points="145,52 305,52 255,146 95,146" fill="#dbeafe" fill-opacity="0.6" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '<polygon points="305,52 255,146 355,146" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="2.4"/>' +
      // 等腰記號 DE 與 DC
      '<line x1="274" y1="95" x2="286" y2="103" stroke="#b45309" stroke-width="2.5"/>' +
      '<line x1="336" y1="95" x2="324" y2="103" stroke="#b45309" stroke-width="2.5"/>' +
      // 頂點標籤
      '<text x="136" y="46" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">A</text>' +
      '<text x="84" y="156" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">B</text>' +
      '<text x="255" y="165" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">E</text>' +
      '<text x="366" y="156" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">C</text>' +
      '<text x="308" y="45" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">D</text>' +
      // 角度標籤
      '<text x="155" y="75" font-size="13.5" font-weight="900" fill="#1e3a8a">' + angA + '°</text>' +
      '<text x="305" y="84" text-anchor="middle" font-size="14" font-weight="900" fill="#be123c">∠1</text>';
    if (showSolution) {
      body +=
        '<text x="122" y="138" font-size="13" font-weight="900" fill="#059669">' + angB + '°</text>' +
        '<text x="275" y="138" font-size="13" font-weight="900" fill="#059669">' + angB + '°</text>' +
        '<text x="334" y="138" text-anchor="middle" font-size="13" font-weight="900" fill="#059669">' + angB + '°</text>' +
        '<rect x="385" y="48" width="142" height="106" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
        '<text x="456" y="72" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">步驟1：∠B＝180°−' + angA + '°</text>' +
        '<text x="456" y="92" text-anchor="middle" font-size="13" font-weight="900" fill="#059669">＝' + angB + '°＝∠DEC</text>' +
        '<text x="456" y="116" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b45309">步驟2：等腰兩底角皆 ' + angB + '°</text>' +
        '<text x="456" y="140" text-anchor="middle" font-size="13.5" font-weight="900" fill="#be123c">∠1＝180°−' + (2 * angB) + '°＝' + ang1 + '°</text>';
      return S.wrap("平行四邊形鄰角互補 → 同位角傳遞 → 等腰求頂角！", body, "∠B＝∠DEC＝∠DCE＝" + angB + "°，故頂角 ∠1＝" + ang1 + "°！", 198);
    }
    return (
      '<svg viewBox="0 0 540 182" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="182" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q9 同排全等特殊三角形坐於水平線上求補角
  function makeRowTrianglesAngleSVG(kind, angName, showSolution) {
    var body = '<line x1="40" y1="146" x2="500" y2="146" stroke="#0f172a" stroke-width="2.6"/>';
    var innerDeg = 60, ansDeg = 120;
    if (kind === "equilateral") {
      innerDeg = 60; ansDeg = 120;
      for (var i = 0; i < 4; i++) {
        var bx = 130 + i * 82;
        body += '<polygon points="' + bx + ',146 ' + (bx + 82) + ',146 ' + (bx + 41) + ',75" fill="#bfdbfe" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="2.2"/>';
      }
      // 角 A 在第一個正三角形左側平角補角
      body +=
        '<path d="M 96 146 A 34 34 0 0 1 147 116" fill="#fecdd3" fill-opacity="0.7" stroke="#e11d48" stroke-width="2.6"/>' +
        '<text x="106" y="122" text-anchor="middle" font-size="15" font-weight="900" fill="#be123c">' + angName + '</text>';
      if (showSolution) {
        body += '<text x="155" y="139" font-size="13.5" font-weight="900" fill="#1d4ed8">60°</text>';
      }
    } else if (kind === "iso_right") {
      innerDeg = 45; ansDeg = 135;
      for (var j = 0; j < 3; j++) {
        var rx = 135 + j * 105;
        body += '<polygon points="' + rx + ',146 ' + (rx + 105) + ',146 ' + (rx + 105) + ',41" fill="#fde68a" fill-opacity="0.72" stroke="#d97706" stroke-width="2.2"/>';
        body += '<rect x="' + (rx + 93) + '" y="134" width="12" height="12" fill="none" stroke="#d97706" stroke-width="1.8"/>';
      }
      body +=
        '<path d="M 101 146 A 34 34 0 0 1 159 122" fill="#fecdd3" fill-opacity="0.7" stroke="#e11d48" stroke-width="2.6"/>' +
        '<text x="115" y="118" text-anchor="middle" font-size="15" font-weight="900" fill="#be123c">' + angName + '</text>';
      if (showSolution) {
        body += '<text x="174" y="140" font-size="13.5" font-weight="900" fill="#b45309">45°</text>';
      }
    } else {
      innerDeg = 30; ansDeg = 150;
      for (var k = 0; k < 3; k++) {
        var tx = 130 + k * 114;
        body += '<polygon points="' + tx + ',146 ' + (tx + 114) + ',146 ' + (tx + 114) + ',80" fill="#bbf7d0" fill-opacity="0.72" stroke="#059669" stroke-width="2.2"/>';
        body += '<rect x="' + (tx + 102) + '" y="134" width="12" height="12" fill="none" stroke="#059669" stroke-width="1.8"/>';
      }
      body +=
        '<path d="M 94 146 A 36 36 0 0 1 161 128" fill="#fecdd3" fill-opacity="0.7" stroke="#e11d48" stroke-width="2.6"/>' +
        '<text x="118" y="114" text-anchor="middle" font-size="15" font-weight="900" fill="#be123c">' + angName + '</text>';
      if (showSolution) {
        body += '<text x="182" y="140" font-size="13.5" font-weight="900" fill="#047857">30°</text>';
      }
    }
    if (showSolution) {
      return S.wrap("抓緊腳下那條水平直線（平角＝180°）！", body, angName + " ＋ 隔壁的 " + innerDeg + "° ＝ 180° → " + angName + " ＝ 180° − " + innerDeg + "° ＝ " + ansDeg + "°！", 186);
    }
    return (
      '<svg viewBox="0 0 540 172" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="172" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // ==================== 單元題庫資料 ====================
  window.UNIT_DATA_REGISTRY["07"] = {
    unitId: "07",
    unitTitle: "第 5 單元(下)：扇形圓心角與複合幾何",
    roundLabel: "第 07 回",
    summaryFocus: "核心概念：扇形圓心角與半徑無關、扇形定義辨識、扇形隱藏等腰三角形、三角板與平行四邊形複合求角",
    questions: [
      // ==================== 第 1 題 ====================
      {
        num: 1,
        source: "學力架構仿寫-Q1",
        typeBadge: "🟢 純概念免算",
        concept: "圓心角只取決於幾分之幾圓，與半徑無關",
        guidingQuestion: "把小圓的 1/4 圓疊到大圓的 1/4 圓上，尖尖的圓心角會不會完全重疊？",
        original: {
          stem: "小安說：「半徑 10 公分的 1/4 圓，和半徑 5 公分的 1/4 圓，圓心角一樣大。」\n小樂說：「半徑 5 公分的 1/2 圓，和半徑 10 公分的 1/4 圓，圓心角一樣大。」\n請問哪些人的說法正確？",
          options: [
            { text: "只有小安正確", tag: null, feedback: "完全正確！1/4 圓圓心角永遠是 90°（與半徑無關），而 1/2 圓是 180° ≠ 90°！" },
            { text: "只有小樂正確", tag: "誤用半徑乘分數比較圓心角", feedback: "圓心角跟半徑幾公分完全無關！不能拿 5×1/2＝10×1/4 來比角度喔！" },
            { text: "兩人的說法都正確", tag: "半徑與圓心角關係混淆", feedback: "小樂說的 1/2 圓是 180°、1/4 圓是 90°，兩個圓心角相差一倍喔！" },
            { text: "兩人的說法都不正確", tag: "誤以為半徑越大圓心角越大", feedback: "不管圓多大，只要都是 1/4 圓，中心張開的角度都剛好是 90°（小安正確）！" }
          ],
          answer: 0,
          explanationSvg: expConcentricSectorSVG("圓心角只看「幾分之幾圓」，直接忽略半徑！", 90, "1/4", "10", "5", "小樂：1/2 圓(180°) ≠ 1/4 圓(90°) ❌", "小安說對、小樂說錯 → 只有小安正確！"),
          explanation: "一句話記住：扇形圓心角只看「幾分之幾圓」，跟半徑長短完全沒有關係！"
        },
        similar: [
          {
            stem: "哥哥說：「半徑 6 公分的 1/6 圓，和半徑 12 公分的 1/6 圓，圓心角一樣大。」\n妹妹說：「半徑 12 公分的 1/6 圓，和半徑 6 公分的 1/3 圓，圓心角一樣大。」\n請問哪些人的說法正確？",
            options: [
              { text: "只有哥哥正確", tag: null, feedback: "抓到重點了！都是 1/6 圓就是 60°，而 1/3 圓是 120°，與半徑大小無關！" },
              { text: "只有妹妹正確", tag: "誤用半徑乘分數比較圓心角", feedback: "1/6 圓是 60°、1/3 圓是 120°，不能用 12×1/6＝6×1/3 來算圓心角喔！" },
              { text: "兩人的說法都正確", tag: "半徑與圓心角關係混淆", feedback: "妹妹把 1/6 圓(60°) 跟 1/3 圓(120°) 搞混成一樣大了喔！" },
              { text: "兩人的說法都不正確", tag: "誤以為半徑越大圓心角越大", feedback: "半徑 6 和半徑 12 的 1/6 圓，圓心角都是 360°÷6＝60°，哥哥是對的！" }
            ],
            answer: 0,
            explanationSvg: expConcentricSectorSVG("大圓和小圓的 1/6 圓，中心張角完全一樣大", 60, "1/6", "12", "6", "妹妹：1/6 圓(60°) ≠ 1/3 圓(120°) ❌", "只有哥哥正確！"),
            explanation: "一句話記住：只要都是 1/6 圓，不管半徑 6 還是 12，圓心角永遠都是 60°！"
          },
          {
            stem: "阿明說：「半徑 9 公分的 1/5 圓，和半徑 3 公分的 3/5 圓，圓心角一樣大。」\n阿華說：「半徑 9 公分的 1/5 圓，和半徑 3 公分的 1/5 圓，圓心角一樣大。」\n請問哪些人的說法正確？",
            options: [
              { text: "只有阿明正確", tag: "誤用半徑乘分數比較圓心角", feedback: "1/5 圓是 72°、3/5 圓是 216°，圓心角不是拿半徑去乘分數喔！" },
              { text: "只有阿華正確", tag: null, feedback: "太棒了！兩個都是 1/5 圓，圓心角都是 72°，所以阿華完全正確！" },
              { text: "兩人的說法都正確", tag: "半徑與圓心角關係混淆", feedback: "阿明受「9×1/5＝3×3/5」誤導，其實 1/5 圓和 3/5 圓角度差了 3 倍！" },
              { text: "兩人的說法都不正確", tag: "誤以為半徑越大圓心角越大", feedback: "圓心角大小不受半徑影響，阿華說兩個 1/5 圓一樣大是正確的！" }
            ],
            answer: 1,
            explanationSvg: expConcentricSectorSVG("遮住半徑只比幾分之幾圓！", 72, "1/5", "9", "3", "阿明：1/5 圓(72°) ≠ 3/5 圓(216°) ❌", "只有阿華正確！"),
            explanation: "一句話記住：把半徑數字遮起來，只要「幾分之幾圓」相同，圓心角就一定一樣大！"
          }
        ]
      },

      // ==================== 第 2 題 ====================
      {
        num: 2,
        source: "學力架構仿寫-Q2",
        typeBadge: "🟢 純概念免算",
        concept: "破除半徑干擾比較圓心角大小",
        guidingQuestion: "題目問「圓心角大小」，半徑是幫忙條件還是干擾條件？把半徑劃掉直接比幾分之幾圓！",
        original: {
          stem: "甲扇形是半徑 4 公分的 1/4 圓；\n乙扇形是半徑 6 公分的 1/6 圓；\n丙扇形是半徑 12 公分的 1/12 圓。\n請問哪一個扇形的圓心角最大？",
          options: [
            { text: "甲扇形", tag: null, feedback: "一眼看穿陷阱！劃掉半徑直接比分數：1/4 ＞ 1/6 ＞ 1/12，甲扇形 90° 最大！" },
            { text: "乙扇形", tag: "分數大小比較失誤", feedback: "1/6 圓是 60°，比甲扇形 1/4 圓（90°）小喔！" },
            { text: "丙扇形", tag: "誤以為半徑越大圓心角越大", feedback: "半徑 12 公分只是障眼法！1/12 圓的圓心角只有 30°，反而是最小的！" },
            { text: "三個一樣大", tag: "誤用半徑乘分數得出相等", feedback: "題目故意讓 4×1/4＝6×1/6＝12×1/12＝1 來誘答，但圓心角只看幾分之幾圓喔！" }
          ],
          answer: 0,
          explanationSvg: S.table("把「干擾半徑」打叉劃掉，直接比幾分之幾圓！", ["扇形", "半徑（干擾）", "幾分之幾圓", "圓心角"], [
            ["甲扇形", "4 公分（忽略）", "1/4 圓（最大）", "90° ⭐"],
            ["乙扇形", "6 公分（忽略）", "1/6 圓", "60°"],
            ["丙扇形", "12 公分（忽略）", "1/12 圓（最小）", "30°"]
          ], 0, "1/4 ＞ 1/6 ＞ 1/12，所以甲扇形的圓心角最大！"),
          explanation: "一句話記住：比圓心角大小直接忽略半徑，幾分之幾圓越大、圓心角就越大！"
        },
        similar: [
          {
            stem: "A 扇形是半徑 8 公分的 1/8 圓；\nB 扇形是半徑 2 公分的 1/2 圓；\nC 扇形是半徑 4 公分的 1/4 圓。\n請問哪一個扇形的圓心角最大？",
            options: [
              { text: "A 扇形", tag: "誤以為半徑越大圓心角越大", feedback: "A 半徑雖最大，但 1/8 圓只有 45°，反而是圓心角最小的喔！" },
              { text: "B 扇形", tag: null, feedback: "滿分過關！直接比分數 1/2 ＞ 1/4 ＞ 1/8，B 扇形是半圓 180° 最大！" },
              { text: "C 扇形", tag: "分數大小比較失誤", feedback: "C 是 1/4 圓（90°），比 B 的 1/2 圓（180°）小一半喔！" },
              { text: "三個一樣大", tag: "誤用半徑乘分數得出相等", feedback: "別被 8×1/8＝2×1/2＝4×1/4 騙了，比圓心角只看幾分之幾圓！" }
            ],
            answer: 1,
            explanationSvg: S.table("直接忽略半徑，比較三個扇形的圓心角", ["扇形", "半徑（干擾）", "幾分之幾圓", "圓心角"], [
              ["A 扇形", "8 公分（忽略）", "1/8 圓", "45°"],
              ["B 扇形", "2 公分（忽略）", "1/2 圓（最大）", "180° ⭐"],
              ["C 扇形", "4 公分（忽略）", "1/4 圓", "90°"]
            ], 1, "1/2 ＞ 1/4 ＞ 1/8，所以 B 扇形圓心角最大！"),
            explanation: "一句話記住：半徑再小都不影響角度，1/2 圓（180°）圓心角最大！"
          },
          {
            stem: "紅扇形是半徑 12 公分的 1/6 圓；\n藍扇形是半徑 8 公分的 1/4 圓；\n綠扇形是半徑 4 公分的 1/2 圓。\n請問哪一個扇形的圓心角「最小」？",
            options: [
              { text: "紅扇形", tag: null, feedback: "太厲害了！沒被半徑 12 騙到，1/6 ＜ 1/4 ＜ 1/2，紅扇形 60° 最小！" },
              { text: "藍扇形", tag: "分數大小比較失誤", feedback: "藍扇形是 1/4 圓（90°），紅扇形 1/6 圓（60°）比它更小喔！" },
              { text: "綠扇形", tag: "誤以為半徑越小圓心角越小", feedback: "綠扇形半徑雖最小，但它是 1/2 圓（180°），反而是圓心角最大的！" },
              { text: "三個一樣大", tag: "誤用半徑乘分數得出相等", feedback: "12×1/6、8×1/4、4×1/2 都是 2，但圓心角只看幾分之幾圓，絕不是一樣大！" }
            ],
            answer: 0,
            explanationSvg: S.table("注意題目問「最小」！忽略半徑比幾分之幾圓", ["扇形", "半徑（干擾）", "幾分之幾圓", "圓心角"], [
              ["紅扇形", "12 公分（忽略）", "1/6 圓（最小）", "60° ⭐"],
              ["藍扇形", "8 公分（忽略）", "1/4 圓", "90°"],
              ["綠扇形", "4 公分（忽略）", "1/2 圓（最大）", "180°"]
            ], 0, "1/6 ＜ 1/4 ＜ 1/2 → 紅扇形的圓心角 60° 最小！"),
            explanation: "一句話記住：比圓心角大小劃掉半徑看分數，1/6 最小，所以紅扇形圓心角最小！"
          }
        ]
      },

      // ==================== 第 3 題 ====================
      {
        num: 3,
        source: "學力架構仿寫-Q3",
        typeBadge: "🔵 概念＋簡算",
        concept: "破除半徑干擾與圓心角差計算",
        guidingQuestion: "先劃掉半徑！看看這兩個扇形相差「幾分之幾圓」，再乘上 360° 就能心算！",
        original: {
          stem: "甲扇形是半徑 12 公分的 1/4 圓，乙扇形是半徑 6 公分的 1/2 圓。請問甲和乙的圓心角相差多少度？",
          options: [
            { text: "0 度", tag: "誤用半徑乘分數相減得 0", feedback: "12×1/4＝6×1/2 只是干擾陷阱！1/4 圓是 90°、1/2 圓是 180°，怎麼會差 0°？" },
            { text: "45 度", tag: "分數減法或圓心角計算失誤", feedback: "1/2 − 1/4 ＝ 1/4 圓，360°÷4＝90°，不是 45° 喔！" },
            { text: "60 度", tag: "360° 等分記憶混亂", feedback: "60° 是 1/6 圓，這裡相差 1/4 圓是 90° 喔！" },
            { text: "90 度", tag: null, feedback: "算得真快！1/2 圓(180°) − 1/4 圓(90°) ＝ 1/4 圓 ＝ 90°！" }
          ],
          answer: 3,
          explanationSvg: S.stepFlow("忽略半徑 12 和 6，只算「幾分之幾圓」的差", [
            { title: "甲（1/4 圓）", expr: "360°÷4 ＝ 90°" },
            { title: "乙（1/2 圓）", expr: "360°÷2 ＝ 180°" },
            { title: "圓心角相差", expr: "180°−90° ＝ 90°", highlight: true }
          ], "也可直接算 1/2 − 1/4 ＝ 1/4 圓 ＝ 90°！"),
          explanation: "一句話記住：先劃掉半徑，1/2 圓和 1/4 圓相差 1/4 圓，也就是 90°！"
        },
        similar: [
          {
            stem: "甲扇形是半徑 12 公分的 1/3 圓，乙扇形是半徑 8 公分的 1/2 圓。請問甲和乙的圓心角相差多少度？",
            options: [
              { text: "0 度", tag: "誤用半徑乘分數相減得 0", feedback: "別拿 12×1/3 和 8×1/2 相減！圓心角只看 1/3 圓和 1/2 圓！" },
              { text: "30 度", tag: "分數減法計算失誤", feedback: "1/2 − 1/3 ＝ 1/6 圓，360°÷6＝60°，不是 30° 喔！" },
              { text: "60 度", tag: null, feedback: "完全正確！1/2 圓(180°) − 1/3 圓(120°) ＝ 60°（剛好是 1/6 圓）！" },
              { text: "120 度", tag: "只算出其中一扇形圓心角", feedback: "120° 是甲扇形自己的圓心角，題目問的是甲和乙「相差」幾度喔！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("忽略半徑 12 和 8，比較 1/2 圓與 1/3 圓", [
              { title: "乙（1/2 圓）", expr: "180°" },
              { title: "甲（1/3 圓）", expr: "120°" },
              { title: "相差度數", expr: "180°−120° ＝ 60°", highlight: true }
            ], "1/2 − 1/3 ＝ 1/6 圓 ＝ 360°÷6 ＝ 60°！"),
            explanation: "一句話記住：1/2 圓是 180°、1/3 圓是 120°，兩者相差 1/6 圓也就是 60°！"
          },
          {
            stem: "甲扇形是半徑 16 公分的 1/8 圓，乙扇形是半徑 8 公分的 1/4 圓。請問甲和乙的圓心角相差多少度？",
            options: [
              { text: "0 度", tag: "誤用半徑乘分數相減得 0", feedback: "半徑 16 和 8 是干擾條件！1/8 圓(45°) 跟 1/4 圓(90°) 角度不同喔！" },
              { text: "45 度", tag: null, feedback: "太棒了！1/4 圓(90°) − 1/8 圓(45°) ＝ 45°！" },
              { text: "90 度", tag: "只算出乙扇形圓心角", feedback: "90° 是乙扇形的圓心角，還要扣掉甲扇形的 45° 才是差！" },
              { text: "135 度", tag: "把相差誤算成相加", feedback: "90°＋45°＝135° 是合起來，題目問的是「相差」多少度喔！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("忽略半徑 16 和 8，只算 1/4 圓與 1/8 圓的差", [
              { title: "乙（1/4 圓）", expr: "90°" },
              { title: "甲（1/8 圓）", expr: "45°" },
              { title: "相差度數", expr: "90°−45° ＝ 45°", highlight: true }
            ], "1/4 − 1/8 ＝ 1/8 圓 ＝ 360°÷8 ＝ 45°！"),
            explanation: "一句話記住：劃掉半徑後，1/4 圓（90°）減 1/8 圓（45°）剛好相差 45°！"
          }
        ]
      },

      // ==================== 第 4 題 ====================
      {
        num: 4,
        source: "學力架構仿寫-Q4",
        typeBadge: "🟢 純概念免算",
        concept: "圓分割兩扇形與優弧扇形概念",
        guidingQuestion: "一整張圓形色紙的中心是一圈 360°，剪成兩個扇形後，大扇形佔了剩下的幾分之幾圓？",
        original: {
          stem: "如圖，將一張圓形色紙剪成扇形甲和扇形乙，其中扇形乙的圓心角是 60 度。\n小美說：「扇形甲和扇形乙的圓心角相差 240 度。」\n小強說：「扇形甲是 5/6 圓。」\n請問哪些人的說法正確？",
          svg: makeSplitCircleSVG(60, "扇形甲", "扇形乙", false, false),
          options: [
            { text: "只有小美正確", tag: "誤認優弧不是幾分之幾圓", feedback: "扇形甲是 300°，300°÷360°＝5/6 圓，小強也說對了喔！" },
            { text: "只有小強正確", tag: "計算兩扇形角度差失誤", feedback: "扇形甲 300° 減扇形乙 60° 剛好是 240°，小美也說對了！" },
            { text: "兩人都正確", tag: null, feedback: "完全正確！扇形甲＝360°−60°＝300°（5/6 圓），300°−60°＝240°，兩人全對！" },
            { text: "兩人都不正確", tag: "未用周角 360° 推算剩餘扇形", feedback: "完整圓是 360°，扣掉 60° 剩 300°（5/6 圓），再檢查一次兩人的說法喔！" }
          ],
          answer: 2,
          explanationSvg: makeSplitCircleSVG(60, "扇形甲", "扇形乙", false, true),
          explanation: "一句話記住：整圓 360° 扣掉 60°（1/6 圓）剩 300°（5/6 圓），兩者剛好相差 240°！"
        },
        similar: [
          {
            stem: "如圖，將一張圓形紙盤剪成扇形 A 和扇形 B，扇形 B 標有直角符號。\n甲說：「扇形 A 的圓心角是 270 度。」\n乙說：「扇形 A 的圓心角是扇形 B 的 4 倍。」\n請問哪些人的說法正確？",
            svg: makeSplitCircleSVG(90, "扇形 A", "扇形 B", true, false),
            options: [
              { text: "只有甲正確", tag: null, feedback: "精準無誤！扇形 B＝90°，扇形 A＝360°−90°＝270°，270°÷90°＝3 倍（不是 4 倍）！" },
              { text: "只有乙正確", tag: "把整個圓當成扇形 A 的倍數", feedback: "整個圓 360° 才是 90° 的 4 倍，扇形 A 只有 270°，是 3 倍喔！" },
              { text: "兩人都正確", tag: "倍數計算失誤（誤把 3/4 圓當 4 倍）", feedback: "扇形 A 是 3/4 圓、扇形 B 是 1/4 圓，3/4 是 1/4 的 3 倍，乙說 4 倍錯了！" },
              { text: "兩人都不正確", tag: "漏看直角符號＝90°", feedback: "看到直角符號就是 90°，360°−90°＝270°，甲是正確的喔！" }
            ],
            answer: 0,
            explanationSvg: makeSplitCircleSVG(90, "扇形 A", "扇形 B", true, true),
            explanation: "一句話記住：直角符號＝90°（1/4 圓），剩下扇形 A＝270°（3/4 圓），是 B 的 3 倍！"
          },
          {
            stem: "如圖，將一張圓形卡紙剪成扇形 P 和扇形 Q，其中扇形 Q 的圓心角是 120 度。\n婷婷說：「扇形 P 是 2/3 圓。」\n宇軒說：「扇形 P 和扇形 Q 的圓心角相差 120 度。」\n請問哪些人的說法正確？",
            svg: makeSplitCircleSVG(120, "扇形 P", "扇形 Q", false, false),
            options: [
              { text: "只有婷婷正確", tag: "計算兩扇形角度差失誤", feedback: "扇形 P＝240°、扇形 Q＝120°，240°−120°＝120°，宇軒也正確喔！" },
              { text: "只有宇軒正確", tag: "圓心角與幾分之幾圓換算失誤", feedback: "240°÷360°＝2/3 圓，婷婷也說對了喔！" },
              { text: "兩人都正確", tag: null, feedback: "太棒了！Q＝1/3 圓(120°)、P＝2/3 圓(240°)，兩者相差剛好 120°，全對！" },
              { text: "兩人都不正確", tag: "未用周角 360° 推算剩餘扇形", feedback: "360°−120°＝240°＝2/3 圓，兩人的說法其實都正確喔！" }
            ],
            answer: 2,
            explanationSvg: makeSplitCircleSVG(120, "扇形 P", "扇形 Q", false, true),
            explanation: "一句話記住：120° 是 1/3 圓，剩下的扇形 P 就是 2/3 圓（240°），兩者相差 120°！"
          }
        ]
      },

      // ==================== 第 5 題 ====================
      {
        num: 5,
        source: "學力架構仿寫-Q5",
        typeBadge: "🟢 純概念免算",
        concept: "扇形本質定義（同圓兩半徑＋圓弧）",
        guidingQuestion: "檢驗扇形只要查兩件事：尖角頂點在不在「圓心 O」？彎彎的邊是不是該圓的圓弧？",
        original: {
          stem: "如圖，四個圓的圓心都標示為 O 點，請問甲、乙、丙、丁哪些塗色區塊是「扇形」？",
          svg: makeSectorIdQuizSVG([
            { name: "甲", kind: "sector", deg: 80 },
            { name: "乙", kind: "offcenter" },
            { name: "丙", kind: "sector", deg: 140 },
            { name: "丁", kind: "semicircle" }
          ], false),
          options: [
            { text: "只有甲、丙", tag: "誤以為半圓不算扇形", feedback: "丁是半圓（圓心角 180°），兩條半徑合成直徑且頂點在圓心 O，也是扇形喔！" },
            { text: "只有甲、乙、丙", tag: "未檢查頂點是否在圓心（誤認假扇形）", feedback: "仔細看乙！它的尖角不在圓心 O 點，兩條直邊不是半徑，所以不是扇形！" },
            { text: "只有甲、丙、丁", tag: null, feedback: "火眼金睛！甲、丙、丁頂點都在圓心 O（半圓丁也是 180° 扇形），只有乙不在圓心！" },
            { text: "甲、乙、丙、丁都是", tag: "看到兩直邊加一弧就誤當扇形", feedback: "乙的頂點偏離圓心 O，兩條直邊不是半徑，不是扇形喔！" }
          ],
          answer: 2,
          explanationSvg: makeSectorIdQuizSVG([
            { name: "甲", kind: "sector", deg: 80 },
            { name: "乙", kind: "offcenter" },
            { name: "丙", kind: "sector", deg: 140 },
            { name: "丁", kind: "semicircle" }
          ], true),
          explanation: "一句話記住：頂點在圓心 O 且由兩條半徑與圓弧圍成才是扇形，半圓也是 180° 的扇形！"
        },
        similar: [
          {
            stem: "如圖，四個圓的圓心皆為 O 點，請問 A、B、C、D 哪些塗色區塊是「扇形」？",
            svg: makeSectorIdQuizSVG([
              { name: "A", kind: "semicircle" },
              { name: "B", kind: "segment" },
              { name: "C", kind: "reflex", deg: 230 },
              { name: "D", kind: "sector", deg: 90 }
            ], false),
            options: [
              { text: "只有 C、D", tag: "誤以為半圓不算扇形", feedback: "A 是半圓，經過圓心 O 且圓心角 180°，它也是扇形喔！" },
              { text: "只有 A、C、D", tag: null, feedback: "滿分過關！半圓 A、優弧 C、直角扇形 D 頂點都在圓心 O；B 只是弓形，沒連到圓心！" },
              { text: "只有 A、D", tag: "誤以為超過半圓的優弧不是扇形", feedback: "C 雖然超過半圓（吃掉一塊的披薩），但頂點仍在圓心 O，是標準的優弧扇形！" },
              { text: "A、B、C、D 都是", tag: "把弓形誤當成扇形", feedback: "B 只有一條直弦切過，沒有經過圓心 O 的兩條半徑，它是弓形不是扇形！" }
            ],
            answer: 1,
            explanationSvg: makeSectorIdQuizSVG([
              { name: "A", kind: "semicircle" },
              { name: "B", kind: "segment" },
              { name: "C", kind: "reflex", deg: 230 },
              { name: "D", kind: "sector", deg: 90 }
            ], true),
            explanation: "一句話記住：半圓(A)和大於半圓的優弧(C)都是扇形，沒連圓心 O 的弓形(B)不是扇形！"
          },
          {
            stem: "如圖，各圓的圓心都標示為 O 點，請問甲、乙、丙、丁哪些塗色區塊是「扇形」？",
            svg: makeSectorIdQuizSVG([
              { name: "甲", kind: "onrim" },
              { name: "乙", kind: "sector", deg: 110 },
              { name: "丙", kind: "offcenter" },
              { name: "丁", kind: "semicircle" }
            ], false),
            options: [
              { text: "只有乙", tag: "誤以為半圓不算扇形", feedback: "別漏掉丁！半圓的兩條半徑連成一條直徑，頂點在圓心 O，也是扇形！" },
              { text: "只有甲、乙、丁", tag: "誤以為頂點在圓周上也是扇形", feedback: "甲的尖角落在最底下的圓周上，不是在圓心 O，所以甲不是扇形喔！" },
              { text: "只有乙、丙、丁", tag: "未檢查頂點是否在圓心（誤認假扇形）", feedback: "丙的頂點偏離紅點圓心 O，所以丙不是扇形喔！" },
              { text: "只有乙、丁", tag: null, feedback: "完全正確！只有乙和丁的頂點在圓心 O 且以半徑圍出，甲和丙都不在圓心！" }
            ],
            answer: 3,
            explanationSvg: makeSectorIdQuizSVG([
              { name: "甲", kind: "onrim" },
              { name: "乙", kind: "sector", deg: 110 },
              { name: "丙", kind: "offcenter" },
              { name: "丁", kind: "semicircle" }
            ], true),
            explanation: "一句話記住：檢查尖角有沒有精準踩在圓心 O 上，沒踩在 O 上的甲和丙直接淘汰！"
          }
        ]
      },

      // ==================== 第 6 題 ====================
      {
        num: 6,
        source: "學力架構仿寫-Q6",
        typeBadge: "🔵 概念＋簡算",
        concept: "扇形兩半徑等長⇔隱藏等腰三角形",
        guidingQuestion: "扇形的兩條直邊都是同一個圓的「半徑」，連上虛線後，這個三角形有什麼特別的身分？",
        original: {
          stem: "如圖是一個 1/5 圓的扇形，將兩條半徑的端點連成虛線，請問 ∠A 是多少度？",
          svg: makeSectorChordSVG(72, "1/5", "∠A", false),
          options: [
            { text: "36 度", tag: "誤把圓心角直接除以 2", feedback: "72°÷2＝36° 不是底角喔！要先用 180° 減掉頂角 72°，再平分給兩個底角！" },
            { text: "54 度", tag: null, feedback: "太厲害了！圓心角＝360°÷5＝72°，兩半徑等長成等腰三角形，∠A＝(180°−72°)÷2＝54°！" },
            { text: "72 度", tag: "只算出圓心角誤當成所求底角", feedback: "72° 是頂角（圓心角 O），題目問的是底邊的 ∠A 喔！" },
            { text: "108 度", tag: "算出兩底角之和忘了除以 2", feedback: "180°−72°＝108° 是兩個底角合起來，記得要除以 2 才是一個 ∠A！" }
          ],
          answer: 1,
          explanationSvg: makeSectorChordSVG(72, "1/5", "∠A", true),
          explanation: "一句話記住：扇形兩半徑等長必成等腰三角形，先算圓心角 72°，再用 (180°−72°)÷2＝54°！"
        },
        similar: [
          {
            stem: "如圖是一個 1/12 圓的扇形，連起兩條半徑的端點形成虛線，請問 ∠B 是多少度？",
            svg: makeSectorChordSVG(30, "1/12", "∠B", false),
            options: [
              { text: "30 度", tag: "只算出圓心角誤當成所求底角", feedback: "30° 是 1/12 圓的圓心角 O，題目問的是等腰三角形的底角 ∠B 喔！" },
              { text: "60 度", tag: "等腰底角計算失誤", feedback: "(180°−30°)÷2＝150°÷2＝75°，再檢查一下除法喔！" },
              { text: "75 度", tag: null, feedback: "完美解題！圓心角＝360°÷12＝30°，∠B＝(180°−30°)÷2＝75°！" },
              { text: "150 度", tag: "算出兩底角之和忘了除以 2", feedback: "150° 是兩個相等底角合起來的度數，要再除以 2 才是 ∠B！" }
            ],
            answer: 2,
            explanationSvg: makeSectorChordSVG(30, "1/12", "∠B", true),
            explanation: "一句話記住：1/12 圓的頂角是 30°，等腰底角 ∠B＝(180°−30°)÷2＝75°！"
          },
          {
            stem: "如圖是一個 1/9 圓的扇形，將兩條半徑端點相連成虛線，請問 ∠C 是多少度？",
            svg: makeSectorChordSVG(40, "1/9", "∠C", false),
            options: [
              { text: "40 度", tag: "只算出圓心角誤當成所求底角", feedback: "40° 是圓心角（360°÷9），題目要找的是旁邊的底角 ∠C 喔！" },
              { text: "50 度", tag: "誤用 90° 減圓心角", feedback: "三角形內角和是 180° 不是 90°，應該是 (180°−40°)÷2＝70°！" },
              { text: "70 度", tag: null, feedback: "答對了！圓心角 40°，剩餘 140° 平分給兩個相等底角 → ∠C＝70°！" },
              { text: "140 度", tag: "算出兩底角之和忘了除以 2", feedback: "180°−40°＝140° 是兩個底角的總和，記得再除以 2 喔！" }
            ],
            answer: 2,
            explanationSvg: makeSectorChordSVG(40, "1/9", "∠C", true),
            explanation: "一句話記住：1/9 圓的圓心角是 40°，兩半徑等長，所以底角 ∠C＝(180°−40°)÷2＝70°！"
          }
        ]
      },

      // ==================== 第 7 題 ====================
      {
        num: 7,
        source: "學力架構仿寫-Q7",
        typeBadge: "🔵 概念＋簡算",
        concept: "三角板標準角組合求夾角",
        guidingQuestion: "把兩把三角板的標準角度（45°-45°-90° 和 30°-60°-90°）標在頂點旁，就能立刻看出 ∠1！",
        original: {
          stem: "如圖，甲三角板三個角是 45°、45°、90°，乙三角板三個角是 30°、60°、90°。將它們靠在同一條直線上排成下圖，請問兩塊三角板中間夾出的 ∠1 是多少度？",
          svg: makeSetSquaresSVG("straight_75", false),
          options: [
            { text: "65 度", tag: "平角減法退位失誤", feedback: "180°−60°＝120°，再減 45° 是 75°，差了 10° 喔！" },
            { text: "75 度", tag: null, feedback: "完全正確！底線平角 180° 扣掉左邊 60° 和右邊 45° → ∠1＝75°！" },
            { text: "85 度", tag: "誤認三角板角度或計算失誤", feedback: "左邊是 60°、右邊是 45°，180°−(60°＋45°)＝75° 喔！" },
            { text: "105 度", tag: "算出兩已知角之和忘了用 180° 去減", feedback: "60°＋45°＝105° 是左右兩角加起來，還要用平角 180° 減掉才是中間的 ∠1！" }
          ],
          answer: 1,
          explanationSvg: makeSetSquaresSVG("straight_75", true),
          explanation: "一句話記住：先標出靠著頂點的 60° 與 45°，再用底線平角 180°−60°−45°＝75°！"
        },
        similar: [
          {
            stem: "如圖，將 30°-60°-90°（藍）與 45°-45°-90°（橘）兩塊三角板的底邊對齊在同一直線上且共用頂點 O，請問兩條斜邊之間夾出的 ∠1 是多少度？",
            svg: makeSetSquaresSVG("overlap_15", false),
            options: [
              { text: "10 度", tag: "三角板角度記憶錯誤", feedback: "三角板銳角是 60° 與 45°，相減是 15° 不是 10° 喔！" },
              { text: "15 度", tag: null, feedback: "秒殺成功！藍色斜邊翹起 60°、橘色翹起 45°，兩邊夾角＝60°−45°＝15°！" },
              { text: "25 度", tag: "減法計算失誤", feedback: "60°−45°＝15°，再檢查看看退位喔！" },
              { text: "30 度", tag: "誤把 45° 當成 30° 相減", feedback: "橘色是等腰直角三角板（45°），不是 30° 喔！60°−45°＝15°！" }
            ],
            answer: 1,
            explanationSvg: makeSetSquaresSVG("overlap_15", true),
            explanation: "一句話記住：兩塊三角板對齊同底邊時，兩條斜邊的夾角就是 60°−45°＝15°！"
          },
          {
            stem: "如圖，將乙三角板（30°-60°-90°）的 30° 角與甲三角板（45°-45°-90°）的 45° 角靠在同一條水平直線上，請問中間夾出的 ∠1 是多少度？",
            svg: makeSetSquaresSVG("straight_105", false),
            options: [
              { text: "75 度", tag: "算出兩已知角之和忘了用 180° 去減", feedback: "30°＋45°＝75° 是左右兩個尖角的和，記得用平角 180° 去減喔！" },
              { text: "95 度", tag: "平角減法退位失誤", feedback: "180°−75°＝105°，再檢查一下借位計算喔！" },
              { text: "105 度", tag: null, feedback: "太棒了！平角 180° − 30° − 45° ＝ 105°！" },
              { text: "115 度", tag: "減法計算失誤", feedback: "180°−30°＝150°，150°−45°＝105°，不是 115° 喔！" }
            ],
            answer: 2,
            explanationSvg: makeSetSquaresSVG("straight_105", true),
            explanation: "一句話記住：靠在平角上的兩角分別是 30° 和 45°，所以中間 ∠1＝180°−30°−45°＝105°！"
          }
        ]
      },

      // ==================== 第 8 題 ====================
      {
        num: 8,
        source: "學力架構仿寫-Q8",
        typeBadge: "🔵 概念＋簡算",
        concept: "平行四邊形鄰角互補與等腰三角形底角",
        guidingQuestion: "平行四邊形 AB 和 DE 平行，所以 ∠DEC 跟 ∠B 一模一樣大！先推 ∠B，再求等腰頂角 ∠1！",
        original: {
          stem: "如圖，由平行四邊形 ABED 和等腰三角形 DEC（線段 DE ＝ 線段 DC）排成，其中 B、E、C 在同一直線上。已知 ∠A ＝ 115 度，請問 ∠1 是多少度？",
          svg: makeParaIsoSVG(115, false),
          options: [
            { text: "50 度", tag: null, feedback: "滿分過關！∠B＝∠DEC＝∠DCE＝180°−115°＝65°，所以頂角 ∠1＝180°−65°−65°＝50°！" },
            { text: "65 度", tag: "把等腰底角誤當成頂角 ∠1", feedback: "65° 是底角 ∠DEC 和 ∠DCE 喔！題目問的是最上面的頂角 ∠1！" },
            { text: "70 度", tag: "角度計算失誤", feedback: "∠B＝180°−115°＝65°，兩底角合 130°，所以 ∠1＝180°−130°＝50°！" },
            { text: "115 度", tag: "誤把 ∠A 直接當成 ∠1", feedback: "115° 是平行四邊形的鈍角 ∠A，∠1 在等腰三角形裡是 50° 銳角喔！" }
          ],
          answer: 0,
          explanationSvg: makeParaIsoSVG(115, true),
          explanation: "一句話記住：先求 ∠B＝180°−115°＝65°，複製給等腰兩底角，頂角 ∠1＝180°−130°＝50°！"
        },
        similar: [
          {
            stem: "如圖，平行四邊形 ABED 與等腰三角形 DEC（線段 DE ＝ 線段 DC）緊靠在同一條直線上。已知 ∠A ＝ 105 度，請問 ∠1 是多少度？",
            svg: makeParaIsoSVG(105, false),
            options: [
              { text: "30 度", tag: null, feedback: "太厲害了！∠B＝∠DEC＝∠DCE＝75°，頂角 ∠1＝180°−75°−75°＝30°！" },
              { text: "45 度", tag: "減法計算失誤", feedback: "180°−105°＝75°，兩個 75° 是 150°，180°−150°＝30° 喔！" },
              { text: "75 度", tag: "把等腰底角誤當成頂角 ∠1", feedback: "75° 是等腰三角形的兩個底角，不是頂角 ∠1 喔！" },
              { text: "105 度", tag: "誤把 ∠A 直接當成 ∠1", feedback: "∠A＝105° 是鈍角，眼睛一看 ∠1 是尖尖的銳角，直接淘汰 105°！" }
            ],
            answer: 0,
            explanationSvg: makeParaIsoSVG(105, true),
            explanation: "一句話記住：∠B＝180°−105°＝75° 傳給兩底角，再用 180°−150°＝30° 求出 ∠1！"
          },
          {
            stem: "如圖，由平行四邊形 ABED 和等腰三角形 DEC（線段 DE ＝ 線段 DC）組成，B、E、C 共線。已知 ∠A ＝ 125 度，請問 ∠1 是多少度？",
            svg: makeParaIsoSVG(125, false),
            options: [
              { text: "55 度", tag: "把等腰底角誤當成頂角 ∠1", feedback: "55° 是底角 ∠DEC 與 ∠DCE，還要用 180° 扣掉兩個 55° 才是 ∠1！" },
              { text: "65 度", tag: "減法計算失誤", feedback: "180°−125°＝55°，兩底角合 110°，180°−110°＝70° 喔！" },
              { text: "70 度", tag: null, feedback: "答對了！∠B＝55° → 兩底角皆 55° → 頂角 ∠1＝180°−110°＝70°！" },
              { text: "125 度", tag: "誤把 ∠A 直接當成 ∠1", feedback: "∠1 在等腰三角形內且小於 90°，不可能是 125° 喔！" }
            ],
            answer: 2,
            explanationSvg: makeParaIsoSVG(125, true),
            explanation: "一句話記住：平行四邊形鄰角 ∠B＝55° 傳給等腰兩底角，頂角 ∠1＝180°−110°＝70°！"
          }
        ]
      },

      // ==================== 第 9 題 ====================
      {
        num: 9,
        source: "學力架構仿寫-Q9",
        typeBadge: "🟢 純概念免算",
        concept: "平角互補（180° 扣特殊三角形銳角）",
        guidingQuestion: "只看所求角腳下的那條水平直線，它隔壁緊貼著特殊三角形的幾度角？",
        original: {
          stem: "如圖，由 4 個全等的正三角形排在同一條水平直線上。請問圖中標示的 ∠A 是多少度？",
          svg: makeRowTrianglesAngleSVG("equilateral", "∠A", false),
          options: [
            { text: "60 度", tag: "把正三角形內角直接當成外側補角", feedback: "60° 是正三角形裡面的角，∠A 是外面張得大大的鈍角喔！" },
            { text: "110 度", tag: "平角減法失誤", feedback: "平角 180° 減掉正三角形的 60°，剛好是 120° 不是 110° 喔！" },
            { text: "120 度", tag: null, feedback: "心算秒殺！正三角形內角 60°，跟 ∠A 並排成平角 180° → ∠A＝180°−60°＝120°！" },
            { text: "135 度", tag: "把正三角形內角誤當成 45°", feedback: "正三角形三個角都是 60°（不是 45°），180°−60°＝120°！" }
          ],
          answer: 2,
          explanationSvg: makeRowTrianglesAngleSVG("equilateral", "∠A", true),
          explanation: "一句話記住：抓緊底部水平直線（180°），扣掉隔壁正三角形的 60° 得 ∠A＝120°！"
        },
        similar: [
          {
            stem: "如圖，由 3 個全等的等腰直角三角形排在同一條水平直線上。請問圖中標示的 ∠B 是多少度？",
            svg: makeRowTrianglesAngleSVG("iso_right", "∠B", false),
            options: [
              { text: "120 度", tag: "把等腰直角銳角誤當成 60°", feedback: "等腰直角三角形的銳角是 45°（不是 60°），180°−45°＝135°！" },
              { text: "135 度", tag: null, feedback: "完全正確！等腰直角三角形銳角 45°，平角 180°−45°＝135°！" },
              { text: "145 度", tag: "減法退位失誤", feedback: "180°−45°＝135°，再驗算一下 135＋45＝180 喔！" },
              { text: "150 度", tag: "把等腰直角銳角誤當成 30°", feedback: "等腰直角三角形兩銳角都是 45°，不是 30° 喔！" }
            ],
            answer: 1,
            explanationSvg: makeRowTrianglesAngleSVG("iso_right", "∠B", true),
            explanation: "一句話記住：等腰直角三角形的尖角是 45°，和 ∠B 合成平角 180°，所以 ∠B＝135°！"
          },
          {
            stem: "如圖，由 3 個全等的 30°-60°-90° 直角三角形排在同一直線上，∠C 緊鄰最左側的 30° 尖角。請問 ∠C 是多少度？",
            svg: makeRowTrianglesAngleSVG("tri306090", "∠C", false),
            options: [
              { text: "120 度", tag: "誤用 60° 去減而非 30°", feedback: "緊貼 ∠C 的是最尖的 30° 角（不是 60°），180°−30°＝150°！" },
              { text: "135 度", tag: "誤把銳角當成 45°", feedback: "題目說是 30°-60°-90° 三角形且緊鄰 30° 角，180°−30°＝150°！" },
              { text: "140 度", tag: "平角減法計算失誤", feedback: "180°−30°＝150°，不是 140° 喔！" },
              { text: "150 度", tag: null, feedback: "答對了！平角 180° − 30° ＝ 150°！" }
            ],
            answer: 3,
            explanationSvg: makeRowTrianglesAngleSVG("tri306090", "∠C", true),
            explanation: "一句話記住：緊鄰 30° 尖角排成水平直線，平角 180°−30°＝150°！"
          }
        ]
      },

      // ==================== 第 10 題 ====================
      {
        num: 10,
        source: "學力架構仿寫-Q10",
        typeBadge: "🟢 純概念免算",
        concept: "扇形圓心角不變性與連弦等腰綜合檢核",
        guidingQuestion: "拿放大鏡把一個扇形放大 2 倍，它的半徑會變 2 倍，但中間的「圓心角」會跟著加倍嗎？",
        original: {
          stem: "有一個半徑 8 公分的 1/6 圓扇形，將它的兩條半徑端點連成一條直線，會圍出一個三角形。下列敘述何者「錯誤」？",
          options: [
            { text: "這個扇形的圓心角是 60 度", tag: "360° 等分概念混淆", feedback: "360°÷6＝60°，這個敘述是正確的喔！" },
            { text: "若把半徑改成 16 公分，1/6 圓的圓心角會變成 120 度", tag: null, feedback: "抓到關鍵錯誤！不管半徑怎麼放大縮小，1/6 圓的圓心角永遠都是 60°！" },
            { text: "圍出的三角形是一個正三角形", tag: "未看出頂角 60° 的等腰三角形必為正三角形", feedback: "兩半徑等長且夾 60°，兩底角都是 (180°−60°)÷2＝60°，三個角都 60° 確實是正三角形！" },
            { text: "圍出的三角形另外兩個角都是 60 度", tag: "等腰三角形底角計算不清", feedback: "(180°−60°)÷2＝60°，這個敘述是正確的喔！" }
          ],
          answer: 1,
          explanationSvg: S.sectorCircle("1/6 圓永遠是 60°，跟半徑 8 或 16 無關！", 60, "360° ÷ 6 ＝ 60°（連弦成正三角形）", "#2563eb", "放大半徑不會讓圓心角加倍，1/6 圓永遠是 60°！"),
          explanation: "一句話記住：放大半徑絕不會讓圓心角變大，1/6 圓的圓心角永遠是 60°！"
        },
        similar: [
          {
            stem: "有一個半徑 10 公分的 1/4 圓扇形，將兩條半徑端點連成一條直線圍出三角形。下列敘述何者「錯誤」？",
            options: [
              { text: "這個扇形的圓心角是 90 度", tag: "1/4 圓圓心角概念混淆", feedback: "360°÷4＝90°，這個敘述是對的喔！" },
              { text: "圍出的三角形是一個等腰直角三角形", tag: "未看出兩半徑等長成等腰直角", feedback: "兩條半徑都是 10 公分且夾角 90°，確實是等腰直角三角形！" },
              { text: "若把半徑縮小為 5 公分，1/4 圓的圓心角會變成 45 度", tag: null, feedback: "完全正確！半徑縮小一半，1/4 圓的圓心角依然是 90° 直角，絕不會變 45°！" },
              { text: "圍出的三角形另外兩個角都是 45 度", tag: "等腰直角底角計算不清", feedback: "(180°−90°)÷2＝45°，這個敘述是正確的喔！" }
            ],
            answer: 2,
            explanationSvg: S.sectorCircle("1/4 圓永遠是 90°，縮小半徑角度不變！", 90, "360° ÷ 4 ＝ 90°（連弦成等腰直角）", "#059669", "不管半徑是 10 公分還是 5 公分，1/4 圓永遠是 90°！"),
            explanation: "一句話記住：半徑縮小不影響圓心角，1/4 圓的圓心角永遠是 90°！"
          },
          {
            stem: "有一個半徑 9 公分的 1/3 圓扇形，將兩條半徑端點連成直線圍出三角形。下列敘述何者「錯誤」？",
            options: [
              { text: "若把半徑改成 18 公分，1/3 圓的圓心角會變成 240 度", tag: null, feedback: "秒抓破綻！不管半徑改幾公分，1/3 圓的圓心角永遠都是 120°！" },
              { text: "這個扇形的圓心角是 120 度", tag: "1/3 圓圓心角概念混淆", feedback: "360°÷3＝120°，這是正確的敘述喔！" },
              { text: "圍出的三角形是一個鈍角等腰三角形", tag: "未看出頂角 120° 且兩半徑等長", feedback: "頂角 120°＞90° 且兩條半徑都是 9 公分，確實是鈍角等腰三角形！" },
              { text: "圍出的三角形另外兩個底角都是 30 度", tag: "等腰底角計算不清", feedback: "(180°−120°)÷2＝30°，這是正確的敘述喔！" }
            ],
            answer: 0,
            explanationSvg: S.sectorCircle("1/3 圓永遠是 120°，半徑加倍角度不變！", 120, "360° ÷ 3 ＝ 120°（兩底角各 30°）", "#d97706", "半徑從 9 變 18 只是放大圖形，1/3 圓的圓心角永遠是 120°！"),
            explanation: "一句話記住：半徑變 2 倍不會讓圓心角變 2 倍，1/3 圓的圓心角永遠是 120°！"
          }
        ]
      }
    ]
  };
})();
