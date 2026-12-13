// =========================================================================
// 第 09 回：第 7 單元 線對稱圖形（學力架構・全新改數原創題庫＋圖表破題版）
// 10 題同架構改數主體題 ＋ 20 題變式類似題 ＝ 30 題（每題附專屬 SVG 圖解與選項迷思標籤）
// =========================================================================
(function () {
  var S = window.MATH_SVG;

  // -------------------- 題目與解析專屬 SVG 產生器 --------------------

  // Q1 四張長方形旗幟／標誌／字母卡片（支援顯示對稱軸數量）
  function makeFourFlagsSVG(cards, showAxes) {
    var body = "";
    cards.forEach(function (c, i) {
      var x = 15 + i * 130;
      var y = showAxes ? 42 : 26;
      var w = 114, h = 70;
      var cx = x + w / 2, cy = y + h / 2;
      var isAns = !!c.isAns;
      var frameStroke = showAxes ? (isAns ? "#059669" : "#cbd5e1") : "#cbd5e1";
      var frameBg = showAxes ? (isAns ? "#f0fdf4" : "#f8fafc") : "#f8fafc";
      body +=
        '<rect x="' + (x - 4) + '" y="' + (y - 20) + '" width="' + (w + 8) + '" height="' + (showAxes ? 126 : 106) + '" rx="10" fill="' + frameBg + '" stroke="' + frameStroke + '" stroke-width="' + (isAns && showAxes ? 2.4 : 1.5) + '"/>' +
        '<text x="' + cx + '" y="' + (y - 5) + '" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f172a">' + c.name + '</text>';

      if (c.kind === "corner_star") {
        body +=
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#ef4444" stroke="#1e293b" stroke-width="1.6"/>' +
          '<rect x="' + x + '" y="' + y + '" width="48" height="34" fill="#1d4ed8"/>' +
          '<circle cx="' + (x + 24) + '" cy="' + (y + 17) + '" r="10" fill="#ffffff"/>';
      } else if (c.kind === "up_tree") {
        body +=
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>' +
          '<rect x="' + x + '" y="' + y + '" width="22" height="' + h + '" fill="#10b981"/>' +
          '<rect x="' + (x + w - 22) + '" y="' + y + '" width="22" height="' + h + '" fill="#10b981"/>' +
          '<polygon points="' + cx + ',' + (y + 12) + ' ' + (cx - 18) + ',' + (y + 46) + ' ' + (cx + 18) + ',' + (y + 46) + '" fill="#059669"/>' +
          '<rect x="' + (cx - 5) + '" y="' + (y + 46) + '" width="10" height="14" fill="#92400e"/>';
      } else if (c.kind === "rect_cross") {
        body +=
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#dc2626" stroke="#1e293b" stroke-width="1.6"/>' +
          '<rect x="' + (cx - 24) + '" y="' + (cy - 8) + '" width="48" height="16" fill="#ffffff"/>' +
          '<rect x="' + (cx - 8) + '" y="' + (cy - 22) + '" width="16" height="44" fill="#ffffff"/>';
      } else if (c.kind === "diag_stripe") {
        body +=
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fef3c7" stroke="#1e293b" stroke-width="1.6"/>' +
          '<polygon points="' + x + ',' + y + ' ' + (x + 42) + ',' + y + ' ' + (x + w) + ',' + (y + h) + ' ' + (x + w - 42) + ',' + (y + h) + '" fill="#2563eb"/>';
      } else if (c.kind === "up_tri_sign") {
        body +=
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#eff6ff" stroke="#1e293b" stroke-width="1.6"/>' +
          '<polygon points="' + cx + ',' + (y + 12) + ' ' + (cx - 24) + ',' + (y + 56) + ' ' + (cx + 24) + ',' + (y + 56) + '" fill="#f59e0b" stroke="#b45309" stroke-width="2"/>';
      } else if (c.kind === "rect_circle") {
        body +=
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#ffffff" stroke="#1e293b" stroke-width="1.6"/>' +
          '<circle cx="' + cx + '" cy="' + cy + '" r="22" fill="#2563eb"/>';
      } else if (c.kind === "corner_dot") {
        body +=
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#fff1f2" stroke="#1e293b" stroke-width="1.6"/>' +
          '<circle cx="' + (x + w - 22) + '" cy="' + (y + h - 20) + '" r="13" fill="#e11d48"/>';
      } else if (c.kind === "z_bolt") {
        body +=
          '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="#f8fafc" stroke="#1e293b" stroke-width="1.6"/>' +
          '<polyline points="' + (cx - 24) + ',' + (y + 14) + ' ' + (cx + 24) + ',' + (y + 14) + ' ' + (cx - 24) + ',' + (y + 56) + ' ' + (cx + 24) + ',' + (y + 56) + '" fill="none" stroke="#7c3aed" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
      } else if (c.kind === "letter_A") {
        body +=
          '<path d="M ' + (cx - 22) + ' ' + (y + 60) + ' L ' + cx + ' ' + (y + 12) + ' L ' + (cx + 22) + ' ' + (y + 60) + ' M ' + (cx - 13) + ' ' + (y + 42) + ' L ' + (cx + 13) + ' ' + (y + 42) + '" fill="none" stroke="#1d4ed8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
      } else if (c.kind === "letter_H") {
        body +=
          '<path d="M ' + (cx - 20) + ' ' + (y + 12) + ' L ' + (cx - 20) + ' ' + (y + 58) + ' M ' + (cx + 20) + ' ' + (y + 12) + ' L ' + (cx + 20) + ' ' + (y + 58) + ' M ' + (cx - 20) + ' ' + cy + ' L ' + (cx + 20) + ' ' + cy + '" fill="none" stroke="#1d4ed8" stroke-width="7" stroke-linecap="round"/>';
      } else if (c.kind === "letter_N") {
        body +=
          '<path d="M ' + (cx - 20) + ' ' + (y + 58) + ' L ' + (cx - 20) + ' ' + (y + 12) + ' L ' + (cx + 20) + ' ' + (y + 58) + ' L ' + (cx + 20) + ' ' + (y + 12) + '" fill="none" stroke="#1d4ed8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
      } else if (c.kind === "letter_F") {
        body +=
          '<path d="M ' + (cx - 16) + ' ' + (y + 58) + ' L ' + (cx - 16) + ' ' + (y + 12) + ' L ' + (cx + 20) + ' ' + (y + 12) + ' M ' + (cx - 16) + ' ' + cy + ' L ' + (cx + 12) + ' ' + cy + '" fill="none" stroke="#1d4ed8" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
      }

      if (showAxes) {
        if (c.axes === 1) {
          body += '<line x1="' + cx + '" y1="' + (y - 3) + '" x2="' + cx + '" y2="' + (y + h + 3) + '" stroke="#e11d48" stroke-width="2.2" stroke-dasharray="4 3"/>';
        } else if (c.axes === 2) {
          body +=
            '<line x1="' + cx + '" y1="' + (y - 3) + '" x2="' + cx + '" y2="' + (y + h + 3) + '" stroke="#059669" stroke-width="2.4" stroke-dasharray="4 3"/>' +
            '<line x1="' + (x - 3) + '" y1="' + cy + '" x2="' + (x + w + 3) + '" y2="' + cy + '" stroke="#059669" stroke-width="2.4" stroke-dasharray="4 3"/>';
        }
        body += '<text x="' + cx + '" y="' + (y + h + 24) + '" text-anchor="middle" font-size="12" font-weight="900" fill="' + (isAns ? "#059669" : "#be123c") + '">' + (isAns ? "✅ " : "") + c.axes + ' 條對稱軸</text>';
      }
    });
    if (showAxes) {
      return S.wrap("逐一對摺檢查：左右摺、上下摺、斜對角摺會完全重疊嗎？", body, "長方形外框斜對角線摺不起來，所以水平＋鉛直剛好只有 2 條！", 184);
    }
    return (
      '<svg viewBox="0 0 540 132" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:540px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="132" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q2 / Q3 幾何圖形對稱軸比較圖（支援 2 個或 4 個圖形）
  function makeShapesSymSVG(items, showAxes, title, footer) {
    var n = items.length;
    var stepW = Math.floor(510 / n);
    var startX = Math.floor((540 - stepW * n) / 2);
    var body = "";
    items.forEach(function (it, i) {
      var cx = startX + i * stepW + stepW / 2;
      var cy = showAxes ? 94 : 78;
      var cardW = stepW - 12;
      var isHi = !!it.hi;
      body +=
        '<rect x="' + (cx - cardW / 2) + '" y="' + (showAxes ? 36 : 16) + '" width="' + cardW + '" height="' + (showAxes ? 124 : 114) + '" rx="10" fill="' + (showAxes && isHi ? "#f0fdf4" : "#f8fafc") + '" stroke="' + (showAxes && isHi ? "#059669" : "#cbd5e1") + '" stroke-width="' + (showAxes && isHi ? 2.4 : 1.5) + '"/>' +
        '<text x="' + cx + '" y="' + (showAxes ? 53 : 33) + '" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f172a">' + it.label + '</text>';

      if (it.shape === "square") {
        var r = 28;
        body += '<rect x="' + (cx - r) + '" y="' + (cy - r) + '" width="' + (2 * r) + '" height="' + (2 * r) + '" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>';
        if (showAxes) {
          body +=
            '<line x1="' + cx + '" y1="' + (cy - r - 6) + '" x2="' + cx + '" y2="' + (cy + r + 6) + '" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>' +
            '<line x1="' + (cx - r - 6) + '" y1="' + cy + '" x2="' + (cx + r + 6) + '" y2="' + cy + '" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>' +
            '<line x1="' + (cx - r - 4) + '" y1="' + (cy - r - 4) + '" x2="' + (cx + r + 4) + '" y2="' + (cy + r + 4) + '" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>' +
            '<line x1="' + (cx + r + 4) + '" y1="' + (cy - r - 4) + '" x2="' + (cx - r - 4) + '" y2="' + (cy + r + 4) + '" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="4 3"/>';
        }
      } else if (it.shape === "rect") {
        var rw = 38, rh = 22;
        body += '<rect x="' + (cx - rw) + '" y="' + (cy - rh) + '" width="' + (2 * rw) + '" height="' + (2 * rh) + '" fill="#dcfce7" stroke="#059669" stroke-width="2.2"/>';
        if (showAxes) {
          body +=
            '<line x1="' + cx + '" y1="' + (cy - rh - 7) + '" x2="' + cx + '" y2="' + (cy + rh + 7) + '" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>' +
            '<line x1="' + (cx - rw - 6) + '" y1="' + cy + '" x2="' + (cx + rw + 6) + '" y2="' + cy + '" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>';
        }
      } else if (it.shape === "rhombus") {
        body += '<polygon points="' + cx + ',' + (cy - 30) + ' ' + (cx + 22) + ',' + cy + ' ' + cx + ',' + (cy + 30) + ' ' + (cx - 22) + ',' + cy + '" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>';
        if (showAxes) {
          body +=
            '<line x1="' + cx + '" y1="' + (cy - 36) + '" x2="' + cx + '" y2="' + (cy + 36) + '" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>' +
            '<line x1="' + (cx - 28) + '" y1="' + cy + '" x2="' + (cx + 28) + '" y2="' + cy + '" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>';
        }
      } else if (it.shape === "parallelogram") {
        body += '<polygon points="' + (cx - 20) + ',' + (cy - 22) + ' ' + (cx + 38) + ',' + (cy - 22) + ' ' + (cx + 20) + ',' + (cy + 22) + ' ' + (cx - 38) + ',' + (cy + 22) + '" fill="#fce7f3" stroke="#db2777" stroke-width="2.2"/>';
      } else if (it.shape === "iso_trap") {
        body += '<polygon points="' + (cx - 18) + ',' + (cy - 22) + ' ' + (cx + 18) + ',' + (cy - 22) + ' ' + (cx + 36) + ',' + (cy + 22) + ' ' + (cx - 36) + ',' + (cy + 22) + '" fill="#ede9fe" stroke="#7c3aed" stroke-width="2.2"/>';
        if (showAxes) {
          body += '<line x1="' + cx + '" y1="' + (cy - 29) + '" x2="' + cx + '" y2="' + (cy + 29) + '" stroke="#e11d48" stroke-width="2" stroke-dasharray="4 3"/>';
        }
      }

      if (showAxes) {
        body += '<text x="' + cx + '" y="149" text-anchor="middle" font-size="12.5" font-weight="900" fill="' + (isHi ? "#059669" : "#475569") + '">' + it.axisText + '</text>';
      }
    });
    if (showAxes) {
      return S.wrap(title, body, footer, 192);
    }
    return (
      '<svg viewBox="0 0 540 144" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:540px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="144" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q4 線對稱等腰三角形周長求半底
  function makeSymTriPerimSVG(vTop, vL, vR, vMid, perim, sideLen, showSolution) {
    var halfP = perim / 2;
    var halfBase = halfP - sideLen;
    var cx = showSolution ? 175 : 270;
    var body =
      '<polygon points="' + cx + ',40 ' + (cx - 92) + ',148 ' + (cx + 92) + ',148" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '<line x1="' + cx + '" y1="26" x2="' + cx + '" y2="162" stroke="#e11d48" stroke-width="2.6" stroke-dasharray="6 4"/>' +
      '<text x="' + (cx + 12) + '" y="36" font-size="13" font-weight="900" fill="#0f172a">' + vTop + '</text>' +
      '<text x="' + (cx - 104) + '" y="156" font-size="14" font-weight="900" fill="#0f172a">' + vL + '</text>' +
      '<text x="' + (cx + 102) + '" y="156" font-size="14" font-weight="900" fill="#0f172a">' + vR + '</text>' +
      '<text x="' + (cx + 10) + '" y="164" font-size="13.5" font-weight="900" fill="#be123c">' + vMid + '</text>' +
      '<text x="' + (cx + 62) + '" y="94" font-size="13.5" font-weight="900" fill="#1e3a8a">' + sideLen + ' cm</text>' +
      '<text x="' + (cx - 46) + '" y="164" text-anchor="middle" font-size="13.5" font-weight="900" fill="#be123c">' + (showSolution ? halfBase + " cm" : "？") + '</text>';
    if (showSolution) {
      body +=
        '<text x="' + (cx - 64) + '" y="94" text-anchor="end" font-size="13.5" font-weight="900" fill="#059669">' + sideLen + ' cm</text>' +
        '<rect x="295" y="42" width="224" height="110" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
        '<text x="407" y="68" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">步驟 1：對稱軸把周長平分兩半</text>' +
        '<text x="407" y="94" text-anchor="middle" font-size="14" font-weight="900" fill="#2563eb">左半邊＝' + perim + '÷2＝' + halfP + ' cm</text>' +
        '<text x="407" y="122" text-anchor="middle" font-size="14.5" font-weight="900" fill="#059669">' + vL + vMid + '＝' + halfP + '−' + sideLen + '＝' + halfBase + ' cm</text>';
      return S.wrap("半周長妙招：直接切一半算，絕不會忘記除以 2！", body, "左半邊 " + vTop + vL + "＋" + vL + vMid + " ＝ " + halfP + " → " + vL + vMid + " ＝ " + halfBase + " 公分！", 198);
    }
    return (
      '<svg viewBox="0 0 540 178" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="178" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q5 / Q10 線對稱等腰梯形求互補角
  function makeSymTrapAngleSVG(knownCorner, knownLabel, knownDeg, askCorner, askLabel, showSolution) {
    var ansDeg = 180 - knownDeg;
    var cx = showSolution ? 168 : 270;
    // 上底 (cx-52, 54) to (cx+52, 54); 下底 (cx-96, 144) to (cx+96, 144)
    var pos = {
      TL: [cx - 42, 74],
      TR: [cx + 42, 74],
      BL: [cx - 66, 136],
      BR: [cx + 66, 136]
    };
    var body =
      '<polygon points="' + (cx - 52) + ',54 ' + (cx + 52) + ',54 ' + (cx + 96) + ',144 ' + (cx - 96) + ',144" fill="#fef3c7" fill-opacity="0.65" stroke="#d97706" stroke-width="2.4"/>' +
      '<line x1="' + cx + '" y1="36" x2="' + cx + '" y2="160" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="6 4"/>' +
      '<text x="' + (cx + 10) + '" y="46" font-size="13" font-weight="900" fill="#be123c">L</text>' +
      '<text x="' + pos[knownCorner][0] + '" y="' + pos[knownCorner][1] + '" text-anchor="middle" font-size="13" font-weight="900" fill="#1e3a8a">' + knownLabel + '=' + knownDeg + '°</text>' +
      '<text x="' + pos[askCorner][0] + '" y="' + pos[askCorner][1] + '" text-anchor="middle" font-size="14" font-weight="900" fill="#be123c">' + askLabel + (showSolution ? '=' + ansDeg + '°' : '=?') + '</text>';
    if (showSolution) {
      var symKnown = (knownCorner === "BL" ? "BR" : (knownCorner === "BR" ? "BL" : (knownCorner === "TL" ? "TR" : "TL")));
      body +=
        '<text x="' + pos[symKnown][0] + '" y="' + pos[symKnown][1] + '" text-anchor="middle" font-size="12.5" font-weight="900" fill="#059669">' + knownDeg + '°</text>' +
        '<rect x="288" y="46" width="232" height="104" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
        '<text x="404" y="72" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e3a8a">左右對稱平分 360°</text>' +
        '<text x="404" y="98" text-anchor="middle" font-size="13.5" font-weight="900" fill="#2563eb">上底一角 ＋ 下底一角 ＝ 180°</text>' +
        '<text x="404" y="128" text-anchor="middle" font-size="14.5" font-weight="900" fill="#059669">' + askLabel + ' ＝ 180°−' + knownDeg + '° ＝ ' + ansDeg + '°</text>';
      return S.wrap("線對稱等腰梯形：上底任一角 ＋ 下底任一角 ＝ 180°！", body, "直接心算 180° − " + knownDeg + "° ＝ " + ansDeg + "°（一鈍配一銳）！", 192);
    }
    return (
      '<svg viewBox="0 0 540 174" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="174" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q9 線對稱五邊形屋頂周長求全底 CD
  function makeSymHousePerimSVG(roofLen, wallLen, perim, showSolution) {
    var halfP = perim / 2;
    var halfBase = halfP - roofLen - wallLen;
    var fullBase = halfBase * 2;
    var cx = showSolution ? 168 : 270;
    // 頂點 (cx,40), 左肩 (cx-76,86), 右肩 (cx+76,86), C(cx-76,148), D(cx+76,148)
    var body =
      '<polygon points="' + cx + ',40 ' + (cx + 76) + ',86 ' + (cx + 76) + ',148 ' + (cx - 76) + ',148 ' + (cx - 76) + ',86" fill="#dbeafe" fill-opacity="0.6" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '<line x1="' + cx + '" y1="26" x2="' + cx + '" y2="162" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="6 4"/>' +
      '<text x="' + (cx + 10) + '" y="36" font-size="13" font-weight="900" fill="#be123c">L</text>' +
      '<text x="' + (cx - 88) + '" y="156" font-size="14" font-weight="900" fill="#0f172a">C</text>' +
      '<text x="' + (cx + 86) + '" y="156" font-size="14" font-weight="900" fill="#0f172a">D</text>' +
      '<text x="' + (cx + 48) + '" y="58" font-size="13" font-weight="900" fill="#1e3a8a">' + roofLen + ' cm</text>' +
      '<text x="' + (cx + 84) + '" y="122" font-size="13" font-weight="900" fill="#1e3a8a">' + wallLen + ' cm</text>' +
      '<text x="' + cx + '" y="168" text-anchor="middle" font-size="13.5" font-weight="900" fill="#be123c">' + (showSolution ? "全底 CD ＝ " + fullBase + " cm" : "底邊 CD ＝ ？") + '</text>';
    if (showSolution) {
      body +=
        '<rect x="294" y="42" width="226" height="114" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
        '<text x="407" y="66" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1e3a8a">步驟1：半周長＝' + perim + '÷2＝' + halfP + ' cm</text>' +
        '<text x="407" y="92" text-anchor="middle" font-size="13.5" font-weight="900" fill="#2563eb">步驟2：半底＝' + halfP + '−' + roofLen + '−' + wallLen + '＝' + halfBase + ' cm</text>' +
        '<text x="407" y="120" text-anchor="middle" font-size="14.5" font-weight="900" fill="#059669">步驟3：全底 CD＝' + halfBase + '×2＝' + fullBase + ' cm</text>' +
        '<text x="407" y="144" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be123c">⚠️ 注意問的是整條 CD（別停在半底）</text>';
      return S.wrap("半周長求出「半底」，再乘以 2 就是整條底邊 CD！", body, "半底 " + halfBase + " cm × 2 ＝ 全底 " + fullBase + " 公分！", 204);
    }
    return (
      '<svg viewBox="0 0 540 182" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="182" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q8 對稱點連線與對稱軸垂直平分示意圖
  function expSymPointPropSVG(title, p1, p2, distHalf, distFull, footer) {
    var body =
      '<line x1="270" y1="38" x2="270" y2="144" stroke="#e11d48" stroke-width="2.8" stroke-dasharray="6 4"/>' +
      '<text x="282" y="50" font-size="13.5" font-weight="900" fill="#be123c">對稱軸 L</text>' +
      '<line x1="130" y1="92" x2="410" y2="92" stroke="#2563eb" stroke-width="2.8"/>' +
      '<rect x="270" y="78" width="14" height="14" fill="none" stroke="#e11d48" stroke-width="2.2"/>' +
      '<circle cx="130" cy="92" r="6" fill="#1d4ed8"/>' +
      '<circle cx="410" cy="92" r="6" fill="#1d4ed8"/>' +
      '<text x="130" y="76" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">' + p1 + '</text>' +
      '<text x="410" y="76" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">' + p2 + '</text>' +
      '<text x="200" y="114" text-anchor="middle" font-size="13.5" font-weight="900" fill="#059669">' + distHalf + '</text>' +
      '<text x="340" y="114" text-anchor="middle" font-size="13.5" font-weight="900" fill="#059669">' + distHalf + '</text>' +
      '<text x="270" y="136" text-anchor="middle" font-size="13" font-weight="800" fill="#475569">全長 ' + p1 + p2 + ' ＝ ' + distFull + '（與 L 互相垂直且被平分！）</text>';
    return S.wrap(title, body, footer, 174);
  }

  // ==================== 單元題庫資料 ====================
  window.UNIT_DATA_REGISTRY["09"] = {
    unitId: "09",
    unitTitle: "第 7 單元：線對稱圖形",
    roundLabel: "第 09 回",
    summaryFocus: "核心概念：對摺重合本質、四邊形與正多邊形對稱軸數、對稱點垂直平分、半周長與等腰梯形互補角",
    questions: [
      // ==================== 第 1 題 ====================
      {
        num: 1,
        source: "學力架構仿寫-Q1",
        typeBadge: "🟢 純概念免算",
        concept: "對摺重合本質與實圖形狀檢驗",
        guidingQuestion: "在腦中把每張圖案左右摺、上下摺、斜著摺，看看哪一張「剛好只有 2 種摺法」能完全重疊？",
        original: {
          stem: "如圖是四面「長方形」班級旗幟，請問哪一面班旗是「剛好只有 2 條對稱軸」的線對稱圖形？",
          svg: makeFourFlagsSVG([
            { name: "甲旗", kind: "corner_star" },
            { name: "乙旗", kind: "up_tree" },
            { name: "丙旗", kind: "rect_cross" },
            { name: "丁旗", kind: "diag_stripe" }
          ], false),
          options: [
            { text: "甲旗", tag: "忽略角落圖案破壞對稱性", feedback: "甲旗左上角有一塊藍底白圓，左右或上下對摺都無法重疊，有 0 條對稱軸喔！" },
            { text: "乙旗", tag: "混淆 1 條與 2 條對稱軸", feedback: "乙旗的樹尖朝上、樹幹朝下，只能左右對摺（只有 1 條鉛直對稱軸）喔！" },
            { text: "丙旗", tag: null, feedback: "完全正確！長方形白十字可以左右摺和上下摺（共 2 條），斜對角線對摺則不會重合！" },
            { text: "丁旗", tag: "把旋轉對稱誤當成線對稱", feedback: "丁旗斜條紋不論直摺、橫摺或斜摺都會錯開，它有 0 條對稱軸喔！" }
          ],
          answer: 2,
          explanationSvg: makeFourFlagsSVG([
            { name: "甲旗", kind: "corner_star", axes: 0 },
            { name: "乙旗", kind: "up_tree", axes: 1 },
            { name: "丙旗", kind: "rect_cross", axes: 2, isAns: true },
            { name: "丁旗", kind: "diag_stripe", axes: 0 }
          ], true),
          explanation: "一句話記住：長方形外框的白十字（丙旗）只能水平與鉛直對摺，剛好有 2 條對稱軸！"
        },
        similar: [
          {
            stem: "如圖是四張「長方形」場館標誌卡，請問哪一張標誌卡「剛好只有 2 條對稱軸」？",
            svg: makeFourFlagsSVG([
              { name: "A 標誌", kind: "up_tri_sign" },
              { name: "B 標誌", kind: "rect_circle" },
              { name: "C 標誌", kind: "corner_dot" },
              { name: "D 標誌", kind: "z_bolt" }
            ], false),
            options: [
              { text: "A 標誌", tag: "混淆 1 條與 2 條對稱軸", feedback: "A 標誌三角形尖端朝上，上下對摺無法重合，只有 1 條鉛直對稱軸！" },
              { text: "B 標誌", tag: null, feedback: "火眼金睛！圓形雖有無限多條，但被「長方形外框」限制住，整張卡剛好只有水平、鉛直 2 條對稱軸！" },
              { text: "C 標誌", tag: "忽略偏心圓點破壞對稱性", feedback: "C 標誌紅圓點在右下角，怎麼對摺都無法重疊，有 0 條對稱軸喔！" },
              { text: "D 標誌", tag: "把旋轉對稱誤當成線對稱", feedback: "Z 字形只有旋轉 180° 對稱，沿任何線對摺都會歪掉，有 0 條對稱軸！" }
            ],
            answer: 1,
            explanationSvg: makeFourFlagsSVG([
              { name: "A 標誌", kind: "up_tri_sign", axes: 1 },
              { name: "B 標誌", kind: "rect_circle", axes: 2, isAns: true },
              { name: "C 標誌", kind: "corner_dot", axes: 0 },
              { name: "D 標誌", kind: "z_bolt", axes: 0 }
            ], true),
            explanation: "一句話記住：B 標誌的圓在長方形正中央，受長方形外框限制，剛好有水平與鉛直 2 條對稱軸！"
          },
          {
            stem: "如圖是四個對稱畫法的粗體大寫字母，只看字母本身的形狀，哪一個字母「剛好只有 2 條對稱軸」？",
            svg: makeFourFlagsSVG([
              { name: "字母 A", kind: "letter_A" },
              { name: "字母 H", kind: "letter_H" },
              { name: "字母 N", kind: "letter_N" },
              { name: "字母 F", kind: "letter_F" }
            ], false),
            options: [
              { text: "字母 A", tag: "混淆 1 條與 2 條對稱軸", feedback: "字母 A 只能左右對摺，上下摺尖端會朝下，只有 1 條對稱軸喔！" },
              { text: "字母 H", tag: null, feedback: "太棒了！字母 H 左右對摺和上下對摺都完全重疊，剛好有 2 條對稱軸！" },
              { text: "字母 N", tag: "把旋轉對稱誤當成線對稱", feedback: "字母 N 轉半圈長一樣，但對摺會變成反寫的 И，其實有 0 條對稱軸喔！" },
              { text: "字母 F", tag: "線對稱概念不清", feedback: "字母 F 兩橫全朝右且長短不同，怎麼對摺都無法重疊（0 條）！" }
            ],
            answer: 1,
            explanationSvg: makeFourFlagsSVG([
              { name: "字母 A", kind: "letter_A", axes: 1 },
              { name: "字母 H", kind: "letter_H", axes: 2, isAns: true },
              { name: "字母 N", kind: "letter_N", axes: 0 },
              { name: "字母 F", kind: "letter_F", axes: 0 }
            ], true),
            explanation: "一句話記住：字母 A 有 1 條、N 和 F 有 0 條，只有字母 H 有水平與鉛直 2 條對稱軸！"
          }
        ]
      },

      // ==================== 第 2 題 ====================
      {
        num: 2,
        source: "學力架構仿寫-Q2",
        typeBadge: "🟢 純概念免算",
        concept: "軸對稱與旋轉對稱辨析（平行四邊形無對稱軸）",
        guidingQuestion: "把一般平行四邊形沿著對角線剪成兩個全等三角形，翻面「對摺」時尖角會重疊還是叉開？",
        original: {
          stem: "如圖，圖形甲是正方形，圖形乙是一般的平行四邊形（非長方形也非菱形）。下列關於兩圖形對稱軸個數的敘述，何者正確？",
          svg: makeShapesSymSVG([
            { label: "甲：正方形", shape: "square" },
            { label: "乙：平行四邊形", shape: "parallelogram" }
          ], false),
          options: [
            { text: "甲有 2 條對稱軸，乙沒有對稱軸", tag: "漏算正方形兩條斜對角線對稱軸", feedback: "正方形四邊等長且四角 90°，除了橫、直 2 條，兩條斜對角線也能重疊，共有 4 條喔！" },
            { text: "甲有 2 條對稱軸，乙有 2 條對稱軸", tag: "誤認平行四邊形對角線是對稱軸且漏算正方形", feedback: "正方形有 4 條對稱軸，而一般平行四邊形斜著放怎麼摺都會凸出去（0 條）！" },
            { text: "甲有 4 條對稱軸，乙沒有對稱軸", tag: null, feedback: "觀念滿分！正方形有 4 條對稱軸，一般平行四邊形只有旋轉對稱、沒有任何對稱軸！" },
            { text: "甲有 4 條對稱軸，乙有 2 條對稱軸", tag: "誤以為平行四邊形對角線是對稱軸", feedback: "平行四邊形對角線切出兩個全等三角形，但必須「轉 180°」才能重疊，用「對摺」會叉開喔！" }
          ],
          answer: 2,
          explanationSvg: makeShapesSymSVG([
            { label: "甲：正方形", shape: "square", axisText: "4 條（橫、直＋2對角線）", hi: true },
            { label: "乙：平行四邊形", shape: "parallelogram", axisText: "0 條（對摺尖角會叉開！）", hi: true }
          ], true, "切記：「能轉半圈重疊」≠「能對摺重疊」！", "正方形有 4 條對稱軸，一般平行四邊形有 0 條對稱軸！"),
          explanation: "一句話記住：正方形有 4 條對稱軸，一般平行四邊形對摺會叉開，所以有 0 條對稱軸！"
        },
        similar: [
          {
            stem: "如圖，圖形 A 是長方形（非正方形），圖形 B 是一般的平行四邊形。下列關於對稱軸條數的敘述，何者正確？",
            svg: makeShapesSymSVG([
              { label: "A：長方形", shape: "rect" },
              { label: "B：平行四邊形", shape: "parallelogram" }
            ], false),
            options: [
              { text: "A 有 2 條對稱軸，B 沒有對稱軸", tag: null, feedback: "完全正確！長方形只有水平、鉛直 2 條（對角線摺不起來），平行四邊形是 0 條！" },
              { text: "A 有 4 條對稱軸，B 沒有對稱軸", tag: "誤以為長方形對角線是對稱軸", feedback: "把長方形紙沿斜對角線摺摺看，長邊和短邊會錯開露出來！所以長方形只有 2 條！" },
              { text: "A 有 2 條對稱軸，B 有 2 條對稱軸", tag: "誤以為平行四邊形對角線是對稱軸", feedback: "一般平行四邊形怎麼對摺都會凸出去，完全沒有對稱軸（0 條）喔！" },
              { text: "A 有 4 條對稱軸，B 有 2 條對稱軸", tag: "把對角線全誤當成對稱軸", feedback: "長方形和一般平行四邊形的對角線都不是對稱軸喔！" }
            ],
            answer: 0,
            explanationSvg: makeShapesSymSVG([
              { label: "A：長方形", shape: "rect", axisText: "2 條（切上下左右中點）", hi: true },
              { label: "B：平行四邊形", shape: "parallelogram", axisText: "0 條（沒有對稱軸）", hi: true }
            ], true, "長方形對角線摺不重合、平行四邊形完全無對稱軸", "A 長方形有 2 條，B 一般平行四邊形有 0 條！"),
            explanation: "一句話記住：長方形只有水平與鉛直 2 條對稱軸，一般平行四邊形有 0 條！"
          },
          {
            stem: "如圖，圖形甲是菱形（非正方形），圖形乙是一般的平行四邊形。下列關於對稱軸條數的敘述，何者正確？",
            svg: makeShapesSymSVG([
              { label: "甲：菱形", shape: "rhombus" },
              { label: "乙：平行四邊形", shape: "parallelogram" }
            ], false),
            options: [
              { text: "甲有 4 條對稱軸，乙沒有對稱軸", tag: "混淆菱形與正方形對稱軸數", feedback: "菱形四邊等長但四角不是 90°，只能沿兩條對角線摺（2 條），沒有 4 條喔！" },
              { text: "甲有 2 條對稱軸，乙沒有對稱軸", tag: null, feedback: "答對了！菱形沿兩條對角線對摺都重合（2 條），一般平行四邊形則是 0 條！" },
              { text: "甲有 2 條對稱軸，乙有 2 條對稱軸", tag: "誤以為平行四邊形和菱形一樣有 2 條", feedback: "菱形四邊一樣長所以對角線可對摺，但一般平行四邊形鄰邊不等長，對摺會凸出（0 條）！" },
              { text: "甲沒有對稱軸，乙也沒有對稱軸", tag: "忽略菱形可沿對角線對摺", feedback: "菱形像風箏一樣四邊等長，沿直的跟橫的兩條對角線對摺會完美重疊（2 條）喔！" }
            ],
            answer: 1,
            explanationSvg: makeShapesSymSVG([
              { label: "甲：菱形", shape: "rhombus", axisText: "2 條（沿兩條對角線）", hi: true },
              { label: "乙：平行四邊形", shape: "parallelogram", axisText: "0 條（鄰邊不等長摺不齊）", hi: true }
            ], true, "菱形四邊等長→2 條對角線對稱軸；平行四邊形→0 條", "甲菱形有 2 條，乙一般平行四邊形有 0 條！"),
            explanation: "一句話記住：菱形有 2 條對稱軸（兩條對角線），一般平行四邊形有 0 條！"
          }
        ]
      },

      // ==================== 第 3 題 ====================
      {
        num: 3,
        source: "學力架構仿寫-Q3",
        typeBadge: "🟢 純概念免算",
        concept: "四類四邊形對稱軸結構比較",
        guidingQuestion: "記住四邊形密碼：正方形 4 條、長方形 2 條（切中線）、菱形 2 條（連對角線）、平行四邊形 0 條！",
        original: {
          stem: "如圖，A 是長方形（非正方形）、B 是正方形、C 是菱形（非正方形）、D 是平行四邊形。請問哪兩個圖形「剛好只有 2 條對稱軸」？",
          svg: makeShapesSymSVG([
            { label: "A 長方形", shape: "rect" },
            { label: "B 正方形", shape: "square" },
            { label: "C 菱形", shape: "rhombus" },
            { label: "D 平行四邊形", shape: "parallelogram" }
          ], false),
          options: [
            { text: "A、B", tag: "混淆正方形與長方形對稱軸數", feedback: "B 正方形有 4 條對稱軸，不是只有 2 條喔！" },
            { text: "A、C", tag: null, feedback: "滿分過關！A 長方形（2 條中線）和 C 菱形（2 條對角線）都剛好只有 2 條對稱軸！" },
            { text: "B、D", tag: "四邊形對稱軸數記憶混亂", feedback: "B 正方形有 4 條、D 平行四邊形是 0 條，兩個都不是 2 條喔！" },
            { text: "C、D", tag: "把平行四邊形與菱形混淆", feedback: "C 菱形確實有 2 條，但 D 平行四邊形是 0 條喔！" }
          ],
          answer: 1,
          explanationSvg: makeShapesSymSVG([
            { label: "A 長方形", shape: "rect", axisText: "✅ 2 條", hi: true },
            { label: "B 正方形", shape: "square", axisText: "4 條" },
            { label: "C 菱形", shape: "rhombus", axisText: "✅ 2 條", hi: true },
            { label: "D 平行四邊形", shape: "parallelogram", axisText: "0 條" }
          ], true, "四類四邊形對稱軸大評比", "只有 A（長方形）和 C（菱形）剛好各 2 條對稱軸！"),
          explanation: "一句話記住：長方形（切中線 2 條）和菱形（連對角線 2 條）都剛好只有 2 條對稱軸！"
        },
        similar: [
          {
            stem: "如圖，甲是等腰梯形、乙是菱形（非正方形）、丙是長方形（非正方形）、丁是正方形。請問哪兩個圖形「剛好只有 2 條對稱軸」？",
            svg: makeShapesSymSVG([
              { label: "甲 等腰梯形", shape: "iso_trap" },
              { label: "乙 菱形", shape: "rhombus" },
              { label: "丙 長方形", shape: "rect" },
              { label: "丁 正方形", shape: "square" }
            ], false),
            options: [
              { text: "甲、乙", tag: "誤以為等腰梯形有 2 條對稱軸", feedback: "等腰梯形上底短、下底長，無法上下對摺，只有 1 條鉛直對稱軸喔！" },
              { text: "甲、丙", tag: "誤以為等腰梯形有 2 條對稱軸", feedback: "甲等腰梯形只有 1 條對稱軸，乙菱形和丙長方形才是 2 條喔！" },
              { text: "乙、丙", tag: null, feedback: "完全正確！乙菱形（2 條）與丙長方形（2 條）剛好只有 2 條對稱軸！" },
              { text: "丙、丁", tag: "誤把正方形當成只有 2 條", feedback: "丁正方形共有 4 條對稱軸，不只 2 條喔！" }
            ],
            answer: 2,
            explanationSvg: makeShapesSymSVG([
              { label: "甲 等腰梯形", shape: "iso_trap", axisText: "1 條" },
              { label: "乙 菱形", shape: "rhombus", axisText: "✅ 2 條", hi: true },
              { label: "丙 長方形", shape: "rect", axisText: "✅ 2 條", hi: true },
              { label: "丁 正方形", shape: "square", axisText: "4 條" }
            ], true, "數清每個四邊形的對稱軸條數", "乙（菱形）與丙（長方形）都剛好是 2 條對稱軸！"),
            explanation: "一句話記住：等腰梯形 1 條、正方形 4 條，只有菱形和長方形剛好是 2 條！"
          },
          {
            stem: "如圖，P 是平行四邊形、Q 是菱形（非正方形）、R 是正方形、S 是長方形（非正方形）。請問哪兩個圖形「剛好只有 2 條對稱軸」？",
            svg: makeShapesSymSVG([
              { label: "P 平行四邊形", shape: "parallelogram" },
              { label: "Q 菱形", shape: "rhombus" },
              { label: "R 正方形", shape: "square" },
              { label: "S 長方形", shape: "rect" }
            ], false),
            options: [
              { text: "P、Q", tag: "誤認平行四邊形有 2 條對稱軸", feedback: "P 一般平行四邊形完全沒有對稱軸（0 條）喔！" },
              { text: "Q、R", tag: "混淆正方形對稱軸數", feedback: "R 正方形有 4 條對稱軸，不是 2 條喔！" },
              { text: "R、S", tag: "混淆正方形對稱軸數", feedback: "R 正方形有 4 條，要選 Q 菱形（2 條）和 S 長方形（2 條）！" },
              { text: "Q、S", tag: null, feedback: "太棒了！Q 菱形和 S 長方形都剛好只有 2 條對稱軸！" }
            ],
            answer: 3,
            explanationSvg: makeShapesSymSVG([
              { label: "P 平行四邊形", shape: "parallelogram", axisText: "0 條" },
              { label: "Q 菱形", shape: "rhombus", axisText: "✅ 2 條", hi: true },
              { label: "R 正方形", shape: "square", axisText: "4 條" },
              { label: "S 長方形", shape: "rect", axisText: "✅ 2 條", hi: true }
            ], true, "鎖定 2 條對稱軸的雙胞胎：菱形＋長方形", "Q（菱形）與 S（長方形）都剛好有 2 條對稱軸！"),
            explanation: "一句話記住：四邊形中剛好 2 條對稱軸的就是「長方形」與「菱形」（Q、S）！"
          }
        ]
      },

      // ==================== 第 4 題 ====================
      {
        num: 4,
        source: "學力架構仿寫-Q4",
        typeBadge: "🔵 概念＋簡算",
        concept: "對稱軸平分周長（半周長求半底）",
        guidingQuestion: "對稱軸把整個三角形的周長完美分成左右兩半！先把周長除以 2，再減掉斜邊，就絕不會漏除以 2！",
        original: {
          stem: "如圖是一個線對稱三角形 ABC，虛線 AD 是對稱軸（D 在邊 BC 上）。已知三角形 ABC 的周長是 56 公分，線段 AC 長 18 公分，請問線段 BD 長多少公分？",
          svg: makeSymTriPerimSVG("A", "B", "C", "D", 56, 18, false),
          options: [
            { text: "9 公分", tag: "誤將斜邊長除以 2 當成答案", feedback: "9 公分是把 AC（18）除以 2，不對喔！要用半周長 28 減掉斜邊 18！" },
            { text: "10 公分", tag: null, feedback: "秒殺絕技！半周長 56÷2＝28，線段 AB＝AC＝18，所以半底 BD＝28−18＝10 公分！" },
            { text: "18 公分", tag: "誤把對稱邊長直接當成所求半底", feedback: "18 公分是左邊斜邊 AB 的長度，題目問的是下面半底 BD 的長度喔！" },
            { text: "20 公分", tag: "算出全底 BC 忘了除以 2 求半底 BD", feedback: "56−18×2＝20 是整條底邊 BC，BD 只有它的一半（20÷2＝10 公分）喔！" }
          ],
          answer: 1,
          explanationSvg: makeSymTriPerimSVG("A", "B", "C", "D", 56, 18, true),
          explanation: "一句話記住：對稱軸把周長平分成兩半（56÷2＝28），扣掉斜邊 18 就直接得半底 BD＝10 公分！"
        },
        similar: [
          {
            stem: "如圖是一個線對稱三角形 PQR，虛線 PM 是對稱軸（M 在邊 QR 上）。已知周長是 72 公分，線段 PR 長 25 公分，請問線段 QM 長多少公分？",
            svg: makeSymTriPerimSVG("P", "Q", "R", "M", 72, 25, false),
            options: [
              { text: "11 公分", tag: null, feedback: "太厲害了！左半邊周長＝72÷2＝36，扣掉 PQ＝25 得半底 QM＝11 公分！" },
              { text: "12 公分", tag: "減法計算失誤", feedback: "半周長 72÷2＝36，36−25＝11 公分，再檢查一下減法喔！" },
              { text: "22 公分", tag: "算出全底 QR 忘了除以 2 求半底 QM", feedback: "22 公分是整條底邊 QR，題目只問一半的 QM＝22÷2＝11 公分！" },
              { text: "25 公分", tag: "誤把對稱邊 PQ 當成 QM", feedback: "25 公分是斜邊 PQ，不是下面的半底 QM 喔！" }
            ],
            answer: 0,
            explanationSvg: makeSymTriPerimSVG("P", "Q", "R", "M", 72, 25, true),
            explanation: "一句話記住：半周長 72÷2＝36，減去對稱斜邊 25 得半底 QM＝11 公分！"
          },
          {
            stem: "如圖是一個線對稱三角形 DEF，虛線 DH 是對稱軸（H 在邊 EF 上）。已知周長是 48 公分，線段 DF 長 15 公分，請問線段 EH 長多少公分？",
            svg: makeSymTriPerimSVG("D", "E", "F", "H", 48, 15, false),
            options: [
              { text: "8 公分", tag: "減法計算失誤", feedback: "半周長 48÷2＝24，24−15＝9 公分，不是 8 公分喔！" },
              { text: "9 公分", tag: null, feedback: "完全正確！左半邊周長 48÷2＝24，扣掉 DE＝15 得半底 EH＝9 公分！" },
              { text: "15 公分", tag: "誤把對稱邊 DE 當成 EH", feedback: "15 公分是左斜邊 DE 的長度，題目問的是半底 EH 喔！" },
              { text: "18 公分", tag: "算出全底 EF 忘了除以 2 求半底 EH", feedback: "48−15×2＝18 是整條底邊 EF，EH 只有一半＝9 公分！" }
            ],
            answer: 1,
            explanationSvg: makeSymTriPerimSVG("D", "E", "F", "H", 48, 15, true),
            explanation: "一句話記住：半周長 48÷2＝24 扣掉斜邊 15，立刻得半底 EH＝9 公分！"
          }
        ]
      },

      // ==================== 第 5 題 ====================
      {
        num: 5,
        source: "學力架構仿寫-Q5",
        typeBadge: "🟢 純概念免算",
        concept: "線對稱平分等腰梯形內角和（一上一下＝180°）",
        guidingQuestion: "四邊形內角和 360°，對稱軸把左右分成一模一樣的兩半，所以單側「一上一下兩角合起來」一定是幾度？",
        original: {
          stem: "如圖是一個以虛線 L 為對稱軸的線對稱等腰梯形，已知左下角 ∠ㄆ ＝ 62°，請問右上角 ∠ㄈ 是多少度？",
          svg: makeSymTrapAngleSVG("BL", "∠ㄆ", 62, "TR", "∠ㄈ", false),
          options: [
            { text: "62 度", tag: "把對角誤當成對稱角", feedback: "∠ㄆ 的對稱角是「右下角」（62°），右上角 ∠ㄈ 是張開大大的鈍角喔！" },
            { text: "118 度", tag: null, feedback: "心算秒殺！上底一角＋下底一角＝180°，所以 ∠ㄈ＝180°−62°＝118°！" },
            { text: "128 度", tag: "180° 減法退位失誤", feedback: "180°−62°＝118°，用 118＋62＝180 驗算就不會退位錯囉！" },
            { text: "298 度", tag: "誤用 360° 直接減單一內角", feedback: "360° 是四個角的總和，只扣一個 62° 還剩三個角喔！應該用 180°−62°＝118°！" }
          ],
          answer: 1,
          explanationSvg: makeSymTrapAngleSVG("BL", "∠ㄆ", 62, "TR", "∠ㄈ", true),
          explanation: "一句話記住：線對稱等腰梯形「上底一角＋下底一角＝180°」，故 ∠ㄈ＝180°−62°＝118°！"
        },
        similar: [
          {
            stem: "如圖是一個以虛線 L 為對稱軸的線對稱等腰梯形，已知右下角 ∠乙 ＝ 48°，請問左上角 ∠甲 是多少度？",
            svg: makeSymTrapAngleSVG("BR", "∠乙", 48, "TL", "∠甲", false),
            options: [
              { text: "48 度", tag: "把對角誤當成對稱角", feedback: "48° 是左下角（∠乙的對稱角），左上角 ∠甲 是大鈍角喔！" },
              { text: "122 度", tag: "180° 減法退位失誤", feedback: "180°−48°＝132°，再檢查一下 132＋48＝180 喔！" },
              { text: "132 度", tag: null, feedback: "完全正確！左右對稱平分 360°，上角＋下角＝180° → ∠甲＝180°−48°＝132°！" },
              { text: "312 度", tag: "誤用 360° 直接減單一內角", feedback: "要用半邊的 180° 去減 48°，不能用整圈 360° 去減喔！" }
            ],
            answer: 2,
            explanationSvg: makeSymTrapAngleSVG("BR", "∠乙", 48, "TL", "∠甲", true),
            explanation: "一句話記住：對稱等腰梯形一上一下合 180°，所以 ∠甲＝180°−48°＝132°！"
          },
          {
            stem: "如圖是一個以虛線 L 為對稱軸的線對稱等腰梯形，已知左下角 ∠A ＝ 74°，請問右上角 ∠B 是多少度？",
            svg: makeSymTrapAngleSVG("BL", "∠A", 74, "TR", "∠B", false),
            options: [
              { text: "74 度", tag: "把對角誤當成對稱角", feedback: "右下角才是 ∠A 的對稱角（74°），右上角 ∠B 要跟它互補成 180°！" },
              { text: "96 度", tag: "180° 減法退位失誤", feedback: "180°−74°＝106°，差了 10° 喔！用 106＋74＝180 驗算最保險！" },
              { text: "106 度", tag: null, feedback: "太棒了！上底角＋下底角＝180°，故 ∠B＝180°−74°＝106°！" },
              { text: "286 度", tag: "誤用 360° 直接減單一內角", feedback: "梯形內角不可能 286° 喔！記得是一上一下合起來 180°！" }
            ],
            answer: 2,
            explanationSvg: makeSymTrapAngleSVG("BL", "∠A", 74, "TR", "∠B", true),
            explanation: "一句話記住：線對稱等腰梯形上底角＋下底角＝180°，故 ∠B＝180°−74°＝106°！"
          }
        ]
      },

      // ==================== 第 6 題 ====================
      {
        num: 6,
        source: "學力架構仿寫-Q6",
        typeBadge: "🟢 純概念免算",
        concept: "反例破除「所有／一定」迷思",
        guidingQuestion: "題目出現「所有、一定」時，馬上在腦中找一個「反例」打敗它！",
        original: {
          stem: "下列關於線對稱圖形與對稱軸的敘述，哪一個是「正確」的？",
          options: [
            { text: "長方形的兩條對角線都是長方形的對稱軸", tag: "誤以為長方形對角線是對稱軸", feedback: "沿長方形斜對角線對摺，長邊和短邊會錯開凸出去，所以對角線不是對稱軸！" },
            { text: "所有三角形都至少有 1 條對稱軸", tag: "把等腰三角形特例當成所有三角形通則", feedback: "三條邊都不一樣長的普通三角形，一條對稱軸也沒有（0 條）喔！" },
            { text: "圓形有無限多條對稱軸，而且每一條都通過圓心", tag: null, feedback: "滿分過關！圓形的每一條直徑都能把圓摺成完全重疊的兩個半圓，共有無限多條！" },
            { text: "所有梯形都一定有 1 條對稱軸", tag: "把等腰梯形特例當成所有梯形通則", feedback: "只有「等腰梯形」才有 1 條對稱軸，直角梯形或一般梯形有 0 條喔！" }
          ],
          answer: 2,
          explanationSvg: S.table("用「找反例」逐一破解每個選項！", ["敘述", "反例或理由", "對錯"], [
            ["長方形對角線是對稱軸", "斜摺長邊對不到短邊", "❌ 錯"],
            ["所有三角形至少 1 條", "三邊不等長三角形＝0 條", "❌ 錯"],
            ["圓形有無限多條且過圓心", "每一條直徑都能完美重疊", "✅ 正確！"],
            ["所有梯形一定有 1 條", "直角梯形＝0 條", "❌ 錯"]
          ], 2, "遇到「所有／一定」立刻舉反例，圓形所有直徑皆對稱軸才正確！"),
          explanation: "一句話記住：普通三角形和直角梯形都沒有對稱軸，只有圓形有無限多條通過圓心的對稱軸！"
        },
        similar: [
          {
            stem: "下列關於四邊形線對稱性質的敘述，哪一個是「正確」的？",
            options: [
              { text: "所有平行四邊形都有 2 條對稱軸", tag: "誤以為平行四邊形有對稱軸", feedback: "一般平行四邊形（非長方形非菱形）其實是 0 條對稱軸喔！" },
              { text: "菱形的兩條對角線都是它的對稱軸", tag: null, feedback: "完全正確！菱形四邊等長，沿兩條互相垂直的對角線對摺都會完全重疊！" },
              { text: "長方形和正方形一樣，都有 4 條對稱軸", tag: "混淆長方形與正方形對稱軸數", feedback: "長方形只有 2 條對稱軸（斜對角線摺不齊），正方形才有 4 條喔！" },
              { text: "直角梯形有 1 條對稱軸", tag: "把等腰梯形性質誤套給直角梯形", feedback: "直角梯形左邊直直的、右邊斜斜的，怎麼對摺都無法重疊（0 條）！" }
            ],
            answer: 1,
            explanationSvg: S.table("四邊形線對稱性質快速檢核表", ["四邊形", "對稱軸特徵", "結果"], [
              ["一般平行四邊形", "0 條對稱軸（只有旋轉對稱）", "❌ 錯"],
              ["菱形", "2 條對角線皆可完美對摺", "✅ 正確！"],
              ["長方形", "只有 2 條（不含對角線）", "❌ 錯"],
              ["直角梯形", "左右不對稱＝0 條", "❌ 錯"]
            ], 1, "菱形的兩條對角線都是對稱軸，其他三個敘述都有反例！"),
            explanation: "一句話記住：菱形四邊等長，兩條對角線都是它的對稱軸！"
          },
          {
            stem: "關於常見平面圖形的對稱軸，下列哪一個敘述是「錯誤」的？",
            options: [
              { text: "正三角形有 3 條對稱軸", tag: "正多邊形對稱軸數記憶不清", feedback: "正 n 邊形就有 n 條對稱軸，正三角形確實有 3 條喔！" },
              { text: "等腰三角形至少有 1 條對稱軸", tag: "忽略等腰三角形頂角對稱軸", feedback: "一般等腰三角形有 1 條，若剛好三邊相等（正三角形）則有 3 條，確實至少 1 條！" },
              { text: "圓形的每一條直徑都是它的對稱軸", tag: "圓形對稱軸概念不清", feedback: "通過圓心的直徑把圓分成兩個對稱半圓，這是正確的喔！" },
              { text: "一般平行四邊形的對角線是它的對稱軸", tag: null, feedback: "抓到經典陷阱！一般平行四邊形沿對角線對摺時尖角會叉開，它有 0 條對稱軸！" }
            ],
            answer: 3,
            explanationSvg: S.table("找出唯一「錯誤」的敘述！", ["敘述", "檢驗結果", "判斷"], [
              ["正三角形有 3 條對稱軸", "正 3 邊形 → 3 條", "✓ 正確"],
              ["等腰三角形至少 1 條", "一般等腰 1 條、正三角 3 條", "✓ 正確"],
              ["圓的每條直徑都是對稱軸", "無限多條，全通過圓心", "✓ 正確"],
              ["一般平行四邊形對角線是軸", "對摺會凸出叉開（0 條）！", "❌ 錯誤！"]
            ], 3, "「切出兩個全等三角形」不代表對摺會重疊，平行四邊形沒有對稱軸！"),
            explanation: "一句話記住：一般平行四邊形的對角線只能「旋轉重疊」不能「對摺重疊」，不是對稱軸！"
          }
        ]
      },

      // ==================== 第 7 題 ====================
      {
        num: 7,
        source: "學力架構仿寫-Q7",
        typeBadge: "🟢 純概念免算",
        concept: "正多邊形邊數＝對稱軸數與排序比較",
        guidingQuestion: "正多邊形只要數「有幾條邊」就有幾條對稱軸！先把四個圖形的條數寫出來再排序！",
        original: {
          stem: "甲是正八邊形、乙是正方形、丙是正三角形、丁是等腰梯形。將這四個圖形的對稱軸條數「由多到少」排列，下列何者正確？",
          options: [
            { text: "甲 ＞ 乙 ＞ 丙 ＞ 丁", tag: null, feedback: "秒排成功！正八邊形(8) ＞ 正方形(4) ＞ 正三角形(3) ＞ 等腰梯形(1)！" },
            { text: "甲 ＞ 丙 ＞ 乙 ＞ 丁", tag: "誤以為正方形只有 2 條對稱軸", feedback: "正方形是正四邊形有 4 條對稱軸，比正三角形（3 條）多喔！" },
            { text: "乙 ＞ 甲 ＞ 丙 ＞ 丁", tag: "忘記正 n 邊形有 n 條對稱軸", feedback: "正八邊形有 8 條對稱軸，比正方形（4 條）多了一倍喔！" },
            { text: "甲 ＞ 乙 ＞ 丁 ＞ 丙", tag: "高估等腰梯形對稱軸數", feedback: "等腰梯形只有 1 條對稱軸，比正三角形（3 條）少喔！" }
          ],
          answer: 0,
          explanationSvg: S.table("口訣：正 n 邊形剛好就有 n 條對稱軸！", ["代號", "圖形名稱", "對稱軸條數", "名次"], [
            ["甲", "正八邊形", "8 條", "第 1 名"],
            ["乙", "正方形（正四邊形）", "4 條", "第 2 名"],
            ["丙", "正三角形", "3 條", "第 3 名"],
            ["丁", "等腰梯形", "1 條", "第 4 名"]
          ], 0, "由多到少：甲(8) ＞ 乙(4) ＞ 丙(3) ＞ 丁(1)！"),
          explanation: "一句話記住：正八邊形 8 條 ＞ 正方形 4 條 ＞ 正三角形 3 條 ＞ 等腰梯形 1 條！"
        },
        similar: [
          {
            stem: "A 是長方形（非正方形）、B 是正六邊形、C 是正方形、D 是等腰直角三角形。將這四個圖形的對稱軸條數「由多到少」排列，何者正確？",
            options: [
              { text: "B ＞ A ＞ C ＞ D", tag: "混淆長方形與正方形對稱軸數", feedback: "C 正方形有 4 條、A 長方形只有 2 條，所以 C ＞ A 喔！" },
              { text: "B ＞ C ＞ A ＞ D", tag: null, feedback: "完全正確！正六邊形(6) ＞ 正方形(4) ＞ 長方形(2) ＞ 等腰直角三角形(1)！" },
              { text: "B ＞ C ＞ D ＞ A", tag: "誤把等腰直角三角形當成正三角形（3 條）", feedback: "等腰直角三角形斜邊比較長，不是正三角形，所以只有 1 條對稱軸喔！" },
              { text: "C ＞ B ＞ A ＞ D", tag: "忘記正六邊形有 6 條對稱軸", feedback: "正六邊形有 6 條對稱軸，比正方形（4 條）更多喔！" }
            ],
            answer: 1,
            explanationSvg: S.table("逐一標出四個圖形的對稱軸條數", ["代號", "圖形名稱", "對稱軸條數", "名次"], [
              ["B", "正六邊形", "6 條", "第 1 名"],
              ["C", "正方形", "4 條", "第 2 名"],
              ["A", "長方形", "2 條", "第 3 名"],
              ["D", "等腰直角三角形", "1 條（非正三角！）", "第 4 名"]
            ], 0, "由多到少：B(6) ＞ C(4) ＞ A(2) ＞ D(1)！"),
            explanation: "一句話記住：正六邊形 6 ＞ 正方形 4 ＞ 長方形 2 ＞ 等腰直角三角形 1！"
          },
          {
            stem: "甲是正五邊形、乙是菱形（非正方形）、丙是正三角形、丁是平行四邊形（非長方形也非菱形）。將對稱軸條數「由多到少」排列，何者正確？",
            options: [
              { text: "甲 ＞ 乙 ＞ 丙 ＞ 丁", tag: "誤把菱形當成 4 條對稱軸", feedback: "乙菱形（非正方形）只有 2 條對稱軸，比丙正三角形（3 條）少喔！" },
              { text: "甲 ＞ 丙 ＞ 乙 ＞ 丁", tag: null, feedback: "太棒了！正五邊形(5) ＞ 正三角形(3) ＞ 菱形(2) ＞ 平行四邊形(0)！" },
              { text: "丙 ＞ 甲 ＞ 乙 ＞ 丁", tag: "忘記正五邊形有 5 條對稱軸", feedback: "正五邊形有 5 條對稱軸，比正三角形（3 條）多喔！" },
              { text: "甲 ＞ 丙 ＞ 丁 ＞ 乙", tag: "誤以為平行四邊形比菱形多對稱軸", feedback: "一般平行四邊形是 0 條，菱形是 2 條，所以乙 ＞ 丁喔！" }
            ],
            answer: 1,
            explanationSvg: S.table("正多邊形看邊數，菱形 2 條、平行四邊形 0 條", ["代號", "圖形名稱", "對稱軸條數", "名次"], [
              ["甲", "正五邊形", "5 條", "第 1 名"],
              ["丙", "正三角形", "3 條", "第 2 名"],
              ["乙", "菱形（非正方形）", "2 條", "第 3 名"],
              ["丁", "平行四邊形", "0 條", "第 4 名"]
            ], 0, "由多到少：甲(5) ＞ 丙(3) ＞ 乙(2) ＞ 丁(0)！"),
            explanation: "一句話記住：正五邊形 5 ＞ 正三角形 3 ＞ 菱形 2 ＞ 一般平行四邊形 0！"
          }
        ]
      },

      // ==================== 第 8 題 ====================
      {
        num: 8,
        source: "學力架構仿寫-Q8",
        typeBadge: "🟢 純概念免算",
        concept: "對稱軸與對稱點連線垂直平分性質",
        guidingQuestion: "對稱點連線一定「垂直且被對稱軸平分」！至於對稱軸有沒有一定要經過頂點，想想看長方形就知道了！",
        original: {
          stem: "在一個線對稱圖形中，點 P 和點 Q 是一組對稱點，直線 L 是對稱軸。請問下列敘述何者「錯誤」？",
          options: [
            { text: "線段 PQ 和對稱軸 L 互相垂直", tag: "忘記對稱點連線必垂直對稱軸", feedback: "對稱點連線一定和對稱軸互相垂直，這是線對稱的鐵律喔！" },
            { text: "點 P 到對稱軸 L 的距離，等於點 Q 到對稱軸 L 的距離", tag: "忘記對稱軸平分對稱點連線", feedback: "對摺後 P 和 Q 會重疊，所以兩點到對稱軸的距離一定相等喔！" },
            { text: "如果線段 PQ 長 18 公分，則點 P 到對稱軸 L 的距離是 9 公分", tag: "對稱點距離平分計算不清", feedback: "對稱軸正好切在線段 PQ 正中間，18÷2＝9 公分，這個敘述是正確的！" },
            { text: "對稱軸 L 一定會通過圖形的某一個頂點", tag: null, feedback: "反例秒殺！想想「長方形」的 2 條對稱軸，都切在邊的中點上，半個頂點都沒碰到！" }
          ],
          answer: 3,
          explanationSvg: expSymPointPropSVG("對稱軸 L 必垂直平分對稱點連線 PQ（但不必過頂點！）", "P", "Q", "9 公分", "18 公分", "反例：長方形的兩條對稱軸完全沒有通過任何頂點！"),
          explanation: "一句話記住：對稱軸一定垂直平分對稱點連線，但像長方形的對稱軸就完全不通過頂點！"
        },
        similar: [
          {
            stem: "在一個線對稱圖形中，點 M 和點 N 是一組對稱點，直線 L 是對稱軸。已知點 M 到對稱軸 L 的距離是 6 公分，請問下列敘述何者「正確」？",
            options: [
              { text: "線段 MN 長 6 公分", tag: "忘記將單側距離乘以 2 得對稱點距", feedback: "M 到 L 是 6 公分，L 到 N 也是 6 公分，整段 MN 應該是 6×2＝12 公分喔！" },
              { text: "線段 MN 長 12 公分，而且和對稱軸 L 互相垂直", tag: null, feedback: "完全正確！M、N 到 L 各 6 公分合起來 12 公分，且連線 MN 必與 L 互相垂直！" },
              { text: "線段 MN 和對稱軸 L 互相平行", tag: "混淆垂直與平行關係", feedback: "對稱點連線 MN 會橫跨對稱軸 L 並形成 90° 直角，是「垂直」不是平行喔！" },
              { text: "點 N 到對稱軸 L 的距離可能是 3 公分", tag: "忽略對稱點到對稱軸等距", feedback: "點 N 和點 M 是對稱點，對摺後重疊，所以到對稱軸的距離必定都是 6 公分！" }
            ],
            answer: 1,
            explanationSvg: expSymPointPropSVG("M 到 L 與 N 到 L 等長，且連線 MN ⊥ L", "M", "N", "6 公分", "12 公分", "MN ＝ 6 ＋ 6 ＝ 12 公分，且線段 MN 垂直對稱軸 L！"),
            explanation: "一句話記住：對稱點到對稱軸各 6 公分，所以連線 MN 長 12 公分且與對稱軸垂直！"
          },
          {
            stem: "在一個線對稱圖形中，線段 AB 和線段 CD 是對稱邊，點 A 的對稱點是點 C，直線 L 是對稱軸。請問下列敘述何者「錯誤」？",
            options: [
              { text: "線段 AB 和線段 CD 一樣長", tag: "忘記對稱邊必等長", feedback: "對摺後對稱邊會完全重合，所以一定一樣長喔！" },
              { text: "線段 AC 會被對稱軸 L 垂直平分", tag: "忘記對稱點連線垂直平分性質", feedback: "A 和 C 是一組對稱點，連線 AC 一定會被對稱軸 L 垂直平分！" },
              { text: "點 A 到直線 L 的距離等於點 C 到直線 L 的距離", tag: "忘記對稱點到對稱軸等距", feedback: "對稱點到對稱軸的距離永遠相等，這是正確的敘述！" },
              { text: "對稱軸 L 一定和線段 AC 互相平行", tag: null, feedback: "抓到錯誤！對稱軸 L 和對稱點連線 AC 是互相「垂直」（成 90°），絕不是平行！" }
            ],
            answer: 3,
            explanationSvg: expSymPointPropSVG("對稱點 A、C 的連線與對稱軸 L 互相「垂直」！", "A", "C", "距離相等", "被 L 垂直平分", "線段 AC 與對稱軸 L 成 90° 垂直，絕不是平行！"),
            explanation: "一句話記住：對稱點連線與對稱軸永遠互相「垂直」並平分，絕不是平行！"
          }
        ]
      },

      // ==================== 第 9 題 ====================
      {
        num: 9,
        source: "學力架構仿寫-Q9",
        typeBadge: "🔵 概念＋簡算",
        concept: "對稱軸平分五邊形周長（求全底長）",
        guidingQuestion: "先用半周長減掉右邊的屋頂與牆壁，求出的是「半底」喔！看清楚題目問的是整條底邊 CD，別忘記乘以 2！",
        original: {
          stem: "如圖是一個以虛線 L 為對稱軸的線對稱五邊形小木屋。已知屋頂斜邊長 15 公分、牆壁高 12 公分，且整個五邊形的周長是 70 公分，請問底部寬度（點 C 到點 D 的距離）是多少公分？",
          svg: makeSymHousePerimSVG(15, 12, 70, false),
          options: [
            { text: "8 公分", tag: "算出半底忘了乘以 2 求整條底邊 CD", feedback: "35−15−12＝8 公分只是「一半的底邊」喔！整條 CD 要 8×2＝16 公分！" },
            { text: "16 公分", tag: null, feedback: "完美解題！半周長 70÷2＝35，半底＝35−15−12＝8，全底 CD＝8×2＝16 公分！" },
            { text: "27 公分", tag: "只將屋頂與牆壁相加當成答案", feedback: "15＋12＝27 是右半邊的屋頂加牆壁，還要用半周長 35 去減，再乘 2 喔！" },
            { text: "43 公分", tag: "只扣掉一側的屋頂與牆壁（漏扣對稱側）", feedback: "70−15−12＝43 忘了五邊形左右兩邊各有一條 15 公分和 12 公分喔！" }
          ],
          answer: 1,
          explanationSvg: makeSymHousePerimSVG(15, 12, 70, true),
          explanation: "一句話記住：半周長 35 扣掉屋頂 15 和牆壁 12 得半底 8，再乘以 2 得全底 CD＝16 公分！"
        },
        similar: [
          {
            stem: "如圖是一個以虛線 L 為對稱軸的線對稱五邊形帳篷。已知帳篷斜頂長 14 公分、兩側牆壁高 9 公分，且整個五邊形的周長是 60 公分，請問底邊 CD 的全長是多少公分？",
            svg: makeSymHousePerimSVG(14, 9, 60, false),
            options: [
              { text: "7 公分", tag: "算出半底忘了乘以 2 求整條底邊 CD", feedback: "30−14−9＝7 公分只有一半喔！整條 CD 要再乘以 2 ＝ 14 公分！" },
              { text: "14 公分", tag: null, feedback: "答對了！半周長 60÷2＝30，半底＝30−14−9＝7，全底 CD＝7×2＝14 公分！" },
              { text: "23 公分", tag: "只將已知兩邊相加", feedback: "14＋9＝23 是單側斜頂加牆壁，要用半周長 30 扣掉再乘以 2 喔！" },
              { text: "37 公分", tag: "只扣掉一側邊長（漏扣對稱側）", feedback: "帳篷左右兩邊各有斜頂 14 和牆壁 9，共要扣掉 23×2＝46 公分！" }
            ],
            answer: 1,
            explanationSvg: makeSymHousePerimSVG(14, 9, 60, true),
            explanation: "一句話記住：半周長 30 減 14 再減 9 得半底 7，整條底邊 CD＝7×2＝14 公分！"
          },
          {
            stem: "如圖是一個以虛線 L 為對稱軸的線對稱五邊形穀倉。已知屋頂斜邊長 17 公分、牆壁高 11 公分，且整個五邊形的周長是 76 公分，請問底邊 CD 長多少公分？",
            svg: makeSymHousePerimSVG(17, 11, 76, false),
            options: [
              { text: "10 公分", tag: "算出半底忘了乘以 2 求整條底邊 CD", feedback: "38−17−11＝10 公分是半底，題目問整條 CD，要 10×2＝20 公分喔！" },
              { text: "20 公分", tag: null, feedback: "太棒了！半周長 76÷2＝38，半底＝38−17−11＝10，全底 CD＝20 公分！" },
              { text: "28 公分", tag: "只將已知兩邊相加", feedback: "17＋11＝28 是右半邊兩條已知邊，不是底邊 CD 喔！" },
              { text: "48 公分", tag: "只扣掉一側邊長（漏扣對稱側）", feedback: "左右兩邊共有兩條 17 與兩條 11（合 56），76−56＝20 公分！" }
            ],
            answer: 1,
            explanationSvg: makeSymHousePerimSVG(17, 11, 76, true),
            explanation: "一句話記住：半周長 38 減 17 和 11 得半底 10，全底 CD＝10×2＝20 公分！"
          }
        ]
      },

      // ==================== 第 10 題 ====================
      {
        num: 10,
        source: "學力架構仿寫-Q10",
        typeBadge: "🟢 純概念免算",
        concept: "線對稱等腰梯形由上底鈍角推下底銳角",
        guidingQuestion: "先用眼睛看：已知的上角張開大大的（鈍角），要求的下角是尖尖的（銳角），而且一上一下相加剛好 180°！",
        original: {
          stem: "如圖是一個以虛線 L 為對稱軸的線對稱等腰梯形，已知左上角 ∠甲 ＝ 122°，請問右下角 ∠乙 是多少度？",
          svg: makeSymTrapAngleSVG("TL", "∠甲", 122, "BR", "∠乙", false),
          options: [
            { text: "58°", tag: null, feedback: "心算滿分！線對稱等腰梯形上底角＋下底角＝180°，所以 ∠乙＝180°−122°＝58°！" },
            { text: "68°", tag: "180° 減法退位失誤", feedback: "122°＋68°＝190° 超過 180° 囉！180°−122°＝58° 才對！" },
            { text: "122°", tag: "把對角誤當成對稱角", feedback: "右上角才是 ∠甲 的對稱角（122°），右下角 ∠乙是尖尖的銳角，直接淘汰 122°！" },
            { text: "138°", tag: "忽略圖形鈍銳角特徵與互補關係", feedback: "光看圖就知道 ∠乙 小於 90° 是銳角，絕不可能是 138° 喔！" }
          ],
          answer: 0,
          explanationSvg: makeSymTrapAngleSVG("TL", "∠甲", 122, "BR", "∠乙", true),
          explanation: "一句話記住：對稱等腰梯形上底角＋下底角＝180°，故 ∠乙＝180°−122°＝58°！"
        },
        similar: [
          {
            stem: "如圖是一個以虛線 L 為對稱軸的線對稱等腰梯形，已知右上角 ∠P ＝ 108°，請問左下角 ∠Q 是多少度？",
            svg: makeSymTrapAngleSVG("TR", "∠P", 108, "BL", "∠Q", false),
            options: [
              { text: "62°", tag: "180° 減法退位失誤", feedback: "108°＋62°＝170° 少了 10° 喔！180°−108°＝72° 才剛好 180°！" },
              { text: "72°", tag: null, feedback: "完全正確！180°−108°＝72°（驗算：108＋72＝180）！" },
              { text: "108°", tag: "把對角誤當成對稱角", feedback: "108° 是左上角（∠P 的對稱角），左下角 ∠Q 是銳角喔！" },
              { text: "144°", tag: "忽略圖形鈍銳角特徵", feedback: "∠Q 明顯是小於 90° 的銳角，直接淘汰大於 90° 的選項！" }
            ],
            answer: 1,
            explanationSvg: makeSymTrapAngleSVG("TR", "∠P", 108, "BL", "∠Q", true),
            explanation: "一句話記住：上底角 108° 配下底角 ∠Q 合起來 180°，所以 ∠Q＝72°！"
          },
          {
            stem: "如圖是一個以虛線 L 為對稱軸的線對稱等腰梯形，已知左上角 ∠1 ＝ 134°，請問右下角 ∠2 是多少度？",
            svg: makeSymTrapAngleSVG("TL", "∠1", 134, "BR", "∠2", false),
            options: [
              { text: "46°", tag: null, feedback: "太棒了！一上一下互補成 180° → ∠2＝180°−134°＝46°！" },
              { text: "56°", tag: "180° 減法退位失誤", feedback: "134°＋56°＝190° 多了 10° 喔！180°−134°＝46° 才對！" },
              { text: "134°", tag: "把對角誤當成對稱角", feedback: "右上角才是 ∠1 的對稱角（134°），右下角 ∠2 是尖銳角喔！" },
              { text: "146°", tag: "忽略圖形鈍銳角特徵", feedback: "∠2 一眼看就是小於 90° 的銳角，絕不可能是 146°！" }
            ],
            answer: 0,
            explanationSvg: makeSymTrapAngleSVG("TL", "∠1", 134, "BR", "∠2", true),
            explanation: "一句話記住：對稱等腰梯形一上一下合 180°，所以 ∠2＝180°−134°＝46°！"
          }
        ]
      }
    ]
  };
})();
