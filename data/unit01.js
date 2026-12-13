// =========================================================================
// 第 01 回：第 1 單元 多位小數與加減（學力架構・全新改數原創題庫＋圖表破題版）
// 10 題同架構改數主體題 ＋ 20 題變式類似題 ＝ 30 題（每題附專屬 SVG 圖解與選項迷思標籤）
// =========================================================================
(function () {
  // -------------------- 題目附圖 SVG 產生器 --------------------
  function makeRibbonSVG(startLabel, midLeft, midRight, endLabel, ribbonRatio, color, itemLabel) {
    var ticks = "";
    var startX = 55;
    var step = 46;
    for (var i = 0; i <= 11; i++) {
      var x = startX + i * step;
      var big = (i === 0 || i === 10);
      ticks += '<line x1="' + x + '" y1="' + (big ? 48 : 53) + '" x2="' + x + '" y2="' + (big ? 72 : 67) + '" stroke="#1e293b" stroke-width="' + (big ? 2.5 : 1.8) + '"/>';
    }
    var tipX = startX + ribbonRatio * step;
    var leftIdx = Math.floor(ribbonRatio);
    var leftX = startX + leftIdx * step;
    var rightX = startX + (leftIdx + 1) * step;

    return (
      '<svg viewBox="0 0 720 128" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:650px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="720" height="128" rx="10" fill="#ffffff"/>' +
      '<text x="' + startX + '" y="36" text-anchor="middle" font-size="18" font-weight="600" fill="#0f172a">' + startLabel + '</text>' +
      '<text x="' + leftX + '" y="36" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">' + midLeft + '</text>' +
      '<text x="' + rightX + '" y="36" text-anchor="middle" font-size="18" font-weight="700" fill="#1d4ed8">' + midRight + '</text>' +
      '<text x="' + (startX + 10 * step) + '" y="36" text-anchor="middle" font-size="18" font-weight="600" fill="#0f172a">' + endLabel + '</text>' +
      '<line x1="25" y1="60" x2="580" y2="60" stroke="#1e293b" stroke-width="2.5"/>' +
      '<polygon points="580,53 595,60 580,67" fill="#1e293b"/>' +
      ticks +
      '<text x="602" y="66" font-size="16" fill="#334155">(單位：公尺)</text>' +
      '<polygon points="20,82 ' + (tipX - 10) + ',82 ' + tipX + ',94 ' + (tipX - 10) + ',106 20,106" fill="' + color + '" stroke="#0f172a" stroke-width="1.8"/>' +
      '<text x="34" y="99" font-size="13" font-weight="700" fill="#ffffff">' + itemLabel + '</text>' +
      '</svg>'
    );
  }

  function makePointsSVG(minVal, labels, points) {
    var startX = 50;
    var step = 28;
    var ticks = "";
    for (var i = 0; i <= 20; i++) {
      var x = startX + i * step;
      var big = (i % 5 === 0);
      ticks += '<line x1="' + x + '" y1="' + (big ? 68 : 74) + '" x2="' + x + '" y2="' + (big ? 96 : 90) + '" stroke="#1e293b" stroke-width="' + (big ? 2.5 : 1.7) + '"/>';
    }
    var lblSvg = "";
    for (var j = 0; j < labels.length; j++) {
      lblSvg += '<text x="' + (startX + j * 5 * step) + '" y="118" text-anchor="middle" font-size="18" font-weight="600" fill="#0f172a">' + labels[j] + '</text>';
    }
    var ptSvg = "";
    for (var k = 0; k < points.length; k++) {
      var p = points[k];
      var px = startX + Math.round((p.val - minVal) * 100) * step;
      ptSvg +=
        '<text x="' + px + '" y="26" text-anchor="middle" font-size="19" font-weight="800" fill="#0f172a">' + p.name + '</text>' +
        '<line x1="' + px + '" y1="34" x2="' + px + '" y2="66" stroke="#0f172a" stroke-width="1.8"/>' +
        '<polygon points="' + (px - 5) + ',62 ' + (px + 5) + ',62 ' + px + ',72" fill="#0f172a"/>' +
        '<circle cx="' + px + '" cy="82" r="5.5" fill="#dc2626"/>';
    }
    return (
      '<svg viewBox="0 0 660 135" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:620px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="660" height="135" rx="10" fill="#ffffff"/>' +
      '<line x1="25" y1="82" x2="628" y2="82" stroke="#1e293b" stroke-width="2.5"/>' +
      '<polygon points="628,75 643,82 628,89" fill="#1e293b"/>' +
      ticks + lblSvg + ptSvg +
      '</svg>'
    );
  }

  // -------------------- 圖表式解析 SVG 產生器（讓小五生一眼看懂！） --------------------

  function expTranslateBars(rows, diffLabel) {
    var colors = ["#3b82f6", "#10b981", "#f59e0b"];
    var body = "";
    rows.forEach(function (r, i) {
      var y = 36 + i * 52;
      body +=
        '<text x="20" y="' + (y + 20) + '" font-size="15" font-weight="800" fill="#1e293b">' + r.name + '</text>' +
        '<rect x="115" y="' + y + '" width="290" height="30" rx="8" fill="' + colors[i] + '" opacity="0.16" stroke="' + colors[i] + '" stroke-width="2.2"/>' +
        '<circle cx="115" cy="' + (y + 15) + '" r="6" fill="' + colors[i] + '"/>' +
        '<circle cx="405" cy="' + (y + 15) + '" r="6" fill="' + colors[i] + '"/>' +
        '<text x="128" y="' + (y + 20) + '" font-size="14" font-weight="700" fill="#0f172a">' + r.from + '</text>' +
        '<text x="260" y="' + (y + 20) + '" text-anchor="middle" font-size="15" font-weight="800" fill="' + colors[i] + '">距離 ＝ ' + diffLabel + '</text>' +
        '<text x="392" y="' + (y + 20) + '" text-anchor="end" font-size="14" font-weight="700" fill="#0f172a">' + r.to + '</text>' +
        '<text x="425" y="' + (y + 20) + '" font-size="14" font-weight="700" fill="#059669">✓ 一樣長</text>';
    });
    return (
      '<svg viewBox="0 0 530 198" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="530" height="198" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="265" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">📏 把三段搬到一起對齊看：起點數字大小不影響長度！</text>' +
      '<line x1="115" y1="30" x2="115" y2="180" stroke="#94a3b8" stroke-dasharray="4 4"/>' +
      '<line x1="405" y1="30" x2="405" y2="180" stroke="#94a3b8" stroke-dasharray="4 4"/>' +
      body +
      '</svg>'
    );
  }

  function expDecimalDistanceChart(targetPad, items) {
    var maxUnits = Math.max.apply(null, items.map(function (it) { return it.units; }));
    var rows = "";
    items.forEach(function (it, idx) {
      var y = 44 + idx * 38;
      var barW = Math.max(12, Math.round((it.units / maxUnits) * 210));
      var col = it.isBest ? "#059669" : "#94a3b8";
      var bg = it.isBest ? "#ecfdf5" : "#ffffff";
      rows +=
        '<rect x="14" y="' + (y - 6) + '" width="522" height="32" rx="7" fill="' + bg + '" stroke="' + (it.isBest ? "#34d399" : "#e2e8f0") + '"/>' +
        '<text x="28" y="' + (y + 15) + '" font-size="16" font-weight="800" font-family="monospace" fill="' + (it.isBest ? "#065f46" : "#1e293b") + '">' + it.numPad + '</text>' +
        '<text x="128" y="' + (y + 15) + '" font-size="13" font-weight="700" fill="#475569">差 ' + it.diffText + '</text>' +
        '<rect x="225" y="' + (y + 2) + '" width="' + barW + '" height="16" rx="5" fill="' + col + '"/>' +
        '<text x="' + (233 + barW) + '" y="' + (y + 15) + '" font-size="13" font-weight="800" fill="' + (it.isBest ? "#059669" : "#64748b") + '">' +
        (it.isBest ? "⭐ 最近！" : it.units + " 格") + '</text>';
    });
    return (
      '<svg viewBox="0 0 550 202" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="550" height="202" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="275" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">📊 全部補 0 對齊到千分位，比較離 ' + targetPad + ' 差幾格（1格＝0.001）</text>' +
      rows +
      '</svg>'
    );
  }

  function expPlaceJumpBoard(digits, fromIdx, toIdx, resultText) {
    var names = ["百位", "十位", "個位", "十分位", "百分位", "千分位"];
    var cellW = 78;
    var startX = 28;
    var cells = "";
    for (var i = 0; i < 6; i++) {
      var x = startX + i * cellW + (i >= 3 ? 16 : 0);
      var isFrom = i === fromIdx;
      var isTo = i === toIdx;
      var isMid = i > fromIdx && i < toIdx;
      var fill = isFrom ? "#dbeafe" : (isTo ? "#dcfce7" : (isMid ? "#fef3c7" : "#ffffff"));
      var stroke = isFrom ? "#2563eb" : (isTo ? "#059669" : (isMid ? "#f59e0b" : "#cbd5e1"));
      cells +=
        '<rect x="' + x + '" y="76" width="' + (cellW - 6) + '" height="64" rx="8" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + ((isFrom || isTo || isMid) ? 2.5 : 1.5) + '"/>' +
        '<text x="' + (x + (cellW - 6) / 2) + '" y="98" text-anchor="middle" font-size="13" font-weight="800" fill="#334155">' + names[i] + '</text>' +
        '<text x="' + (x + (cellW - 6) / 2) + '" y="128" text-anchor="middle" font-size="22" font-weight="900" fill="#0f172a">' + digits[i] + '</text>';
      if (isMid && i === 2) {
        cells += '<text x="' + (x + (cellW - 6) / 2) + '" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">⚠️別漏掉個位!</text>';
      }
    }
    var dotX = startX + 3 * cellW + 4;
    cells += '<circle cx="' + dotX + '" cy="126" r="4.5" fill="#0f172a"/>';

    var jumps = "";
    var hopCount = toIdx - fromIdx;
    for (var h = fromIdx; h < toIdx; h++) {
      var x1 = startX + h * cellW + (h >= 3 ? 16 : 0) + (cellW - 6) / 2;
      var x2 = startX + (h + 1) * cellW + ((h + 1) >= 3 ? 16 : 0) + (cellW - 6) / 2;
      var mx = (x1 + x2) / 2;
      jumps +=
        '<path d="M ' + x1 + ' 72 Q ' + mx + ' 34 ' + x2 + ' 72" fill="none" stroke="#e11d48" stroke-width="2.6"/>' +
        '<polygon points="' + (x2 - 5) + ',65 ' + (x2 + 4) + ',65 ' + x2 + ',74" fill="#e11d48"/>' +
        '<text x="' + mx + '" y="46" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">×0.1</text>';
    }

    return (
      '<svg viewBox="0 0 540 194" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="540" height="194" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="270" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">🦘 定位板跳格法：每往右 1 格就是 0.1 倍</text>' +
      cells + jumps +
      '<text x="270" y="182" text-anchor="middle" font-size="15" font-weight="900" fill="#059669">往右共跳 ' + hopCount + ' 格 → ' + resultText + '</text>' +
      '</svg>'
    );
  }

  function expCardSlots(cards, modeText, highlightIdx) {
    var labels = ["十位", "個位", "十分位", "百分位"];
    var xs = [60, 165, 295, 400];
    var body = "";
    for (var i = 0; i < 4; i++) {
      var isTarget = i === highlightIdx;
      var fill = isTarget ? "#dcfce7" : (i >= 2 ? "#eff6ff" : "#ffffff");
      var stroke = isTarget ? "#059669" : (i >= 2 ? "#3b82f6" : "#94a3b8");
      body +=
        '<rect x="' + xs[i] + '" y="56" width="84" height="72" rx="12" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + (isTarget ? 3.2 : 2) + '"/>' +
        '<text x="' + (xs[i] + 42) + '" y="46" text-anchor="middle" font-size="14" font-weight="800" fill="' + (isTarget ? "#059669" : "#475569") + '">' + labels[i] + (isTarget ? " ⭐" : "") + '</text>' +
        '<text x="' + (xs[i] + 42) + '" y="106" text-anchor="middle" font-size="34" font-weight="900" fill="#0f172a">' + cards[i] + '</text>';
    }
    body += '<circle cx="272" cy="118" r="6" fill="#0f172a"/>';
    body +=
      '<path d="M 295 136 L 295 148 L 484 148 L 484 136" fill="none" stroke="#2563eb" stroke-width="2.2"/>' +
      '<text x="390" y="168" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">「二位小數」＝小數點後固定 2 格</text>' +
      '<text x="155" y="168" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">← ' + modeText + ' →</text>';
    return (
      '<svg viewBox="0 0 540 184" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="540" height="184" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="270" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">🃏 卡片定位圖：先畫出 □□ . □□ 再依序放入數字卡</text>' +
      body +
      '</svg>'
    );
  }

  function expZeroCancel(totalShifts, numZeros, digit, remainShifts, finalDecimal) {
    var boxes = "";
    var startX = 28;
    var w = 44;
    for (var i = 1; i <= totalShifts; i++) {
      var x = startX + (i - 1) * (w + 6);
      var canceled = i <= numZeros;
      boxes +=
        '<rect x="' + x + '" y="50" width="' + w + '" height="36" rx="7" fill="' + (canceled ? "#fee2e2" : "#dbeafe") + '" stroke="' + (canceled ? "#f87171" : "#2563eb") + '" stroke-width="1.8"/>' +
        '<text x="' + (x + w / 2) + '" y="73" text-anchor="middle" font-size="13" font-weight="800" fill="' + (canceled ? "#b91c1c" : "#1d4ed8") + '">退' + i + '</text>';
      if (canceled) {
        boxes += '<line x1="' + (x + 4) + '" y1="54" x2="' + (x + w - 4) + '" y2="82" stroke="#dc2626" stroke-width="2.5"/>';
      }
    }
    var decCells = "";
    var decStartX = 115;
    decCells += '<text x="' + (decStartX - 18) + '" y="148" text-anchor="end" font-size="22" font-weight="900" fill="#0f172a">0 .</text>';
    for (var d = 1; d <= remainShifts; d++) {
      var dx = decStartX + (d - 1) * 54;
      var isDigit = d === remainShifts;
      decCells +=
        '<rect x="' + dx + '" y="120" width="46" height="40" rx="8" fill="' + (isDigit ? "#dcfce7" : "#ffffff") + '" stroke="' + (isDigit ? "#059669" : "#94a3b8") + '" stroke-width="' + (isDigit ? 2.6 : 1.5) + '"/>' +
        '<text x="' + (dx + 23) + '" y="148" text-anchor="middle" font-size="21" font-weight="900" fill="' + (isDigit ? "#065f46" : "#475569") + '">' + (isDigit ? digit : "0") + '</text>' +
        '<text x="' + (dx + 23) + '" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="' + (isDigit ? "#059669" : "#64748b") + '">第' + d + '位</text>';
    }
    return (
      '<svg viewBox="0 0 540 194" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="540" height="194" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="270" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">✂️ 退位對消法：總共退 ' + totalShifts + ' 位 − 自己帶 ' + numZeros + ' 個 0 ＝ 還剩退 ' + remainShifts + ' 位！</text>' +
      '<text x="28" y="43" font-size="12" font-weight="700" fill="#b91c1c">紅色打叉＝跟原數的 ' + numZeros + ' 個 0 互相抵銷</text>' +
      boxes +
      '<text x="28" y="110" font-size="13" font-weight="800" fill="#059669">👉 數字 ' + digit + ' 落在小數點後第 ' + remainShifts + ' 位 ＝ ' + finalDecimal + '</text>' +
      decCells +
      '</svg>'
    );
  }

  function expRoundingReferee(intPart, d1, d2, d3, verdictText, resultNum) {
    return (
      '<svg viewBox="0 0 540 182" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="540" height="182" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="270" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">⚖️ 四捨五入到小數第一位：誰才是「唯一裁判」？</text>' +
      '<text x="150" y="96" text-anchor="end" font-size="36" font-weight="900" fill="#334155">' + intPart + ' .</text>' +
      '<rect x="164" y="58" width="54" height="54" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>' +
      '<text x="191" y="96" text-anchor="middle" font-size="32" font-weight="900" fill="#1d4ed8">' + d1 + '</text>' +
      '<text x="191" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">要保留這一位</text>' +
      '<rect x="234" y="50" width="64" height="68" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="3.2"/>' +
      '<text x="266" y="43" text-anchor="middle" font-size="13" font-weight="900" fill="#b45309">⚖️ 唯一裁判</text>' +
      '<text x="266" y="96" text-anchor="middle" font-size="36" font-weight="900" fill="#b45309">' + d2 + '</text>' +
      '<text x="266" y="134" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">百分位決定!</text>' +
      '<rect x="316" y="58" width="54" height="54" rx="10" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<text x="343" y="96" text-anchor="middle" font-size="30" font-weight="800" fill="#94a3b8">' + d3 + '</text>' +
      '<line x1="322" y1="64" x2="364" y2="106" stroke="#ef4444" stroke-width="3"/>' +
      '<text x="343" y="130" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">🚫 無權插手</text>' +
      '<rect x="392" y="56" width="132" height="58" rx="10" fill="#fee2e2" stroke="#e11d48" stroke-width="2"/>' +
      '<text x="458" y="80" text-anchor="middle" font-size="13" font-weight="800" fill="#9f1239">' + verdictText + '</text>' +
      '<text x="458" y="103" text-anchor="middle" font-size="18" font-weight="900" fill="#be123c">→ ' + resultNum + '</text>' +
      '<text x="270" y="166" text-anchor="middle" font-size="13" font-weight="700" fill="#475569">口訣：只看下一位，絕不「連續四捨五入」！</text>' +
      '</svg>'
    );
  }

  function expMidpointZoom(leftVal, midVal, rightVal, ratio, conclusion) {
    var x1 = 90, x2 = 450, xm = 270;
    var tipX = Math.round(x1 + ratio * (x2 - x1));
    var passed = ratio >= 0.5;
    return (
      '<svg viewBox="0 0 540 175" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="540" height="175" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="270" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">🔎 把區間放大看：有沒有跨過正中央紅線？</text>' +
      '<rect x="' + x1 + '" y="44" width="180" height="58" fill="#e0f2fe" opacity="0.65"/>' +
      '<rect x="' + xm + '" y="44" width="180" height="58" fill="#fef3c7" opacity="0.75"/>' +
      '<text x="180" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="#0369a1">左半區 → 捨去變 ' + leftVal + '</text>' +
      '<text x="360" y="61" text-anchor="middle" font-size="12" font-weight="800" fill="#b45309">右半區 → 進位變 ' + rightVal + '</text>' +
      '<line x1="' + xm + '" y1="40" x2="' + xm + '" y2="122" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5 4"/>' +
      '<text x="' + xm + '" y="138" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">正中央 ' + midVal + '</text>' +
      '<line x1="55" y1="86" x2="485" y2="86" stroke="#0f172a" stroke-width="2.5"/>' +
      '<line x1="' + x1 + '" y1="74" x2="' + x1 + '" y2="98" stroke="#0f172a" stroke-width="3"/>' +
      '<line x1="' + x2 + '" y1="74" x2="' + x2 + '" y2="98" stroke="#0f172a" stroke-width="3"/>' +
      '<text x="' + x1 + '" y="118" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">' + leftVal + '</text>' +
      '<text x="' + x2 + '" y="118" text-anchor="middle" font-size="15" font-weight="800" fill="#0f172a">' + rightVal + '</text>' +
      '<polygon points="55,75 ' + (tipX - 10) + ',75 ' + tipX + ',86 ' + (tipX - 10) + ',97 55,97" fill="' + (passed ? "#2563eb" : "#d97706") + '" opacity="0.88"/>' +
      '<circle cx="' + tipX + '" cy="86" r="5" fill="#dc2626"/>' +
      '<text x="270" y="163" text-anchor="middle" font-size="14" font-weight="900" fill="#059669">' + conclusion + '</text>' +
      '</svg>'
    );
  }

  function expBoundInterval(centerLabel, leftBound, rightBound, outlierLabel, outlierSide, outlierNote) {
    var outX = outlierSide === "right" ? 415 : 125;
    return (
      '<svg viewBox="0 0 540 176" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="540" height="176" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="270" y="24" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">🎯 四捨五入「左含右不含」管轄區間圖</text>' +
      '<rect x="145" y="64" width="250" height="32" rx="6" fill="#bbf7d0" stroke="#059669" stroke-width="2"/>' +
      '<text x="270" y="85" text-anchor="middle" font-size="14" font-weight="900" fill="#065f46">✅ 都是 ' + centerLabel + '</text>' +
      '<line x1="40" y1="96" x2="500" y2="96" stroke="#1e293b" stroke-width="2.5"/>' +
      '<polygon points="500,90 512,96 500,102" fill="#1e293b"/>' +
      '<circle cx="145" cy="96" r="7" fill="#059669"/>' +
      '<text x="145" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#059669">' + leftBound + '</text>' +
      '<text x="145" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#059669">● 包含（逢5進位）</text>' +
      '<circle cx="395" cy="96" r="7" fill="#ffffff" stroke="#e11d48" stroke-width="3"/>' +
      '<text x="395" y="122" text-anchor="middle" font-size="14" font-weight="800" fill="#be123c">' + rightBound + '</text>' +
      '<text x="395" y="138" text-anchor="middle" font-size="11" font-weight="800" fill="#be123c">○ 不含（已進下一格）</text>' +
      '<text x="' + outX + '" y="52" text-anchor="middle" font-size="13" font-weight="900" fill="#dc2626">❌ ' + outlierLabel + ' 出局！</text>' +
      '<text x="270" y="164" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">' + outlierNote + '</text>' +
      '</svg>'
    );
  }

  function expSyncShift(rows, targetDigit, gapText) {
    var body = "";
    rows.forEach(function (r, ri) {
      var y = 38 + ri * 46;
      body += '<text x="16" y="' + (y + 23) + '" font-size="13" font-weight="800" fill="#334155">' + r.label + '</text>';
      r.cells.forEach(function (c, ci) {
        var x = 135 + ci * 46;
        var isHi = r.hi.indexOf(ci) >= 0;
        body +=
          '<rect x="' + x + '" y="' + y + '" width="40" height="34" rx="7" fill="' + (isHi ? "#fef3c7" : "#ffffff") + '" stroke="' + (isHi ? "#d97706" : "#cbd5e1") + '" stroke-width="' + (isHi ? 2.5 : 1.3) + '"/>' +
          '<text x="' + (x + 20) + '" y="' + (y + 23) + '" text-anchor="middle" font-size="17" font-weight="' + (isHi ? 900 : 600) + '" fill="' + (isHi ? "#b45309" : "#475569") + '">' + c + '</text>';
      });
      var xA = 135 + r.hi[0] * 46 + 20;
      var xB = 135 + r.hi[1] * 46 + 20;
      body += '<line x1="' + xA + '" y1="' + (y + 39) + '" x2="' + xB + '" y2="' + (y + 39) + '" stroke="#059669" stroke-width="2.5"/>';
      body += '<text x="470" y="' + (y + 23) + '" font-size="13" font-weight="900" fill="#059669">' + gapText + '</text>';
    });
    return (
      '<svg viewBox="0 0 550 ' + (48 + rows.length * 46 + 28) + '" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="550" height="' + (48 + rows.length * 46 + 28) + '" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="275" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">🚌 全體一起搬家：兩個「' + targetDigit + '」中間永遠隔一樣多格！</text>' +
      body +
      '<text x="275" y="' + (48 + rows.length * 46 + 14) + '" text-anchor="middle" font-size="13" font-weight="800" fill="#059669">結論：相對距離完全不變 → 倍數永遠相等！</text>' +
      '</svg>'
    );
  }

  function expPointsBracket(minVal, boxLeft, boxRight, targetLabel, points) {
    var startX = 48;
    var step = 22;
    var bx1 = startX + Math.round((boxLeft - minVal) * 100) * step;
    var bx2 = startX + Math.round((boxRight - minVal) * 100) * step;

    var ticks = "";
    for (var i = 0; i <= 20; i++) {
      var tx = startX + i * step;
      var big = (i % 5 === 0);
      ticks += '<line x1="' + tx + '" y1="' + (big ? 80 : 85) + '" x2="' + tx + '" y2="' + (big ? 104 : 99) + '" stroke="#334155" stroke-width="' + (big ? 2.2 : 1.3) + '"/>';
    }
    var ptSvg = "";
    var inCount = 0;
    points.forEach(function (p) {
      var px = startX + Math.round((p.val - minVal) * 100) * step;
      var inside = p.val >= boxLeft - 1e-9 && p.val < boxRight - 1e-9;
      if (inside) inCount++;
      var col = inside ? "#059669" : "#e11d48";
      ptSvg +=
        '<text x="' + px + '" y="48" text-anchor="middle" font-size="14" font-weight="900" fill="' + col + '">' + p.name + (inside ? "✓" : "✗") + '</text>' +
        '<text x="' + px + '" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">' + p.val.toFixed(2) + '</text>' +
        '<line x1="' + px + '" y1="68" x2="' + px + '" y2="88" stroke="' + col + '" stroke-width="2"/>' +
        '<circle cx="' + px + '" cy="92" r="5" fill="' + col + '"/>';
    });

    return (
      '<svg viewBox="0 0 540 166" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="540" height="166" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="270" y="22" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">📦 用綠框圈出「會變成 ' + targetLabel + '」的區間（左●含、右○不含）</text>' +
      '<rect x="' + bx1 + '" y="70" width="' + (bx2 - bx1) + '" height="44" rx="6" fill="#bbf7d0" opacity="0.65" stroke="#059669" stroke-width="2.2"/>' +
      '<line x1="25" y1="92" x2="505" y2="92" stroke="#1e293b" stroke-width="2.2"/>' +
      '<polygon points="505,87 517,92 505,97" fill="#1e293b"/>' +
      ticks +
      '<circle cx="' + bx1 + '" cy="114" r="5" fill="#059669"/>' +
      '<text x="' + bx1 + '" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">' + boxLeft.toFixed(2) + '(含)</text>' +
      '<circle cx="' + bx2 + '" cy="114" r="5" fill="#ffffff" stroke="#e11d48" stroke-width="2.5"/>' +
      '<text x="' + bx2 + '" y="132" text-anchor="middle" font-size="12" font-weight="800" fill="#be123c">' + boxRight.toFixed(2) + '(不含)</text>' +
      ptSvg +
      '<text x="270" y="155" text-anchor="middle" font-size="14" font-weight="900" fill="#059669">👉 落在綠框裡共有 ' + inCount + ' 個點！</text>' +
      '</svg>'
    );
  }

  // ==================== 單元題庫資料（全數改數・保留學力檢測架構） ====================
  window.UNIT_DATA_REGISTRY["01"] = {
    unitId: "01",
    unitTitle: "第 1 單元：多位小數與加減",
    roundLabel: "第 01 回",
    summaryFocus: "核心概念：位值倍數不變性、小數數線距離與四捨五入管轄區間",
    questions: [
      // ==================== 第 1 題（改數：3.4~7.4, 63.4~67.4, 483.4~487.4） ====================
      {
        num: 1,
        source: "學力架構仿寫-Q1",
        typeBadge: "🟢 純概念免算",
        concept: "數線平移不變性",
        guidingQuestion: "把尺從 3 公分量到 7 公分，跟從 63 公分量到 67 公分，哪一段比較長？",
        original: {
          stem: "數線上 A、B 兩點位置所標示的數字分別是 3.4、7.4。\n數線上 C、D 兩點位置所標示的數字分別是 63.4、67.4。\n數線上 E、F 兩點位置所標示的數字分別是 483.4、487.4。\n請問哪兩點的距離最長？",
          options: [
            { text: "A 點和 B 點", tag: "誤以為數字較小距離較長", feedback: "A、B 相差 7.4 − 3.4 ＝ 4，其實三組都一樣長喔！" },
            { text: "C 點和 D 點", tag: "數線距離計算混亂", feedback: "C、D 相差 67.4 − 63.4 ＝ 4，跟另外兩組相同！" },
            { text: "E 點和 F 點", tag: "受大數視覺干擾（誤認數字越大距離越長）", feedback: "483.4～487.4 只是在數線比較右邊，相差一樣只有 4 格！" },
            { text: "它們的距離一樣長", tag: null, feedback: "完全正確！三組在數線上都剛好相差 4 格，距離跟數字大小無關！" }
          ],
          answer: 3,
          explanationSvg: expTranslateBars([
            { name: "A 到 B", from: "3.4", to: "7.4" },
            { name: "C 到 D", from: "63.4", to: "67.4" },
            { name: "E 到 F", from: "483.4", to: "487.4" }
          ], "4"),
          explanation: "一句話記住：距離只看「終點 − 起點」，三組都剛好差 4，跟數字大小無關！"
        },
        similar: [
          {
            stem: "數線上甲、乙兩點標示的數字是 4.8、7.8。\n丙、丁兩點標示的數字是 54.8、57.8。\n戊、己兩點標示的數字是 304.8、307.8。\n請問哪兩點之間的距離最短？",
            options: [
              { text: "甲點和乙點", tag: "受小數視覺干擾（誤認數字越小距離越短）", feedback: "甲、乙數字雖小，但 7.8 − 4.8 ＝ 3，跟其他組一樣長喔！" },
              { text: "丙點和丁點", tag: "數線距離計算混亂", feedback: "57.8 − 54.8 ＝ 3，三組距離都相同！" },
              { text: "戊點和己點", tag: "受大數視覺干擾（誤認數字越大距離越長）", feedback: "307.8 − 304.8 ＝ 3，跟前兩組一樣長！" },
              { text: "三組的距離一樣長", tag: null, feedback: "抓到訣竅了！三組都是相差 3，距離完全一樣長！" }
            ],
            answer: 3,
            explanationSvg: expTranslateBars([
              { name: "甲 到 乙", from: "4.8", to: "7.8" },
              { name: "丙 到 丁", from: "54.8", to: "57.8" },
              { name: "戊 到 己", from: "304.8", to: "307.8" }
            ], "3"),
            explanation: "一句話記住：三組都相差 3，不管搬到數線哪一段，距離都不會變！"
          },
          {
            stem: "小美把同一枝 5 公分長的鉛筆平放在超長直尺上：\n第一次對齊 1.5 到 6.5；\n第二次對齊 101.5 到 106.5；\n第三次對齊 901.5 到 906.5。\n請問哪一次鉛筆佔的刻度距離最長？",
            options: [
              { text: "第一次", tag: "受小數視覺干擾", feedback: "6.5 − 1.5 ＝ 5，同一枝鉛筆放哪裡都一樣長！" },
              { text: "第二次", tag: "數線距離計算混亂", feedback: "106.5 − 101.5 ＝ 5，三次都一樣長！" },
              { text: "第三次", tag: "受大數視覺干擾（誤認數字越大距離越長）", feedback: "906.5 − 901.5 一樣是 5，數字大只是平移到右邊！" },
              { text: "三次一樣長", tag: null, feedback: "太棒了！平移不會改變兩點之間的距離！" }
            ],
            answer: 3,
            explanationSvg: expTranslateBars([
              { name: "第一次", from: "1.5", to: "6.5" },
              { name: "第二次", from: "101.5", to: "106.5" },
              { name: "第三次", from: "901.5", to: "906.5" }
            ], "5"),
            explanation: "一句話記住：三次都是 5 公分，平移只會改位置、不會改長度！"
          }
        ]
      },

      // ==================== 第 2 題（改數：最接近 6.3） ====================
      {
        num: 2,
        source: "學力架構仿寫-Q2",
        typeBadge: "🔵 概念＋簡算",
        concept: "位值對齊比距離",
        guidingQuestion: "把 6.3 補 0 寫成 6.300，哪一個數只差在最小的千分位？",
        original: {
          stem: "下列四個小數，哪個小數在數線上最接近 6.3？",
          options: [
            { text: "6.32", tag: "位數迷思（誤以為位數越短越接近）", feedback: "6.32 ＝ 6.320，離 6.300 差了 20 格，還有更近的！" },
            { text: "6.302", tag: null, feedback: "秒殺正確！6.302 跟 6.300 只差 2 格（0.002），最近！" },
            { text: "6.221", tag: "小數點後位值未對齊比較", feedback: "6.221 離 6.300 差了 79 格，其實最遠喔！" },
            { text: "6.29", tag: "未補 0 對齊千分位比差距", feedback: "6.29 ＝ 6.290，離 6.300 差了 10 格，比 6.302 遠 5 倍！" }
          ],
          answer: 1,
          explanationSvg: expDecimalDistanceChart("6.300", [
            { numPad: "6.320", diffText: "0.020", units: 20, isBest: false },
            { numPad: "6.302", diffText: "0.002", units: 2, isBest: true },
            { numPad: "6.221", diffText: "0.079", units: 79, isBest: false },
            { numPad: "6.290", diffText: "0.010", units: 10, isBest: false }
          ]),
          explanation: "一句話記住：先全部補 0 對齊千分位，短條最短的 6.302（只差 0.002）最近！"
        },
        similar: [
          {
            stem: "下列四個小數，哪一個在數線上最接近 3.4？",
            options: [
              { text: "3.43", tag: "位數迷思（誤以為位數越短越接近）", feedback: "3.43 ＝ 3.430，離 3.400 差了 30 格！" },
              { text: "3.39", tag: "未補 0 對齊千分位比差距", feedback: "3.39 ＝ 3.390，離 3.400 差了 10 格，再找只差千分位的！" },
              { text: "3.403", tag: null, feedback: "很棒！3.403 跟 3.400 只差 0.003（3 格）！" },
              { text: "3.309", tag: "小數點後位值未對齊比較", feedback: "3.309 離 3.400 差了 91 格，最遠喔！" }
            ],
            answer: 2,
            explanationSvg: expDecimalDistanceChart("3.400", [
              { numPad: "3.430", diffText: "0.030", units: 30, isBest: false },
              { numPad: "3.390", diffText: "0.010", units: 10, isBest: false },
              { numPad: "3.403", diffText: "0.003", units: 3, isBest: true },
              { numPad: "3.309", diffText: "0.091", units: 91, isBest: false }
            ]),
            explanation: "一句話記住：補 0 對齊 3.400 後一看，只有 3.403 只差 3 個 0.001！"
          },
          {
            stem: "下列四個小數，哪一個在數線上最接近 8.2？",
            options: [
              { text: "8.199", tag: null, feedback: "太厲害了！8.199 只比 8.200 少 0.001（1 格），比右邊的 8.205 還近！" },
              { text: "8.21", tag: "位數迷思（誤以為位數越短越接近）", feedback: "8.21 ＝ 8.210，離 8.200 差了 10 格喔！" },
              { text: "8.19", tag: "未補 0 對齊千分位比差距", feedback: "8.19 ＝ 8.190，離 8.200 差了 10 格，而 8.199 只差 1 格！" },
              { text: "8.205", tag: "忽略小於目標數一側可能更近", feedback: "8.205 差 5 格；但左邊的 8.199 只差 1 格更近喔！" }
            ],
            answer: 0,
            explanationSvg: expDecimalDistanceChart("8.200", [
              { numPad: "8.199", diffText: "0.001", units: 1, isBest: true },
              { numPad: "8.210", diffText: "0.010", units: 10, isBest: false },
              { numPad: "8.190", diffText: "0.010", units: 10, isBest: false },
              { numPad: "8.205", diffText: "0.005", units: 5, isBest: false }
            ]),
            explanation: "一句話記住：左右兩邊都要補 0 比差距，8.199 只差 1 格（0.001）最近！"
          }
        ]
      },

      // ==================== 第 3 題（改數：444.444） ====================
      {
        num: 3,
        source: "學力架構仿寫-Q3",
        typeBadge: "🟢 純概念免算",
        concept: "十進位格距倍數",
        guidingQuestion: "定位板上，「十位」和「十分位」中間還坐著哪一位？",
        original: {
          stem: "「444.444」中，十分位數字「4」所代表的值是十位數字「4」所代表的值的多少倍？",
          options: [
            { text: "0.001", tag: "定位板格數多算 1 格", feedback: "0.001 倍是往右跳 3 格；十位 → 個位 → 十分位共跳 2 格喔！" },
            { text: "0.01", tag: null, feedback: "完全正確！十位 → 個位 → 十分位往右跳 2 格 ＝ 0.01 倍！" },
            { text: "0.1", tag: "忘記十位與十分位間還夾著個位", feedback: "小心陷阱！十位跟十分位中間還坐著「個位」，一共跳 2 格！" },
            { text: "10", tag: "倍數方向顛倒（把縮小看成放大）", feedback: "十分位的 4（0.4）比十位的 4（40）小，答案要小於 1 喔！" }
          ],
          answer: 1,
          explanationSvg: expPlaceJumpBoard(["4", "4", "4", "4", "4", "4"], 1, 3, "0.1 × 0.1 ＝ 0.01 倍"),
          explanation: "一句話記住：從十位到十分位中間有「個位」，往右跳 2 格就是 0.01 倍！"
        },
        similar: [
          {
            stem: "「555.555」中，百分位數字「5」所代表的值，是個位數字「5」所代表的值的多少倍？",
            options: [
              { text: "0.1", tag: "忘記個位與百分位間夾著十分位", feedback: "個位和百分位中間夾著「十分位」，一共跳 2 格喔！" },
              { text: "0.01", tag: null, feedback: "沒錯！個位 → 十分位 → 百分位，往右跳 2 格就是 0.01 倍！" },
              { text: "0.001", tag: "定位板格數多算 1 格", feedback: "跳 3 格是千分位，到百分位只要跳 2 格！" },
              { text: "100", tag: "倍數方向顛倒（把縮小看成放大）", feedback: "百分位比個位小，往右跳是縮小成 0.01 倍！" }
            ],
            answer: 1,
            explanationSvg: expPlaceJumpBoard(["5", "5", "5", "5", "5", "5"], 2, 4, "0.1 × 0.1 ＝ 0.01 倍"),
            explanation: "一句話記住：個位 → 十分位 → 百分位，往右跳 2 格就是 0.01 倍！"
          },
          {
            stem: "「666.666」中，十分位數字「6」所代表的值，是百位數字「6」所代表的值的多少倍？",
            options: [
              { text: "0.01", tag: "忘記中間的個位（少跳 1 格）", feedback: "百位 → 十位 → 個位 → 十分位，看圖數數看共跳 3 格喔！" },
              { text: "0.1", tag: "定位板格距概念不清", feedback: "0.1 倍只跳 1 格，從百位到十分位要跨 3 格！" },
              { text: "0.001", tag: null, feedback: "超級清楚！百位 → 十位 → 個位 → 十分位共跳 3 格 ＝ 0.001 倍！" },
              { text: "1000", tag: "倍數方向顛倒（把縮小看成放大）", feedback: "十分位比百位小，往右跳 3 格是 0.001 倍！" }
            ],
            answer: 2,
            explanationSvg: expPlaceJumpBoard(["6", "6", "6", "6", "6", "6"], 0, 3, "0.1 × 0.1 × 0.1 ＝ 0.001 倍"),
            explanation: "一句話記住：百位 → 十位 → 個位 → 十分位，往右跳 3 格就是 0.001 倍！"
          }
        ]
      },

      // ==================== 第 4 題（改數：[1]、[5]、[7]、[8]） ====================
      {
        num: 4,
        source: "學力架構仿寫-Q4",
        typeBadge: "🟢 純概念免算",
        concept: "位值權重與小數位定義",
        guidingQuestion: "「二位小數」的小數點後面固定要留幾格？",
        original: {
          stem: "小數部分有兩個數字的小數稱為二位小數，例如：3.45、27.08、146.29 都是二位小數。\n妹妹用四張數字卡 [1]、[5]、[7]、[8] 排出最大的二位小數，請問十分位應該放哪張數字卡？",
          options: [
            { text: "1", tag: "十分位與百分位位置搞反", feedback: "1 放最右邊的百分位，十分位是 5 喔！" },
            { text: "5", tag: null, feedback: "完全正確！最大二位小數是 87.51，十分位就是 5！" },
            { text: "7", tag: "誤把個位當成十分位", feedback: "7 是在小數點左邊的「個位」，小數點右邊第一格才是十分位！" },
            { text: "8", tag: "誤以為最大數直接放十分位", feedback: "最大的 8 要先擺最左邊的十位，整個數才會最大！" }
          ],
          answer: 1,
          explanationSvg: expCardSlots(["8", "7", "5", "1"], "由大到小排最大", 2),
          explanation: "一句話記住：先固定畫出 □□.□□，從左到右放 8、7、5、1，十分位就是 5！"
        },
        similar: [
          {
            stem: "用四張數字卡 [2]、[4]、[6]、[9] 排出最大的二位小數，請問十分位應該放哪一張數字卡？",
            options: [
              { text: "2", tag: "十分位與百分位位置搞反", feedback: "2 放在最後的百分位，十分位是 4 喔！" },
              { text: "4", tag: null, feedback: "太棒了！最大二位小數是 96.42，十分位正是 4！" },
              { text: "6", tag: "誤把個位當成十分位", feedback: "6 是個位，小數點後第一格（十分位）是 4！" },
              { text: "9", tag: "誤以為最大數直接放十分位", feedback: "9 要放十位才能最大，不是十分位喔！" }
            ],
            answer: 1,
            explanationSvg: expCardSlots(["9", "6", "4", "2"], "由大到小排最大", 2),
            explanation: "一句話記住：從左到右由大到小排成 96.42，十分位就是 4！"
          },
          {
            stem: "用四張數字卡 [1]、[3]、[6]、[8] 排出「最小」的二位小數，請問十分位應該放哪一張數字卡？",
            options: [
              { text: "1", tag: "誤以為最小數直接放十分位", feedback: "要排最小數，1 要放在最左邊的十位喔！" },
              { text: "3", tag: "誤把個位當成十分位", feedback: "排出來是 13.68，3 是個位，十分位是 6！" },
              { text: "6", tag: null, feedback: "答對了！最小二位小數是 13.68，十分位就是 6！" },
              { text: "8", tag: "十分位與百分位位置搞反", feedback: "8 放最後面的百分位才不會變太大，十分位是 6！" }
            ],
            answer: 2,
            explanationSvg: expCardSlots(["1", "3", "6", "8"], "由小到大排最小", 2),
            explanation: "一句話記住：要排最小就由小到大放入 □□.□□ → 13.68，十分位是 6！"
          }
        ]
      },

      // ==================== 第 5 題（改數：70000 奈米） ====================
      {
        num: 5,
        source: "學力架構仿寫-Q5",
        typeBadge: "🔵 概念＋簡算",
        concept: "十進位位值對消",
        guidingQuestion: "十億要退 9 位，70000 帶了 4 個 0 先抵銷掉 4 位，還剩幾位？",
        original: {
          stem: "日常生活中常聽到「奈米科技」，1 毫米是千分之一公尺，1 奈米是十億分之一公尺。\n某種超細纖維的直徑大約是 70000 奈米，請問 70000 奈米和多少公尺一樣長？",
          options: [
            { text: "0.007", tag: "小數點左移格數少算 2 位", feedback: "0.007 的 7 在第 3 位，我們還剩 9 − 4 ＝ 5 位喔！" },
            { text: "0.0007", tag: "未正確對消 0 的個數（少寫 1 個 0）", feedback: "0.0007 的 7 在第 4 位；9 − 4 ＝ 5，要落在第 5 位喔！" },
            { text: "0.00007", tag: null, feedback: "超準確！9 − 4 ＝ 5，7 落在小數點後第 5 位：0.00007！" },
            { text: "0.000007", tag: "未正確對消 0 的個數（多寫 1 個 0）", feedback: "多寫了一個 0！這是第 6 位，9 − 4 ＝ 5 應該在第 5 位！" }
          ],
          answer: 2,
          explanationSvg: expZeroCancel(9, 4, "7", 5, "0.00007"),
          explanation: "一句話記住：十億退 9 位 − 70000 的 4 個 0 ＝ 7 落在小數點後第 5 位（0.00007）！"
        },
        similar: [
          {
            stem: "1 奈米是十億分之一公尺（小數點往左移 9 位）。\n某種空氣濾網的孔洞大小是 6000 奈米，請問 6000 奈米是多少公尺？",
            options: [
              { text: "0.0006", tag: "小數點左移格數少算 2 位", feedback: "0.0006 的 6 在第 4 位，9 − 3 ＝ 6 應該在第 6 位喔！" },
              { text: "0.00006", tag: "未正確對消 0 的個數（少寫 1 個 0）", feedback: "6000 只有 3 個 0，9 − 3 ＝ 6，6 要在第 6 位喔！" },
              { text: "0.000006", tag: null, feedback: "精準命中！9 − 3 ＝ 6，6 落在小數點後第 6 位：0.000006！" },
              { text: "0.0000006", tag: "未正確對消 0 的個數（多寫 1 個 0）", feedback: "多數了一個 0，這是第 7 位了！" }
            ],
            answer: 2,
            explanationSvg: expZeroCancel(9, 3, "6", 6, "0.000006"),
            explanation: "一句話記住：退 9 位 − 6000 的 3 個 0 ＝ 6 落在小數點後第 6 位（0.000006）！"
          },
          {
            stem: "1 微米是百萬分之一公尺（1 百萬有 6 個 0，小數點往左移 6 位）。\n一顆花粉的直徑大約是 500 微米，請問 500 微米是多少公尺？",
            options: [
              { text: "0.005", tag: "未正確對消 0 的個數（少寫 1 個 0）", feedback: "0.005 的 5 在第 3 位，6 − 2 ＝ 4 應該在第 4 位喔！" },
              { text: "0.0005", tag: null, feedback: "完全掌握對消神技！6 − 2 ＝ 4，5 落在小數點後第 4 位：0.0005！" },
              { text: "0.00005", tag: "未正確對消 0 的個數（多寫 1 個 0）", feedback: "多寫了一個 0！6 − 2 ＝ 4，應該在第 4 位！" },
              { text: "0.000005", tag: "忘記先抵銷原本的 0", feedback: "你忘了先抵銷掉 500 後面的 2 個 0 喔！" }
            ],
            answer: 1,
            explanationSvg: expZeroCancel(6, 2, "5", 4, "0.0005"),
            explanation: "一句話記住：退 6 位 − 500 的 2 個 0 ＝ 5 落在小數點後第 4 位（0.0005）！"
          }
        ]
      },

      // ==================== 第 6 題（改數：150.6 公克） ====================
      {
        num: 6,
        source: "學力架構仿寫-Q6",
        typeBadge: "🟢 純概念免算",
        concept: "四捨五入單一位判別",
        guidingQuestion: "取到十分位時，「唯一裁判」是百分位還是千分位？千分位就算寫 9，能幫忙進位嗎？",
        original: {
          stem: "電子秤測量重量時會四捨五入到小數點後第一位。\n爸爸買 1 包咖啡豆秤重是 150.6 公克，請問這包咖啡豆的重量「不可能」是多少公克？",
          options: [
            { text: "150.548", tag: null, feedback: "眼力超好！150.5[4]8 百分位是 4，必捨去變 150.5，不可能變 150.6！" },
            { text: "150.585", tag: "不理解進位來源（誤以為十分位一定要是 6）", feedback: "150.5[8]5 百分位是 8，進位剛好變 150.6，所以可能！" },
            { text: "150.600", tag: "誤以為剛好整齊的小數不能取概數", feedback: "150.6[0]0 捨去後就是 150.6，所以可能！" },
            { text: "150.649", tag: "連續四捨五入迷思（拿千分位進位推高百分位）", feedback: "150.6[4]9 的裁判是百分位 4（直接捨去變 150.6），千分位 9 不能插手！" }
          ],
          answer: 0,
          explanationSvg: expRoundingReferee("150", "5", "4", "8", "裁判 4 → 捨去", "150.5 ❌"),
          explanation: "一句話記住：只看百分位！150.5[4]8 百分位是 4 一定變 150.5，後面的 8 不能幫忙進位！"
        },
        similar: [
          {
            stem: "體重計會把結果四捨五入到小數點後第一位。\n小傑量出 35.6 公斤，請問他實際體重「不可能」是多少公斤？",
            options: [
              { text: "35.550", tag: "忽略左邊界 5 也要進位", feedback: "35.5[5]0 百分位是 5，逢 5 進位變 35.6，可能喔！" },
              { text: "35.649", tag: "連續四捨五入迷思（拿千分位進位推高百分位）", feedback: "35.6[4]9 百分位是 4，直接捨去變 35.6，後面的 9 不能進位！" },
              { text: "35.549", tag: null, feedback: "抓到了！35.5[4]9 百分位是 4，只能捨去變 35.5！" },
              { text: "35.602", tag: "四捨五入判別位搞混", feedback: "35.6[0]2 百分位是 0，捨去後就是 35.6！" }
            ],
            answer: 2,
            explanationSvg: expRoundingReferee("35", "5", "4", "9", "裁判 4 → 捨去", "35.5 ❌"),
            explanation: "一句話記住：35.5[4]9 的唯一裁判是百分位 4，必捨去變 35.5，不可能是 35.6！"
          },
          {
            stem: "某數用四捨五入法取概數到小數點後第一位是 12.4，請問這個數「不可能」是哪一個？",
            options: [
              { text: "12.351", tag: "不理解進位來源（誤以為十分位一定要是 4）", feedback: "12.3[5]1 百分位是 5，進位變 12.4，可能喔！" },
              { text: "12.448", tag: "連續四捨五入迷思（拿千分位進位推高百分位）", feedback: "12.4[4]8 百分位是 4，捨去變 12.4，8 不能幫 4 進位！" },
              { text: "12.400", tag: "誤以為剛好整齊的小數不能取概數", feedback: "12.4[0]0 捨去後就是 12.4！" },
              { text: "12.450", tag: null, feedback: "漂亮！12.4[5]0 百分位是 5，會進位變成 12.5！" }
            ],
            answer: 3,
            explanationSvg: expRoundingReferee("12", "4", "5", "0", "裁判 5 → 進位", "12.5 ❌"),
            explanation: "一句話記住：12.4[5]0 的百分位裁判是 5，逢 5 必進位成 12.5，不可能是 12.4！"
          }
        ]
      },

      // ==================== 第 7 題（改數＋全新 SVG：5.73～5.74） ====================
      {
        num: 7,
        source: "學力架構仿寫-Q7",
        typeBadge: "🟢 純概念免算",
        concept: "數線區間與中點估測",
        guidingQuestion: "眼睛看得出毛線箭頭有沒有跨過 5.73 和 5.74 的正中央紅線嗎？",
        original: {
          stem: "如圖，毛線一邊對齊刻度 0，另一邊在刻度 5.73 公尺和 5.74 公尺之間。\n下列關於將毛線長度取概數後的敘述，何者正確？",
          svg: makeRibbonSVG("5.7", "5.73", "5.74", "5.8", 3.78, "#2563eb", "毛線"),
          options: [
            { text: "用四捨五入法取概數到個位，毛線的長度大約為 5 公尺", tag: "忘記十分位 7 要進位", feedback: "5.73_ 的十分位是 7，取到個位會進位成 6 公尺！" },
            { text: "用四捨五入法取概數到小數點第一位，毛線的長度大約為 5.8 公尺", tag: "把百分位 3 誤判為要進位", feedback: "5.73_ 的百分位是 3，取到第一位要捨去成 5.7 公尺！" },
            { text: "用四捨五入法取概數到小數點第二位，毛線的長度大約為 5.74 公尺", tag: null, feedback: "觀察入微！箭頭已明顯跨過正中央 5.735，所以進位成 5.74 公尺！" },
            { text: "因為不知道毛線的實際長度，因此無法將毛線長度用四捨五入法取概數", tag: "誤以為不知道精確數字就不能取概數", feedback: "不用精確數字，只要看它有沒有過一半，就能判斷進位或捨去！" }
          ],
          answer: 2,
          explanationSvg: expMidpointZoom("5.73", "5.735", "5.74", 0.78, "✅ 已超過正中央 5.735 → 取到第二位必為 5.74！"),
          explanation: "一句話記住：長度是 5.73_，箭頭已跨過中點紅線 5.735，取到第二位必進位成 5.74！"
        },
        similar: [
          {
            stem: "如圖，木棒一邊對齊刻度 0，另一邊在刻度 4.36 公尺和 4.37 公尺之間。\n下列關於將木棒長度取概數後的敘述，何者正確？",
            svg: makeRibbonSVG("4.3", "4.36", "4.37", "4.4", 6.22, "#d97706", "木棒"),
            options: [
              { text: "用四捨五入法取概數到個位，木棒的長度大約為 5 公尺", tag: "十分位小於 5 卻誤進位", feedback: "4.36_ 的十分位是 3，取到個位應捨去變 4 公尺！" },
              { text: "用四捨五入法取概數到小數點第一位，木棒的長度大約為 4.3 公尺", tag: "忘記百分位 6 要進位", feedback: "4.36_ 的百分位是 6，取到第一位會進位變 4.4 公尺！" },
              { text: "用四捨五入法取概數到小數點第二位，木棒的長度大約為 4.36 公尺", tag: null, feedback: "超棒！箭頭還沒過中點 4.365，捨去為 4.36 公尺！" },
              { text: "因為不知道木棒的精確長度，所以無法取概數", tag: "誤以為不知道精確數字就不能取概數", feedback: "透過中點位置就能判斷進或捨，完全可以取概數！" }
            ],
            answer: 2,
            explanationSvg: expMidpointZoom("4.36", "4.365", "4.37", 0.22, "✅ 還沒走到正中央 4.365 → 取到第二位必捨去為 4.36！"),
            explanation: "一句話記住：木棒還沒過中點紅線 4.365，取到小數第二位一定捨去變 4.36！"
          },
          {
            stem: "如圖，彩帶一邊對齊刻度 0，另一邊在刻度 6.82 公尺和 6.83 公尺之間。\n下列關於將彩帶長度取概數後的敘述，何者正確？",
            svg: makeRibbonSVG("6.8", "6.82", "6.83", "6.9", 2.8, "#059669", "彩帶"),
            options: [
              { text: "用四捨五入法取概數到個位，彩帶的長度大約為 6 公尺", tag: "忘記十分位 8 要進位", feedback: "6.82_ 的十分位是 8，取到個位會進位成 7 公尺！" },
              { text: "用四捨五入法取概數到小數點第一位，彩帶的長度大約為 6.8 公尺", tag: null, feedback: "完全正確！6.82_ 百分位是 2，取到第一位必定捨去成 6.8 公尺！" },
              { text: "用四捨五入法取概數到小數點第二位，彩帶的長度大約為 6.82 公尺", tag: "超過中點卻忘記進位", feedback: "彩帶已遠遠跨過中點 6.825，取到第二位應該進位成 6.83！" },
              { text: "因為沒有千分位刻度，所以無法取概數", tag: "誤以為不知道精確數字就不能取概數", feedback: "從區間就能確定是 6.82_ 且超過中點，完全可以取概數！" }
            ],
            answer: 1,
            explanationSvg: expMidpointZoom("6.82", "6.825", "6.83", 0.8, "✅ 6.82_ 取到第一位看百分位 2 → 必捨去變 6.8 公尺！"),
            explanation: "一句話記住：6.82_ 取到第一位看百分位 2 必捨去成 6.8；取到第二位因過中點是 6.83！"
          }
        ]
      },

      // ==================== 第 8 題（改數：不是 0.63 億） ====================
      {
        num: 8,
        source: "學力架構仿寫-Q8",
        typeBadge: "🔵 概念＋簡算",
        concept: "萬與億對齊＋四捨五入邊界",
        guidingQuestion: "6250 萬和 6350 萬剛好在左右兩端，哪一個要「逢 5 進位」跳出 0.63 億？",
        original: {
          stem: "下列哪個數以「億」為單位，用四捨五入法取概數到小數點後第二位的結果「不是」0.63 億？",
          options: [
            { text: "6350 萬", tag: null, feedback: "完全命中！6350 萬＝0.635 億，踩在空心右邊界，逢 5 進位變 0.64 億！" },
            { text: "6304 萬", tag: "萬與億換算位值混亂", feedback: "6304 萬＝0.6304 億，在綠區裡面，結果是 0.63 億！" },
            { text: "6296 萬", tag: "誤以為小於 6300 萬就不可能是 0.63 億", feedback: "6296 萬＝0.6296 億，在綠區裡面，進位就是 0.63 億！" },
            { text: "6250 萬", tag: "混淆左右邊界（忘記左邊界逢 5 進位）", feedback: "6250 萬是實心左邊界（0.625 億→進位成 0.63 億），算在裡面喔！" }
          ],
          answer: 0,
          explanationSvg: expBoundInterval("0.63 億 (6300萬)", "6250 萬", "6350 萬", "6350 萬", "right", "6350 萬 ＝ 0.635 億 → 逢 5 進位變成 0.64 億！"),
          explanation: "一句話記住：0.63 億管轄 6250 萬(含)～6350 萬(不含)，6350 萬進位變 0.64 億！"
        },
        similar: [
          {
            stem: "下列哪個數以「億」為單位，用四捨五入法取概數到小數點後第二位的結果「不是」0.84 億？",
            options: [
              { text: "8350 萬", tag: "混淆左右邊界（忘記左邊界逢 5 進位）", feedback: "8350 萬＝0.835 億，實心左邊界逢 5 進位成 0.84 億！" },
              { text: "8398 萬", tag: "誤以為未滿 8400 萬就不是 0.84 億", feedback: "8398 萬＝0.8398 億，進位就是 0.84 億！" },
              { text: "8449 萬", tag: "連續四捨五入迷思", feedback: "8449 萬＝0.8449 億，還在 8450 萬左邊，捨去是 0.84 億！" },
              { text: "8450 萬", tag: null, feedback: "太厲害了！8450 萬＝0.845 億，踩空心右邊界進位變 0.85 億！" }
            ],
            answer: 3,
            explanationSvg: expBoundInterval("0.84 億 (8400萬)", "8350 萬", "8450 萬", "8450 萬", "right", "8450 萬 ＝ 0.845 億 → 逢 5 進位變成 0.85 億！"),
            explanation: "一句話記住：0.84 億管轄 8350 萬(含)～8450 萬(不含)，8450 萬會進位變 0.85 億！"
          },
          {
            stem: "下列哪個數以「億」為單位，用四捨五入法取概數到小數點後第二位的結果「不是」1.26 億？",
            options: [
              { text: "12549 萬", tag: null, feedback: "眼尖滿分！12549 萬＝1.2549 億，在左邊界外面，捨去變 1.25 億！" },
              { text: "12550 萬", tag: "混淆左右邊界（忘記左邊界逢 5 進位）", feedback: "12550 萬＝1.255 億，實心左邊界逢 5 進位成 1.26 億！" },
              { text: "12605 萬", tag: "萬與億換算位值混亂", feedback: "12605 萬＝1.2605 億，取到第二位是 1.26 億！" },
              { text: "12648 萬", tag: "連續四捨五入迷思", feedback: "12648 萬＝1.2648 億，只看 4 捨去，就是 1.26 億！" }
            ],
            answer: 0,
            explanationSvg: expBoundInterval("1.26 億 (12600萬)", "12550 萬", "12650 萬", "12549 萬", "left", "12549 萬 ＝ 1.2549 億 → 還沒到 12550 萬，捨去成 1.25 億！"),
            explanation: "一句話記住：1.26 億管轄 12550 萬(含)～12650 萬(不含)，12549 萬落在外面變 1.25 億！"
          }
        ]
      },

      // ==================== 第 9 題（改數：356.862） ====================
      {
        num: 9,
        source: "學力架構仿寫-Q9",
        typeBadge: "🟢 純概念免算",
        concept: "十進位同步平移不變性",
        guidingQuestion: "全班同學一起往右移兩格座位，你和好朋友中間隔的人數會變嗎？",
        original: {
          stem: "「356.862」中，左邊數字 6 代表的值是右邊數字 6 的甲倍。\n「356.862 × 100」的積中，左邊數字 6 代表的值是右邊數字 6 的乙倍。\n「356.862 ÷ 100」的商中，左邊數字 6 代表的值是右邊數字 6 的丙倍。\n請問下列敘述何者正確？",
          options: [
            { text: "甲＝乙、甲＝丙", tag: null, feedback: "觀念超透徹！整排數字同步搬家，兩個 6 永遠隔 2 格（100 倍），甲＝乙＝丙！" },
            { text: "甲＝乙 × 100、甲＝丙 × 100", tag: "條件反射以為整體乘除會改變內部相對倍數", feedback: "看下面的搬家圖：兩個 6 是「一起」變大或縮小，中間永遠都隔 2 格喔！" },
            { text: "甲＝乙 × 100、甲＝丙 ÷ 100", tag: "把整體縮放誤套到兩位數的相對倍數", feedback: "乘除 100 只是整排平移，兩個 6 中間的格數完全沒變！" },
            { text: "甲＝乙 ÷ 100、甲＝丙 × 100", tag: "把整體縮放誤套到兩位數的相對倍數", feedback: "看圖！不管左移或右移，兩個 6 永遠都隔 2 格（100 倍）！" }
          ],
          answer: 0,
          explanationSvg: expSyncShift([
            { label: "原數 (甲倍)", cells: ["", "3", "5", "6", "8", "6", "2"], hi: [3, 5] },
            { label: "×100 (乙倍)", cells: ["3", "5", "6", "8", "6", "2", ""], hi: [2, 4] },
            { label: "÷100 (丙倍)", cells: ["", "", "3", "5", "6", "8", "6"], hi: [4, 6] }
          ], "6", "隔2格＝100倍"),
          explanation: "一句話記住：整排數字一起搬家，兩個 6 永遠隔 2 格（100 倍），所以甲＝乙＝丙！"
        },
        similar: [
          {
            stem: "「172.75」中，左邊數字 7 代表的值是右邊數字 7 的甲倍。\n把這個數乘以 10 變成「172.75 × 10」後，新數中左邊的 7 是右邊的 7 的乙倍。\n請問甲和乙的關係為何？",
            options: [
              { text: "乙是甲的 10 倍", tag: "把整體 ×10 誤套到相對倍數", feedback: "兩個 7 一起往左移 1 格，彼此之間還是隔 2 格（100 倍）喔！" },
              { text: "甲是乙的 10 倍", tag: "混淆放大縮小與相對倍數", feedback: "整排一起平移，兩個 7 的距離沒有改變喔！" },
              { text: "甲＝乙", tag: null, feedback: "完全通了！同步平移後兩個 7 永遠隔 2 格，甲＝乙！" },
              { text: "乙是甲的 100 倍", tag: "過度乘倍，未理解同步平移不變性", feedback: "原本差 100 倍、×10 後一樣差 100 倍，所以甲＝乙！" }
            ],
            answer: 2,
            explanationSvg: expSyncShift([
              { label: "原數 (甲倍)", cells: ["", "1", "7", "2", "7", "5", ""], hi: [2, 4] },
              { label: "×10 (乙倍)", cells: ["1", "7", "2", "7", "5", "", ""], hi: [1, 3] }
            ], "7", "隔2格＝100倍"),
            explanation: "一句話記住：乘以 10 只是全部往左移 1 格，兩個 7 永遠隔 2 格，甲＝乙！"
          },
          {
            stem: "「56.58」中，左邊的 5 是右邊的 5 的甲倍。\n把這個數除以 1000 變成「56.58 ÷ 1000」後，新數中左邊的 5 是右邊的 5 的乙倍。\n下列何者正確？",
            options: [
              { text: "甲＝乙", tag: null, feedback: "太強了！不管除以多少，同步平移後兩個 5 的倍數永遠相等！" },
              { text: "乙＝甲 ÷ 1000", tag: "把整體 ÷1000 誤套到相對倍數", feedback: "兩個 5 是一起縮小 1000 倍，彼此倍數完全沒變！" },
              { text: "乙＝甲 × 1000", tag: "混淆放大縮小與相對倍數", feedback: "全部往右移 3 格，兩個 5 之間依然隔 2 格！" },
              { text: "無法比較", tag: "未察覺同步平移後間距不變", feedback: "不用把商算出來！只要看兩個 5 永遠隔 2 格，就必知甲＝乙！" }
            ],
            answer: 0,
            explanationSvg: expSyncShift([
              { label: "原數 (甲倍)", cells: ["5", "6", "5", "8", "", "", ""], hi: [0, 2] },
              { label: "÷1000 (乙倍)", cells: ["", "", "", "5", "6", "5", "8"], hi: [3, 5] }
            ], "5", "隔2格＝100倍"),
            explanation: "一句話記住：除以 1000 只是全體往右搬 3 格，兩個 5 永遠隔 2 格，甲＝乙！"
          }
        ]
      },

      // ==================== 第 10 題（改數＋全新 SVG：2.6～2.8 找 2.7） ====================
      {
        num: 10,
        source: "學力架構仿寫-Q10",
        typeBadge: "🟢 純概念免算",
        concept: "數線上四捨五入管轄區間",
        guidingQuestion: "把 2.65（含）到 2.75（不含）用綠框框起來，框框裡面有幾個點？",
        original: {
          stem: "如圖，數線上標出四個點 A、B、C、D。\n若將這四個點所代表的數，分別用四捨五入法取概數到小數點後第一位，有幾個點取概數後的結果會是 2.7？",
          svg: makePointsSVG(2.6, ["2.6", "2.65", "2.7", "2.75", "2.8"], [
            { name: "A", val: 2.64 },
            { name: "B", val: 2.65 },
            { name: "C", val: 2.72 },
            { name: "D", val: 2.74 }
          ]),
          options: [
            { text: "1 個", tag: "誤以為只能選離 2.7 最近的一點", feedback: "整個綠框 2.65～2.74 裡的所有點都會變 2.7 喔！" },
            { text: "2 個", tag: "漏算左邊界 2.65（忘記逢 5 進位）", feedback: "別漏掉踩在實心左邊界 2.65 的 B 點！2.65 逢 5 進位剛好變 2.7！" },
            { text: "3 個", tag: null, feedback: "太厲害了！B(2.65)、C(2.72)、D(2.74) 都在綠框內，共 3 個！" },
            { text: "4 個", tag: "誤把區間外的 2.64 也算進去", feedback: "A 點是 2.64，在綠框外面，會捨去變 2.6 喔！" }
          ],
          answer: 2,
          explanationSvg: expPointsBracket(2.6, 2.65, 2.75, "2.7", [
            { name: "A", val: 2.64 },
            { name: "B", val: 2.65 },
            { name: "C", val: 2.72 },
            { name: "D", val: 2.74 }
          ]),
          explanation: "一句話記住：圈出 2.65(含)～2.75(不含)，只有 B、C、D 在綠框裡，共 3 個點！"
        },
        similar: [
          {
            stem: "如圖，數線上標出 A、B、C、D 四個點。\n若將這四個點分別用四捨五入法取概數到小數點後第一位，有幾個點的結果會是 4.6？",
            svg: makePointsSVG(4.5, ["4.5", "4.55", "4.6", "4.65", "4.7"], [
              { name: "A", val: 4.55 },
              { name: "B", val: 4.62 },
              { name: "C", val: 4.65 },
              { name: "D", val: 4.68 }
            ]),
            options: [
              { text: "1 個", tag: "漏算左邊界 4.55（忘記逢 5 進位）", feedback: "A 點 4.55 在實心左邊界（逢 5 進位成 4.6），加上 B 共有 2 個！" },
              { text: "2 個", tag: null, feedback: "精準抓住「左含右不含」！A、B 變 4.6，C(4.65) 進位變 4.7，共 2 個！" },
              { text: "3 個", tag: "誤把右邊界 4.65 算進 4.6（忘記逢 5 進位）", feedback: "小心 C 點在空心右邊界 4.65，逢 5 進位變 4.7，不算在 4.6 裡！" },
              { text: "4 個", tag: "四捨五入管轄區間概念不清", feedback: "看綠框 4.55(含)～4.65(不含)，只有 2 個點在框裡！" }
            ],
            answer: 1,
            explanationSvg: expPointsBracket(4.5, 4.55, 4.65, "4.6", [
              { name: "A", val: 4.55 },
              { name: "B", val: 4.62 },
              { name: "C", val: 4.65 },
              { name: "D", val: 4.68 }
            ]),
            explanation: "一句話記住：左邊界 4.55(含)、右邊界 4.65(不含)，只有 A、B 共 2 個點！"
          },
          {
            stem: "如圖，數線上標出 A、B、C、D 四個點。\n若將這四個點分別用四捨五入法取概數到小數點後第一位，有幾個點的結果會是 6.1？",
            svg: makePointsSVG(6.0, ["6.0", "6.05", "6.1", "6.15", "6.2"], [
              { name: "A", val: 6.04 },
              { name: "B", val: 6.05 },
              { name: "C", val: 6.14 },
              { name: "D", val: 6.15 }
            ]),
            options: [
              { text: "1 個", tag: "漏算左邊界 6.05", feedback: "B(6.05) 跟 C(6.14) 都在綠框裡，共 2 個！" },
              { text: "2 個", tag: null, feedback: "滿分過關！只有 B(6.05) 與 C(6.14) 在綠框內，共 2 個！" },
              { text: "3 個", tag: "誤把右邊界 6.15 或左邊外 6.04 算進去", feedback: "A(6.04)變 6.0、D(6.15)變 6.2，都不在綠框裡喔！" },
              { text: "4 個", tag: "四捨五入管轄區間概念不清", feedback: "對照綠框 6.05(含)～6.15(不含)，只有 B、C 共 2 個點！" }
            ],
            answer: 1,
            explanationSvg: expPointsBracket(6.0, 6.05, 6.15, "6.1", [
              { name: "A", val: 6.04 },
              { name: "B", val: 6.05 },
              { name: "C", val: 6.14 },
              { name: "D", val: 6.15 }
            ]),
            explanation: "一句話記住：圈出 6.05(含)～6.15(不含)，只有 B、C 共 2 個點！"
          }
        ]
      }
    ]
  };
})();
