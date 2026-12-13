// =========================================================================
// 第 13 回：第 9 單元(下) 等底等高切割與反推面積（學力架構・全新改數原創題庫＋圖表破題版）
// 10 題同架構改數主體題 ＋ 20 題變式類似題 ＝ 30 題（每題附專屬 SVG 圖解與選項迷思標籤）
// =========================================================================
(function () {
  var S = window.MATH_SVG;

  // Q1 題目圖：底邊 n 等分三角形，塗色右側 (n-1) 塊（△ADC）
  function svgSplitTri(parts) {
    var xL = 70, xR = 390, yB = 152, ax = 195, ay = 34;
    var step = (xR - xL) / parts;
    var dx = xL + step; // D 點是左邊第 1 個等分點
    var labels = parts === 3 ? ["B", "D", "E", "C"] : ["B", "D", "E", "F", "C"];
    var lines = "";
    var ticks = "";
    var ptsText = "";
    for (var i = 0; i <= parts; i++) {
      var px = xL + i * step;
      if (i > 0 && i < parts) {
        lines += '<line x1="' + ax + '" y1="' + ay + '" x2="' + px.toFixed(1) + '" y2="' + yB + '" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="' + (i === 1 ? "" : "5 3") + '"/>';
      }
      ptsText += '<text x="' + px.toFixed(1) + '" y="' + (yB + 22) + '" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">' + labels[i] + '</text>';
      if (i < parts) {
        var mx = px + step / 2;
        ticks += '<line x1="' + (mx - 3).toFixed(1) + '" y1="' + (yB - 5) + '" x2="' + (mx + 3).toFixed(1) + '" y2="' + (yB + 5) + '" stroke="#dc2626" stroke-width="2.2"/>';
      }
    }
    return (
      '<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      '<polygon points="' + ax + ',' + ay + ' ' + dx.toFixed(1) + ',' + yB + ' ' + xR + ',' + yB + '" fill="#bfdbfe" fill-opacity="0.72"/>' +
      '<polygon points="' + ax + ',' + ay + ' ' + xL + ',' + yB + ' ' + xR + ',' + yB + '" fill="none" stroke="#1d4ed8" stroke-width="2.6"/>' +
      lines + ticks + ptsText +
      '<text x="' + ax + '" y="' + (ay - 9) + '" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">A</text>' +
      '<text x="310" y="114" text-anchor="middle" font-size="13" font-weight="900" fill="#1e3a8a">△ADC（塗色）</text>' +
      '</svg>'
    );
  }

  // Q2 / Q9 題目圖：直角三角形與斜邊上的高
  function svgRightTriAlt(leg1, leg2, hyp, altLbl, withVerts) {
    // 直角在頂部 A(180, 42)，B(70, 148)，C(385, 148)，垂足 D(180, 148)
    // 檢查幾何：(180-70)=110, (385-180)=205; 110*205=22550, sqrt(22550)≈150; 讓 A 在 (165, 42), B(70, 148), C(385, 148):
    // 準確直角坐標：以 BC 為水平直徑圓！B(80,148), C(380,148) 中心(230,148) 半徑150。
    // 取 A = (230 - 150*cos(53°), 148 - 150*sin(53°)) = (140, 28)！完全真 90°！
    // 驗算向量 AB=(-60, 120), AC=(240, 120) → 點積 = -14400 + 14400 = 0！完全精準 90 度直角！
    // 垂足 D = (140, 148)！
    // A 處直角符號沿 AB (dir -0.447, 0.894) 與 AC (dir 0.894, 0.447) 長度 14：
    // P1 = (140 - 6.3, 28 + 12.5) = (133.7, 40.5)
    // P2 = (140 + 12.5, 28 + 6.3) = (152.5, 34.3)
    // P3 = (133.7 + 12.5, 40.5 + 6.3) = (146.2, 46.8)
    var vSvg = withVerts
      ? '<text x="140" y="21" text-anchor="middle" font-size="14.5" font-weight="900" fill="#0f172a">A</text>' +
        '<text x="68" y="156" text-anchor="end" font-size="14.5" font-weight="900" fill="#0f172a">B</text>' +
        '<text x="392" y="156" text-anchor="start" font-size="14.5" font-weight="900" fill="#0f172a">C</text>' +
        '<text x="140" y="168" text-anchor="middle" font-size="14.5" font-weight="900" fill="#dc2626">D</text>'
      : '';
    return (
      '<svg viewBox="0 0 460 192" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="192" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      '<polygon points="140,28 80,148 380,148" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.6"/>' +
      // A 點真 90 度標記
      '<polyline points="133.7,40.5 146.2,46.8 152.5,34.3" fill="none" stroke="#1d4ed8" stroke-width="2"/>' +
      // 斜邊高 AD
      '<line x1="140" y1="28" x2="140" y2="148" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>' +
      '<rect x="140" y="135" width="13" height="13" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      vSvg +
      '<text x="96" y="84" text-anchor="end" font-size="15.5" font-weight="900" fill="#1d4ed8">' + leg1 + '</text>' +
      '<text x="278" y="80" text-anchor="start" font-size="15.5" font-weight="900" fill="#1d4ed8">' + leg2 + '</text>' +
      '<text x="255" y="172" text-anchor="middle" font-size="15.5" font-weight="900" fill="#0f172a">斜邊 ' + hyp + '</text>' +
      '<text x="152" y="102" font-size="15.5" font-weight="900" fill="#dc2626">' + altLbl + '</text>' +
      '<text x="444" y="180" text-anchor="end" font-size="11.5" font-weight="700" fill="#64748b">（單位：公分）</text>' +
      '</svg>'
    );
  }

  // Q3 解析圖：動態幾何（底與左邊固定，右邊拉長則銳角變大、高變高）
  function svgDynamicAcute(base, side, s1, s2, s3, names, bestName) {
    return (
      '<svg viewBox="0 0 540 188" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="540" height="188" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="270" y="22" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1d4ed8">📐 固定底 ' + base + ' 與左邊 ' + side + '：銳角越打開接近 90°，頂點越高、右邊越長！</text>' +
      // 三個重疊或並列示意（並列更不雜亂）
      // 圖1 較扁
      '<polygon points="36,138 156,138 110,92" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>' +
      '<line x1="110" y1="92" x2="110" y2="138" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 2"/>' +
      '<text x="96" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a">' + names[0] + '（右邊' + s1 + '）</text>' +
      // 圖2 中等
      '<polygon points="200,138 320,138 258,72" fill="#fef3c7" fill-opacity="0.7" stroke="#d97706" stroke-width="2"/>' +
      '<line x1="258" y1="72" x2="258" y2="138" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="3 2"/>' +
      '<text x="260" y="156" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">' + names[1] + '（右邊' + s2 + '）</text>' +
      // 圖3 最高
      '<polygon points="364,138 484,138 398,50" fill="#dcfce7" fill-opacity="0.85" stroke="#059669" stroke-width="2.4"/>' +
      '<line x1="398" y1="50" x2="398" y2="138" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="3 2"/>' +
      '<text x="424" y="156" text-anchor="middle" font-size="12" font-weight="900" fill="#065f46">' + names[2] + '（右邊' + s3 + '⭐）</text>' +
      '<text x="270" y="177" text-anchor="middle" font-size="13.5" font-weight="900" fill="#059669">✅ 都是銳角三角形：另一邊越長 → 夾角越近 90° → 高最高 → ' + bestName + ' 面積最大！</text>' +
      '</svg>'
    );
  }

  // Q4 題目圖：梯形兩條對角線切割（大毛甲乙 vs 小毛丙丁）
  function svgTrapezoidDiags(top, bot, h, swapBigSmall) {
    // 預設：下底大(甲、丙)，上底小(乙、丁)；swapBigSmall 時：上底(甲、丙)、下底(乙、丁)
    var lbl1Top = swapBigSmall ? "甲" : "乙";
    var lbl1Bot = swapBigSmall ? "乙" : "甲";
    var lbl2Top = swapBigSmall ? "丙" : "丁";
    var lbl2Bot = swapBigSmall ? "丁" : "丙";
    return (
      '<svg viewBox="0 0 540 185" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="185" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      // 左圖：沿 AC 切
      '<text x="135" y="22" text-anchor="middle" font-size="13" font-weight="900" fill="#1d4ed8">沿對角線 AC 分割</text>' +
      '<polygon points="80,46 185,46 230,142 40,142" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>' +
      '<polygon points="80,46 40,142 230,142" fill="#dbeafe" fill-opacity="0.7" stroke="#1d4ed8" stroke-width="2"/>' +
      '<polygon points="80,46 185,46 230,142" fill="#fef3c7" fill-opacity="0.75" stroke="#d97706" stroke-width="2"/>' +
      '<line x1="80" y1="46" x2="230" y2="142" stroke="#dc2626" stroke-width="2.4"/>' +
      '<text x="72" y="42" text-anchor="end" font-size="13" font-weight="800" fill="#0f172a">A</text>' +
      '<text x="32" y="152" text-anchor="end" font-size="13" font-weight="800" fill="#0f172a">B</text>' +
      '<text x="238" y="152" text-anchor="start" font-size="13" font-weight="800" fill="#0f172a">C</text>' +
      '<text x="192" y="42" text-anchor="start" font-size="13" font-weight="800" fill="#0f172a">D</text>' +
      '<text x="164" y="75" text-anchor="middle" font-size="16" font-weight="900" fill="#92400e">' + lbl1Top + '</text>' +
      '<text x="108" y="122" text-anchor="middle" font-size="16" font-weight="900" fill="#1e3a8a">' + lbl1Bot + '</text>' +
      '<text x="132" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">' + top + '</text>' +
      '<text x="135" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">' + bot + '</text>' +
      // 右圖：沿 BD 切
      '<text x="405" y="22" text-anchor="middle" font-size="13" font-weight="900" fill="#059669">沿對角線 BD 分割</text>' +
      '<polygon points="350,46 455,46 500,142 310,142" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>' +
      '<polygon points="455,46 310,142 500,142" fill="#dcfce7" fill-opacity="0.7" stroke="#059669" stroke-width="2"/>' +
      '<polygon points="350,46 455,46 310,142" fill="#fce7f3" fill-opacity="0.75" stroke="#db2777" stroke-width="2"/>' +
      '<line x1="310" y1="142" x2="455" y2="46" stroke="#dc2626" stroke-width="2.4"/>' +
      '<text x="342" y="42" text-anchor="end" font-size="13" font-weight="800" fill="#0f172a">A</text>' +
      '<text x="302" y="152" text-anchor="end" font-size="13" font-weight="800" fill="#0f172a">B</text>' +
      '<text x="508" y="152" text-anchor="start" font-size="13" font-weight="800" fill="#0f172a">C</text>' +
      '<text x="462" y="42" text-anchor="start" font-size="13" font-weight="800" fill="#0f172a">D</text>' +
      '<text x="366" y="75" text-anchor="middle" font-size="16" font-weight="900" fill="#9d174d">' + lbl2Top + '</text>' +
      '<text x="434" y="122" text-anchor="middle" font-size="16" font-weight="900" fill="#065f46">' + lbl2Bot + '</text>' +
      '<text x="402" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">' + top + '</text>' +
      '<text x="405" y="160" text-anchor="middle" font-size="12" font-weight="800" fill="#475569">' + bot + '</text>' +
      '<text x="270" y="177" text-anchor="middle" font-size="12" font-weight="700" fill="#64748b">（兩梯形皆為同一梯形：上底 ' + top + '、下底 ' + bot + '、高 ' + h + ' 公分）</text>' +
      '</svg>'
    );
  }

  // Q5 題目圖：平行四邊形網格（甲、乙面積比例）
  // cols=7, rows=6; 每個格點 (c, r) 對應 x = ox + c*cw + (rows-r)*skew, y = oy + r*ch
  function svgParaGrid(paraA, paraB) {
    // para = { topC, botC, w, rTop, rBot, label }
    var cols = 7, rows = 6, cw = 48, ch = 22, skew = 14, ox = 36, oy = 22;
    function pt(c, r) {
      return [ox + c * cw + (rows - r) * skew, oy + r * ch];
    }
    var grid = "";
    for (var r = 0; r <= rows; r++) {
      var p1 = pt(0, r), p2 = pt(cols, r);
      grid += '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#cbd5e1" stroke-width="1.2"/>';
    }
    for (var c = 0; c <= cols; c++) {
      var q1 = pt(c, 0), q2 = pt(c, rows);
      grid += '<line x1="' + q1[0] + '" y1="' + q1[1] + '" x2="' + q2[0] + '" y2="' + q2[1] + '" stroke="#cbd5e1" stroke-width="1.2"/>';
    }
    function drawPoly(p, fill, stroke) {
      var a = pt(p.topC, p.rTop);
      var b = pt(p.topC + p.w, p.rTop);
      var c = pt(p.botC + p.w, p.rBot);
      var d = pt(p.botC, p.rBot);
      var mx = (a[0] + b[0] + c[0] + d[0]) / 4;
      var my = (a[1] + b[1] + c[1] + d[1]) / 4;
      return (
        '<polygon points="' + a[0] + ',' + a[1] + ' ' + b[0] + ',' + b[1] + ' ' + c[0] + ',' + c[1] + ' ' + d[0] + ',' + d[1] + '" fill="' + fill + '" fill-opacity="0.72" stroke="' + stroke + '" stroke-width="2.6"/>' +
        '<text x="' + mx.toFixed(1) + '" y="' + (my + 5).toFixed(1) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">' + p.label + '</text>'
      );
    }
    return (
      '<svg viewBox="0 0 490 182" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="490" height="182" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      grid +
      drawPoly(paraA, "#93c5fd", "#1d4ed8") +
      drawPoly(paraB, "#6ee7b7", "#059669") +
      '<text x="245" y="172" text-anchor="middle" font-size="12" font-weight="700" fill="#475569">（網格由 42 個全等的小平行四邊形拼成）</text>' +
      '</svg>'
    );
  }

  // Q6 題目圖：長方形切成平行四邊形甲、三角形乙、三角形丙
  function svgRectCutPara(b1, b2) {
    // 總寬 320，按比例分配
    var total = b1 + b2;
    var w1 = Math.round((b1 / total) * 320);
    var w2 = 320 - w1;
    var ox = 70, oy = 42, h = 104;
    return (
      '<svg viewBox="0 0 460 186" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="186" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      // 左三角形乙
      '<polygon points="' + ox + ',' + oy + ' ' + (ox + w2) + ',' + oy + ' ' + ox + ',' + (oy + h) + '" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>' +
      // 中間平行四邊形甲
      '<polygon points="' + (ox + w2) + ',' + oy + ' ' + (ox + 320) + ',' + oy + ' ' + (ox + w1) + ',' + (oy + h) + ' ' + ox + ',' + (oy + h) + '" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.4"/>' +
      // 右三角形丙
      '<polygon points="' + (ox + 320) + ',' + oy + ' ' + (ox + 320) + ',' + (oy + h) + ' ' + (ox + w1) + ',' + (oy + h) + '" fill="#dcfce7" stroke="#059669" stroke-width="2"/>' +
      // 外框
      '<rect x="' + ox + '" y="' + oy + '" width="320" height="' + h + '" fill="none" stroke="#0f172a" stroke-width="2.4"/>' +
      '<text x="' + (ox + w2 / 3) + '" y="' + (oy + 38) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#92400e">乙</text>' +
      '<text x="' + (ox + 160) + '" y="' + (oy + 58) + '" text-anchor="middle" font-size="17" font-weight="900" fill="#1e3a8a">甲</text>' +
      '<text x="' + (ox + w1 + (w2 * 2) / 3) + '" y="' + (oy + h - 22) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#065f46">丙</text>' +
      // 下方標示底長
      '<text x="' + (ox + w1 / 2) + '" y="' + (oy + h + 22) + '" text-anchor="middle" font-size="14.5" font-weight="900" fill="#1d4ed8">' + b1 + ' 公分</text>' +
      '<text x="' + (ox + w1 + w2 / 2) + '" y="' + (oy + h + 22) + '" text-anchor="middle" font-size="14.5" font-weight="900" fill="#059669">' + b2 + ' 公分</text>' +
      '<text x="' + (ox + w2 + w1 / 2) + '" y="' + (oy - 10) + '" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">' + b1 + ' 公分</text>' +
      '</svg>'
    );
  }

  // Q7 / Q10 題目圖：平行四邊形已知面積、一邊長與另一組對邊上的高（求周長）
  function svgParaAreaToPerim(knownSide, otherHeight, areaVal) {
    // 水平邊 AB/CD = knownSide，斜邊 AD 延長並畫垂直高 otherHeight
    // 畫出簡潔明確的外側高：讓頂點 A(130, 56), B(320, 56), C(280, 142), D(90, 142)
    // 向量 DA = (40, -86) 單位向量 (0.422, -0.907)，法向量 (0.907, 0.422)
    // 從 C(280,142) 作垂直線交 AD 延長線？或畫成垂直的內高到 BC 邊更清晰！
    // 畫「垂直立邊」的平行四邊形最不產生視覺誤差：
    // 讓兩條未知鄰邊 AD 和 BC 畫成「水平邊」？不行，學生還是習慣水平底是已知邊！
    // 好解法：從頂點 D(105, 144) 往右邊斜邊 BC 作垂直虛線高，直接踩在 BC 上（完全在圖內且直角超清晰）！
    // 精算坐標：A(160, 44), B(340, 44), C(290, 144), D(110, 144)
    // BC 邊：從 B(340,44) 到 C(290,144)，向量 (-50, 100) = 50*(-1, 2)。
    // 過 D(110,144) 垂直於 BC 的方向是 (2, 1)！
    // 求交點 F = B + t(-1, 2) = (340-t, 44+2t)，使 (F - D) 平行 (2, 1):
    // F - D = (230 - t, -100 + 2t)。令 (230 - t) = 2*(-100 + 2t) → 230 - t = -200 + 4t → 5t = 430 → t = 86!
    // F = (340-86, 44+172) = (254, 216) 超出 C(290,144) 了！改用從 A(160,44) 垂直於 BC！
    // 檢查從 A(160,44) 垂直於 BC(340,44→290,144)：方向 (2,1)，
    // F - A = (180 - t, 2t) 平行 (2,1) → 180 - t = 4t → t = 36！
    // F = (340-36, 44+72) = (304, 116)！！正好落在線段 BC 正中央（t=36 ∈ [0,50]）！！
    // 檢查垂直：AF = (144, 72) ∝ (2,1)；BC = (-50, 100) ∝ (-1,2)；點積 = 0！！100% 精準直角！！
    // 在 F(304,116) 畫直角小方塊（大小12）：單位向量 u1沿FA = (-0.894, -0.447)*12 = (-10.7, -5.4)，u2沿FB = (0.447, -0.894)*12 = (5.4, -10.7)
    // 方塊頂點：F(304,116) -> P1(293.3, 110.6) -> P2(298.7, 99.9) -> P3(309.4, 105.3)!
    return (
      '<svg viewBox="0 0 460 192" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="192" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      '<polygon points="160,44 340,44 290,144 110,144" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.6"/>' +
      // 垂直於 BC 邊的內高 AF
      '<line x1="160" y1="44" x2="304" y2="116" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>' +
      '<polyline points="293.3,110.6 298.7,99.9 309.4,105.3" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      // 頂點
      '<text x="150" y="38" text-anchor="end" font-size="14" font-weight="900" fill="#0f172a">A</text>' +
      '<text x="348" y="38" text-anchor="start" font-size="14" font-weight="900" fill="#0f172a">B</text>' +
      '<text x="298" y="156" text-anchor="start" font-size="14" font-weight="900" fill="#0f172a">C</text>' +
      '<text x="102" y="156" text-anchor="end" font-size="14" font-weight="900" fill="#0f172a">D</text>' +
      // 邊長與高
      '<text x="250" y="34" text-anchor="middle" font-size="15.5" font-weight="900" fill="#1d4ed8">' + knownSide + ' 公分</text>' +
      '<text x="220" y="96" text-anchor="middle" font-size="15" font-weight="900" fill="#dc2626">高 ' + otherHeight + ' 公分</text>' +
      '<text x="334" y="102" text-anchor="start" font-size="13.5" font-weight="800" fill="#059669">未知鄰邊 ?</text>' +
      '<text x="230" y="176" text-anchor="middle" font-size="13.5" font-weight="800" fill="#334155">已知平行四邊形面積 ＝ ' + areaVal + ' 平方公分</text>' +
      '</svg>'
    );
  }

  // Q8 題目圖：直角梯形扣兩直角三角形（灰色三角形標兩斜邊、無直角符號）
  function svgTrapSubtract(top, bot, h1, h2, hyp1, hyp2) {
    // 比例尺讓圖清楚：左垂直邊 x=110，y從 36 到 156（總高120）
    var totalH = h1 + h2;
    var ey = 36 + Math.round((h1 / totalH) * 120);
    var topW = Math.max(85, Math.round((top / bot) * 230));
    var xL = 110, xTopR = xL + topW, xBotR = xL + 230;
    return (
      '<svg viewBox="0 0 460 192" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="192" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      // 整個梯形
      '<polygon points="' + xL + ',36 ' + xTopR + ',36 ' + xBotR + ',156 ' + xL + ',156" fill="#f8fafc" stroke="#1e293b" stroke-width="2.4"/>' +
      // 灰色三角形 EDC
      '<polygon points="' + xL + ',' + ey + ' ' + xTopR + ',36 ' + xBotR + ',156" fill="#cbd5e1" fill-opacity="0.88" stroke="#334155" stroke-width="2.2"/>' +
      // 僅在 A(xL,36) 與 B(xL,156) 畫直角符號！（E點絕對不畫直角！）
      '<rect x="' + xL + '" y="36" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<rect x="' + xL + '" y="144" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      // 頂點
      '<text x="' + (xL - 12) + '" y="34" text-anchor="end" font-size="13.5" font-weight="900" fill="#0f172a">A</text>' +
      '<text x="' + (xL - 12) + '" y="162" text-anchor="end" font-size="13.5" font-weight="900" fill="#0f172a">B</text>' +
      '<text x="' + (xBotR + 10) + '" y="162" text-anchor="start" font-size="13.5" font-weight="900" fill="#0f172a">C</text>' +
      '<text x="' + (xTopR + 10) + '" y="34" text-anchor="start" font-size="13.5" font-weight="900" fill="#0f172a">D</text>' +
      '<text x="' + (xL - 12) + '" y="' + (ey + 5) + '" text-anchor="end" font-size="13.5" font-weight="900" fill="#0f172a">E</text>' +
      // 數據標示
      '<text x="' + ((xL + xTopR) / 2) + '" y="27" text-anchor="middle" font-size="15" font-weight="900" fill="#1d4ed8">' + top + '</text>' +
      '<text x="' + ((xL + xBotR) / 2) + '" y="176" text-anchor="middle" font-size="15" font-weight="900" fill="#1d4ed8">' + bot + '</text>' +
      '<text x="' + (xL - 16) + '" y="' + ((36 + ey) / 2 + 5) + '" text-anchor="end" font-size="15" font-weight="900" fill="#059669">' + h1 + '</text>' +
      '<text x="' + (xL - 16) + '" y="' + ((ey + 156) / 2 + 5) + '" text-anchor="end" font-size="15" font-weight="900" fill="#059669">' + h2 + '</text>' +
      '<text x="' + ((xL + xTopR) / 2 + 16) + '" y="' + ((ey + 36) / 2 + 12) + '" font-size="14" font-weight="900" fill="#b45309">' + hyp1 + '</text>' +
      '<text x="' + ((xL + xBotR) / 2 - 14) + '" y="' + ((ey + 156) / 2 - 6) + '" font-size="14" font-weight="900" fill="#b45309">' + hyp2 + '</text>' +
      '<text x="444" y="182" text-anchor="end" font-size="11.5" font-weight="700" fill="#64748b">（單位：公分）</text>' +
      '</svg>'
    );
  }

  window.UNIT_DATA_REGISTRY["13"] = {
    unitId: "13",
    unitTitle: "第 9 單元(下)：等底等高切割與反推面積",
    roundLabel: "第 13 回",
    summaryFocus: "核心概念：等高三角形面積比、斜邊高面積守恆、網格／梯形等底等高與整體扣減法",
    questions: [
      // ==================== 第 1 題 ====================
      {
        num: 1,
        source: "學力架構仿寫-Q1",
        typeBadge: "🟢 純概念免算",
        concept: "等高三角形「面積比＝底邊比」",
        guidingQuestion: "這幾個小三角形都共用頂點 A（一樣高），底邊又平分成一樣長，那塗色 △ADC 佔了全部幾塊裡的幾塊？",
        original: {
          stem: "如圖，已知線段 BD、DE 和 EC 的長度相等，且三角形 ABC 的面積為 60 平方公分，請問塗色三角形 ADC 的面積為多少平方公分？",
          svg: svgSplitTri(3),
          options: [
            { text: "60", tag: "直接抄寫整個大三角形面積", feedback: "60 是整個大三角形 ABC 的面積，塗色 △ADC 只佔裡面的 2/3 喔！" },
            { text: "40", tag: null, feedback: "完全正確！三小塊等底等高各佔 60÷3＝20，△ADC 佔 2 塊就是 20×2＝40 平方公分！" },
            { text: "30", tag: "誤以為塗色三角形佔大三角形的一半", feedback: "底邊是分成「3 等分」不是 2 等分！△ADC 佔 3 塊裡的 2 塊，是 40 不是 30！" },
            { text: "20", tag: "只算出單一小塊面積（忘記題目佔 2 塊）", feedback: "每 1 小塊是 20 平方公分沒錯，但 △ADC 包含兩塊（△ADE＋△AEC），要 20×2＝40！" }
          ],
          answer: 1,
          explanationSvg: S.stepFlow("等底等高三等分：先算 1 塊，再看 △ADC 佔幾塊", [
            { title: "1. 三小塊一樣大", expr: "BD ＝ DE ＝ EC" },
            { title: "2. 每 1 小塊面積", expr: "60 ÷ 3 ＝ 20" },
            { title: "3. △ADC 佔 2 塊", expr: "20 × 2 ＝ 40", highlight: true }
          ], "△ABD、△ADE、△AEC 共用頂點 A（等高）且底等長 → 三塊面積全等！"),
          explanation: "一句話記住：三個小三角形等底等高各為 60÷3＝20，塗色 △ADC 佔 2 塊就是 40 平方公分！"
        },
        similar: [
          {
            stem: "如圖，已知線段 BD、DE 和 EC 的長度相等，且三角形 ABC 的面積為 72 平方公分，請問塗色三角形 ADC 的面積為多少平方公分？",
            svg: svgSplitTri(3),
            options: [
              { text: "24", tag: "只算出單一小塊面積（忘記題目佔 2 塊）", feedback: "24 是 1 小塊的面積！△ADC 涵蓋了 DE 和 EC 兩段，共佔 2 塊＝48！" },
              { text: "36", tag: "誤以為塗色三角形佔大三角形的一半", feedback: "底邊被三等分，△ADC 佔 3 份裡的 2 份，不是一半（36）喔！" },
              { text: "48", tag: null, feedback: "秒殺！每塊 72÷3＝24，△ADC 吃掉 2 塊＝24×2＝48 平方公分！" },
              { text: "72", tag: "直接抄寫整個大三角形面積", feedback: "72 是整個 △ABC，塗色 △ADC 比它少掉左邊 1 塊（△ABD）！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("共用頂點 A（同高）→ 底邊三等分則面積三等分", [
              { title: "1. 每塊面積", expr: "72 ÷ 3 ＝ 24" },
              { title: "2. △ADC 佔 2 塊", expr: "24 × 2 ＝ 48", highlight: true }
            ], "✅ 72 平方公分的三分之二 ＝ 48 平方公分！"),
            explanation: "一句話記住：三小塊等底等高各是 72÷3＝24，△ADC 佔其中 2 塊所以是 48 平方公分！"
          },
          {
            stem: "如圖，已知線段 BD、DE、EF 和 FC 的長度相等（底邊四等分），且三角形 ABC 的面積為 80 平方公分，請問塗色三角形 ADC 的面積為多少平方公分？",
            svg: svgSplitTri(4),
            options: [
              { text: "60", tag: null, feedback: "超穩！四小塊等底等高每塊 80÷4＝20，塗色 △ADC 佔 3 塊就是 20×3＝60！" },
              { text: "20", tag: "只算出單一小塊面積（忘記題目佔 3 塊）", feedback: "每 1 小塊是 20，但塗色 △ADC 佔了右邊「3 塊」，應該是 20×3＝60！" },
              { text: "40", tag: "誤以為塗色三角形佔大三角形的一半", feedback: "40 只佔 2 塊，看圖可知塗色 △ADC 佔了 4 塊裡的 3 塊！" },
              { text: "80", tag: "直接抄寫整個大三角形面積", feedback: "80 是整個 △ABC，必須扣掉左邊空白的 1 塊（20）！" }
            ],
            answer: 0,
            explanationSvg: S.stepFlow("底邊四等分，共用頂點 A（等高）", [
              { title: "1. 每 1 小塊", expr: "80 ÷ 4 ＝ 20" },
              { title: "2. △ADC 佔 3 塊", expr: "20 × 3 ＝ 60", highlight: true }
            ], "✅ 佔 4 等分中的 3 等分 ＝ 60 平方公分！"),
            explanation: "一句話記住：底邊四等分且同高，每塊 80÷4＝20，塗色 △ADC 佔 3 塊就是 60 平方公分！"
          }
        ]
      },

      // ==================== 第 2 題 ====================
      {
        num: 2,
        source: "學力架構仿寫-Q2",
        typeBadge: "🟢 純概念免算",
        concept: "同一圖形面積守恆（兩組「底×高」必相等）",
        guidingQuestion: "同一個直角三角形，兩條直角邊相乘（兩倍面積），一定等於「斜邊 × 斜邊上的高」嗎？",
        original: {
          stem: "如圖，△ABC 是直角三角形，兩條直角邊長為 12 公分和 16 公分，斜邊 BC 長 20 公分，AD 是 BC 上的高。\n請問線段 AD 長多少公分？",
          svg: svgRightTriAlt("12", "16", "20", "AD = ?", true),
          options: [
            { text: "9.6 公分", tag: null, feedback: "高手解法！兩組「底×高」相等：12×16 ＝ 20×AD → 192÷20 ＝ 9.6 公分！" },
            { text: "4.8 公分", tag: "算出三角形面積後反求高忘記乘 2", feedback: "小心經典陷阱！你先算面積 96 再直接除以 20 得 4.8，忘了三角形反求高要先「× 2」！" },
            { text: "8 公分", tag: "誤將其中一股除以 2 當作高", feedback: "斜邊高不是直角邊的一半！要用面積守恆：12×16÷20＝9.6 公分！" },
            { text: "14 公分", tag: "誤取兩直角邊平均數當作高", feedback: "斜邊上的高一定比兩條直角邊都短，不可能大於 12 公分喔！" }
          ],
          answer: 0,
          explanationSvg: S.stepFlow("面積守恆免先除 2 再乘 2：兩組「底 × 高」相等！", [
            { title: "1. 兩股當底高", expr: "12 × 16 ＝ 192" },
            { title: "2. 斜邊與高相等", expr: "20 × AD ＝ 192" },
            { title: "3. 一步求出高", expr: "192 ÷ 20 ＝ 9.6", highlight: true }
          ], "🚫 避雷：直接「兩股相乘 ÷ 斜邊」，永不漏乘 2！"),
          explanation: "一句話記住：同一個直角三角形「兩股相乘 ＝ 斜邊 × 高」，直接算 12×16÷20＝9.6 公分最不會漏乘 2！"
        },
        similar: [
          {
            stem: "如圖，△ABC 是直角三角形，兩條直角邊長為 3 公分和 4 公分，斜邊 BC 長 5 公分，AD 是 BC 上的高。\n請問線段 AD 長多少公分？",
            svg: svgRightTriAlt("3", "4", "5", "AD = ?", true),
            options: [
              { text: "1.2 公分", tag: "算出三角形面積後反求高忘記乘 2", feedback: "面積是 6，反求高要用「面積×2÷底」＝12÷5＝2.4，不是 6÷5＝1.2 喔！" },
              { text: "2.4 公分", tag: null, feedback: "零失誤！直接算兩股相乘除以斜邊：3×4÷5＝12÷5＝2.4 公分！" },
              { text: "2 公分", tag: "誤將其中一股除以 2 當作高", feedback: "不能把 4 除以 2 當成斜邊高！要用 3×4÷5＝2.4 公分！" },
              { text: "2.5 公分", tag: "誤將斜邊除以 2 當作高", feedback: "2.5 是斜邊的一半（中線長），不是垂直於斜邊的高喔！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("兩組「底 × 高」永遠相等！", [
              { title: "兩股相乘", expr: "3 × 4 ＝ 12" },
              { title: "等於斜邊×高", expr: "5 × AD ＝ 12" },
              { title: "求斜邊高", expr: "12 ÷ 5 ＝ 2.4", highlight: true }
            ], "✅ 直接算 3 × 4 ÷ 5 ＝ 2.4 公分！"),
            explanation: "一句話記住：直角三角形斜邊高 ＝ 兩股相乘 ÷ 斜邊 ＝ 3×4÷5＝2.4 公分！"
          },
          {
            stem: "如圖，△ABC 是直角三角形，兩條直角邊長為 18 公分和 24 公分，斜邊 BC 長 30 公分，AD 是 BC 上的高。\n請問線段 AD 長多少公分？",
            svg: svgRightTriAlt("18", "24", "30", "AD = ?", true),
            options: [
              { text: "7.2 公分", tag: "算出三角形面積後反求高忘記乘 2", feedback: "面積 216 直接除以 30 會少一半！記得先乘 2（或直接 18×24÷30＝14.4）！" },
              { text: "12 公分", tag: "誤將其中一股除以 2 當作高", feedback: "斜邊高不是 24÷2，應該用兩股相乘除以斜邊：18×24÷30＝14.4！" },
              { text: "14.4 公分", tag: null, feedback: "太厲害了！18×24＝432，432÷30＝14.4 公分，一步到位！" },
              { text: "21 公分", tag: "誤取兩直角邊平均數當作高", feedback: "斜邊高一定比兩條直角邊(18 和 24)都還短，不可能 21 公分喔！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("跳過除 2 又乘 2：直接兩股相乘 ÷ 斜邊", [
              { title: "兩股之積", expr: "18 × 24 ＝ 432" },
              { title: "除以斜邊", expr: "432 ÷ 30 ＝ 14.4", highlight: true }
            ], "✅ 18 × 24 ＝ 30 × AD → AD ＝ 14.4 公分！"),
            explanation: "一句話記住：用面積守恆算「18×24÷30＝14.4 公分」，免除 2 再乘 2 絕不掉進 7.2 陷阱！"
          }
        ]
      },

      // ==================== 第 3 題 ====================
      {
        num: 3,
        source: "學力架構仿寫-Q3",
        typeBadge: "🟢 純概念免算",
        concept: "動態幾何（銳角三角形同底定邊，對邊越長高越高）",
        guidingQuestion: "把底邊和左邊固定住，想像左邊慢慢往上抬高（還不到 90°）：頂點變高時，對面那條邊會變長還是變短？",
        original: {
          stem: "有甲、乙、丙 3 個銳角三角形，底都是 20 公分，其中一邊長都是 15 公分。\n三角形甲的另一邊長是 14 公分，三角形乙的另一邊長是 16 公分，三角形丙的另一邊長是 18 公分。\n請問哪個三角形的面積最大？",
          options: [
            { text: "三角形甲", tag: "誤認另一邊越短面積越大", feedback: "甲的另一邊只有 14 公分最短，代表兩邊夾角最小、三角形最扁，面積反而最小喔！" },
            { text: "三角形乙", tag: "誤認取中間值面積最大", feedback: "三個都是銳角三角形，夾角還沒超過 90°，另一邊越長頂點越高，丙(18)比乙(16)更高！" },
            { text: "三角形丙", tag: null, feedback: "動態幾何直覺滿分！都在銳角範圍內，丙的另一邊最長(18)，代表夾角最接近 90°、高最高、面積最大！" },
            { text: "一樣大", tag: "誤以為底和一邊相同面積就一樣大", feedback: "兩條邊夾的角度不同，垂直高度就不同，面積不會一樣大喔！" }
          ],
          answer: 2,
          explanationSvg: svgDynamicAcute(20, 15, 14, 16, 18, ["甲", "乙", "丙"], "三角形丙"),
          explanation: "一句話記住：在銳角三角形裡，底與一邊固定時，另一邊越長代表夾角越近 90°、高越高，故丙最大！"
        },
        similar: [
          {
            stem: "有甲、乙、丙 3 個銳角三角形，底都是 15 公分，其中一邊長都是 12 公分。\n三角形甲的另一邊長是 13 公分，三角形乙的另一邊長是 11 公分，三角形丙的另一邊長是 10 公分。\n請問哪個三角形的面積最大？",
            options: [
              { text: "三角形甲", tag: null, feedback: "觀察入微！這次甲的另一邊最長(13 公分)，在銳角範圍內夾角最開、高度最高，甲最大！" },
              { text: "三角形乙", tag: "誤認取中間值面積最大", feedback: "乙的另一邊 11 比甲的 13 短，代表乙比較扁、高度比甲矮！" },
              { text: "三角形丙", tag: "未讀選項順序（習慣猜丙最大）", feedback: "不能死背答案是丙喔！這次丙的另一邊最短(10 公分)，所以丙最扁、面積最小！" },
              { text: "一樣大", tag: "誤以為底和一邊相同面積就一樣大", feedback: "底 15 和左邊 12 雖然一樣，但夾角張開幅度不同，高度就不一樣！" }
            ],
            answer: 0,
            explanationSvg: svgDynamicAcute(15, 12, 10, 11, 13, ["丙", "乙", "甲"], "三角形甲"),
            explanation: "一句話記住：都是銳角三角形，另一邊最長的甲(13 公分)頂點抬得最高，面積最大！"
          },
          {
            stem: "有甲、乙、丙 3 個銳角三角形，底都是 25 公分，其中一邊長都是 20 公分。\n三角形甲的另一邊長是 17 公分，三角形乙的另一邊長是 21 公分，三角形丙的另一邊長是 19 公分。\n請問哪個三角形的面積最大？",
            options: [
              { text: "三角形甲", tag: "誤認另一邊越短面積越大", feedback: "甲的另一邊 17 最短，代表夾角最窄、最矮，面積最小喔！" },
              { text: "三角形乙", tag: null, feedback: "完全正確！乙的另一邊 21 最長，在銳角內越接近直角站得越高，所以乙面積最大！" },
              { text: "三角形丙", tag: "未比對數值大小（習慣猜丙）", feedback: "比一下數字：17、21、19 中最長的是乙(21 公分)喔！" },
              { text: "一樣大", tag: "誤以為底和一邊相同面積就一樣大", feedback: "高會隨著夾角張開而變高，所以三個面積並不一樣大！" }
            ],
            answer: 1,
            explanationSvg: svgDynamicAcute(25, 20, 17, 19, 21, ["甲", "丙", "乙"], "三角形乙"),
            explanation: "一句話記住：銳角三角形同底定邊時，另一邊最長的乙(21 公分)高度最高、面積最大！"
          }
        ]
      },

      // ==================== 第 4 題 ====================
      {
        num: 4,
        source: "學力架構仿寫-Q4",
        typeBadge: "🟢 純概念免算",
        concept: "梯形對角線切割之「等底等高」（免硬算！）",
        guidingQuestion: "比較兩個較大塊的甲和丙：它們的底邊是不是同一條下底 BC？高是不是同一條梯形高？",
        original: {
          stem: "如圖的四邊形 ABCD 是一個梯形。\n大毛沿著對角線 AC 將梯形分割成甲和乙兩個三角形，其中甲的面積比乙大。\n小毛沿著對角線 BD 將梯形分割成丙和丁兩個三角形，其中丙的面積比丁大。\n下面關於四個三角形面積大小的敘述，何者正確？",
          svg: svgTrapezoidDiags(18, 28, 14, false),
          options: [
            { text: "三角形甲的面積比三角形丙大，三角形乙的面積比三角形丁小", tag: "受對角線方向不同視覺誤導", feedback: "甲和丙都是以下底 BC(28) 為底、高 14，等底等高所以一樣大喔！" },
            { text: "三角形甲的面積比三角形丙小，三角形乙的面積比三角形丁大", tag: "受對角線方向不同視覺誤導", feedback: "梯形上下底互相平行，處處等高！甲和丙同底同高、乙和丁也同底同高！" },
            { text: "三角形甲的面積和三角形丙一樣大，三角形乙的面積比三角形丁小", tag: "只看出下底等底等高，未看出上底也等底等高", feedback: "既然大塊甲＝丙，整個梯形面積一樣，扣掉大塊後剩下的小塊乙和丁當然也一樣大！" },
            { text: "三角形甲的面積和三角形丙一樣大，三角形乙的面積和三角形丁一樣大", tag: null, feedback: "完全免算秒殺！甲與丙等底(28)等高(14)，乙與丁等底(18)等高(14)，兩組皆相等！" }
          ],
          answer: 3,
          explanationSvg: S.equalBaseHeight("梯形上下底平行（處處等高 14）→ 免算直接等底等高！", "同底(28或18)", "14", "✅ 甲＝丙（底28、高14）；乙＝丁（底18、高14）！"),
          explanation: "一句話記住：梯形上下底平行處處等高，甲和丙同底 BC 等高、乙和丁同底 AD 等高，所以甲＝丙且乙＝丁！"
        },
        similar: [
          {
            stem: "如圖的四邊形 ABCD 是一個梯形。\n阿傑沿對角線 AC 切成甲、乙兩塊（甲＞乙）；小琳沿對角線 BD 切成丙、丁兩塊（丙＞丁）。\n關於四個三角形面積的敘述，何者正確？",
            svg: svgTrapezoidDiags(16, 30, 12, false),
            options: [
              { text: "三角形甲和三角形丙一樣大，三角形乙和三角形丁一樣大", tag: null, feedback: "超快！甲和丙都用下底 30、高 12；乙和丁都用上底 16、高 12，兩組完全相等！" },
              { text: "三角形甲比三角形丙大，三角形乙和三角形丁一樣大", tag: "受對角線方向不同視覺誤導", feedback: "甲和丙共用下底 BC(30) 且夾在同兩條平行線間（高 12），面積完全一樣大！" },
              { text: "三角形甲和三角形丙一樣大，三角形乙比三角形丁大", tag: "只看出下底等底等高，未看出上底也等底等高", feedback: "同一個梯形面積固定，甲＝丙，剩下的乙和丁面積也必然相等！" },
              { text: "四個三角形的面積全部都一樣大", tag: "忽略梯形上底與下底長度不同", feedback: "上底(16)比下底(30)短，所以甲＝丙＞乙＝丁，並不是四塊都一樣大喔！" }
            ],
            answer: 0,
            explanationSvg: S.equalBaseHeight("兩條平行底之間處處等高（高＝12）", "下底30／上底16", "12", "✅ 大塊甲＝丙，小塊乙＝丁，全程零計算！"),
            explanation: "一句話記住：甲與丙等底(30)等高(12)相等，乙與丁等底(16)等高(12)也相等！"
          },
          {
            stem: "如圖的四邊形 ABCD 是一個梯形。\n小宇沿對角線 AC 切成甲、乙兩塊（其中上底的甲比下底的乙小）；小晴沿對角線 BD 切成丙、丁兩塊（其中上底的丙比下底的丁小）。\n請問關於這四個三角形面積的敘述，何者正確？",
            svg: svgTrapezoidDiags(20, 34, 15, true),
            options: [
              { text: "三角形甲比三角形丙大，三角形乙比三角形丁小", tag: "受對角線方向不同視覺誤導", feedback: "甲和丙都共用上底 AD(20) 且高都是 15，面積完全相同！" },
              { text: "三角形甲和三角形丙一樣大，三角形乙和三角形丁一樣大", tag: null, feedback: "沒被編號互換搞混！上底兩塊甲＝丙(底20高15)，下底兩塊乙＝丁(底34高15)！" },
              { text: "三角形甲和三角形乙一樣大，三角形丙和三角形丁一樣大", tag: "忽略梯形上底與下底長度不同", feedback: "上底 20 比下底 34 短，甲比乙小、丙比丁小，是「甲＝丙、乙＝丁」才對！" },
              { text: "三角形甲比三角形丙小，三角形乙比三角形丁大", tag: "受對角線方向不同視覺誤導", feedback: "梯形上下底平行，同底等高面積必相等，甲＝丙且乙＝丁！" }
            ],
            answer: 1,
            explanationSvg: S.equalBaseHeight("無論編號怎麼換，看準「共用哪條平行底」！", "上底20／下底34", "15", "✅ 上底兩塊甲＝丙；下底兩塊乙＝丁！"),
            explanation: "一句話記住：甲與丙共用上底 20 且等高 15 所以相等，乙與丁共用下底 34 且等高 15 也相等！"
          }
        ]
      },

      // ==================== 第 5 題 ====================
      {
        num: 5,
        source: "學力架構仿寫-Q5",
        typeBadge: "🟢 純概念免算",
        concept: "網格平行四邊形「底格數 × 高層數」比例",
        guidingQuestion: "不管平行四邊形拉得多斜，在網格上直接數「水平底佔幾格」和「垂直高跨幾層」就好！",
        original: {
          stem: "如圖是由 42 個全等的小平行四邊形拼成的網格圖形。\n已知平行四邊形甲的面積是 18 平方公分，請問平行四邊形乙的面積是多少平方公分？",
          svg: svgParaGrid(
            { topC: 1, botC: 1, w: 1, rTop: 2, rBot: 4, label: "甲" },
            { topC: 5, botC: 3, w: 1, rTop: 1, rBot: 5, label: "乙" }
          ),
          options: [
            { text: "18", tag: "誤認底都是 1 格面積就一樣大", feedback: "底都是 1 格沒錯，但數數看垂直層數：甲跨 2 層，乙跨 4 層（2 倍高）喔！" },
            { text: "36", tag: null, feedback: "秒殺！甲底 1 格高 2 層(佔 2 格)，乙底 1 格高 4 層(佔 4 格＝甲的 2 倍) → 18×2＝36！" },
            { text: "54", tag: "被斜拉外觀視覺誤導（誤估為 3 倍）", feedback: "別被乙拉得長長斜斜騙了！乙只跨了 4 層、底 1 格，正好是甲(2 層)的 2 倍不是 3 倍！" },
            { text: "72", tag: "誤將高佔 4 層直接乘以 4", feedback: "乙高 4 層，但甲高已經是 2 層了！4÷2＝2 倍，所以是 18×2＝36，不是 ×4！" }
          ],
          answer: 1,
          explanationSvg: S.table("網格面積免算單格：直接比「底格數 × 高層數」！", ["圖形", "水平底寬", "垂直跨幾層", "佔小格數與面積"], [
            ["甲", "1 格", "2 層", "1×2 ＝ 2 格（18 平方公分）"],
            ["乙", "1 格", "4 層", "1×4 ＝ 4 格（甲的 2 倍 ＝ 36）"]
          ], 1, "✅ 同底 1 格，乙的高是甲的 2 倍 → 面積 18 × 2 ＝ 36 平方公分！"),
          explanation: "一句話記住：不管多斜都只看「底幾格×高幾層」，乙(1×4)是甲(1×2)的 2 倍，故為 18×2＝36！"
        },
        similar: [
          {
            stem: "如圖是由 42 個全等的小平行四邊形拼成的網格圖形。\n已知平行四邊形甲的面積是 15 平方公分，請問平行四邊形乙的面積是多少平方公分？",
            svg: svgParaGrid(
              { topC: 1, botC: 1, w: 1, rTop: 2, rBot: 4, label: "甲" },
              { topC: 5, botC: 3, w: 1, rTop: 0, rBot: 6, label: "乙" }
            ),
            options: [
              { text: "15", tag: "誤認底都是 1 格面積就一樣大", feedback: "兩者底都是 1 格，但乙從最頂跨到最底共 6 層，比甲(2 層)高得多喔！" },
              { text: "30", tag: "層數計數錯誤（誤數為 2 倍）", feedback: "再數一次層數！甲跨 2 層，乙跨滿 6 層，6÷2＝3 倍，所以是 15×3＝45！" },
              { text: "45", tag: null, feedback: "完全正確！甲佔 1×2＝2 格，乙佔 1×6＝6 格（甲的 3 倍），15×3＝45 平方公分！" },
              { text: "60", tag: "被斜拉外觀視覺誤導（誤估為 4 倍）", feedback: "乙跨 6 層、甲跨 2 層，比例是 6÷2＝3 倍，不是 4 倍喔！" }
            ],
            answer: 2,
            explanationSvg: S.table("數「底幾格、高幾層」直接找倍數！", ["圖形", "水平底寬", "垂直層數", "總格數與面積"], [
              ["甲", "1 格", "2 層", "2 格（15 平方公分）"],
              ["乙", "1 格", "6 層", "6 格（甲的 3 倍 ＝ 45）"]
            ], 1, "✅ 6 層 ÷ 2 層 ＝ 3 倍 → 15 × 3 ＝ 45 平方公分！"),
            explanation: "一句話記住：同底 1 格下，乙跨 6 層是甲跨 2 層的 3 倍，所以面積＝15×3＝45 平方公分！"
          },
          {
            stem: "如圖是由 42 個全等的小平行四邊形拼成的網格圖形。\n已知平行四邊形甲的面積是 28 平方公分，請問平行四邊形乙的面積是多少平方公分？",
            svg: svgParaGrid(
              { topC: 0, botC: 0, w: 2, rTop: 2, rBot: 4, label: "甲" },
              { topC: 5, botC: 3, w: 1, rTop: 1, rBot: 5, label: "乙" }
            ),
            options: [
              { text: "28", tag: null, feedback: "超細心沒被外觀騙！甲是底 2 格×高 2 層＝4 格，乙是底 1 格×高 4 層＝4 格，兩者一樣大都是 28！" },
              { text: "14", tag: "只看底變一半（忽略高變 2 倍）", feedback: "乙的底雖然從 2 格變 1 格（變一半），但它的高從 2 層變 4 層（變 2 倍），互相抵銷剛好一樣大！" },
              { text: "56", tag: "只看高變 2 倍（忽略底變一半）", feedback: "乙的高變 2 倍，但水平底寬只有 1 格（是甲 2 格的一半），算總格數都是 4 格！" },
              { text: "42", tag: "被斜長外觀誤導亂估", feedback: "直接算「底×高」格數：甲 2×2＝4 格、乙 1×4＝4 格，面積完全相等！" }
            ],
            answer: 0,
            explanationSvg: S.table("同時變底又變高：算「底格數 × 高層數」！", ["圖形", "水平底寬", "垂直層數", "底×高（小格數）"], [
              ["甲", "2 格", "2 層", "2 × 2 ＝ 4 格（28 平方公分）"],
              ["乙", "1 格", "4 層", "1 × 4 ＝ 4 格（一樣是 28！）"]
            ], 1, "✅ 4 格 ＝ 4 格！底變一半、高變 2 倍 → 面積完全相等！"),
            explanation: "一句話記住：甲是底 2×高 2＝4 格、乙是底 1×高 4＝4 格，小格數一樣多，所以面積都是 28！"
          }
        ]
      },

      // ==================== 第 6 題 ====================
      {
        num: 6,
        source: "學力架構仿寫-Q6",
        typeBadge: "🟢 純概念免算",
        concept: "等高面積比＝底邊比（免先求高！）",
        guidingQuestion: "平行四邊形甲和整個大長方形夾在同兩條平行線間（一樣高），大長方形的底是甲底的幾倍？",
        original: {
          stem: "如圖，將長方形切成平行四邊形甲、三角形乙及三角形丙。\n已知平行四邊形甲的面積是 96 平方公分，請問整個長方形的面積是多少平方公分？",
          svg: svgRectCutPara(8, 12),
          options: [
            { text: "240", tag: null, feedback: "超俐落！甲與長方形同高（高＝96÷8＝12），長方形總底＝8＋12＝20，面積＝20×12＝240！" },
            { text: "144", tag: "只算出乙和丙兩個三角形的面積和", feedback: "12×12＝144 是乙和丙兩塊合起來的面積，還要加上中間的甲(96)才是整個長方形喔！" },
            { text: "192", tag: "誤認平行四邊形甲剛好佔長方形一半", feedback: "甲的底是 8、剩餘段是 12，甲並不是佔一半喔！用同高比底算 96÷8×20＝240！" },
            { text: "120", tag: "底長加總或高計算錯誤", feedback: "長方形的高是 96÷8＝12 公分，總長是 8＋12＝20 公分，面積＝20×12＝240！" }
          ],
          answer: 0,
          explanationSvg: S.stepFlow("同高比底（或先用甲反推共同的高！）", [
            { title: "1. 找共同的高", expr: "高 ＝ 96 ÷ 8 ＝ 12" },
            { title: "2. 長方形總底", expr: "8 ＋ 12 ＝ 20" },
            { title: "3. 整個長方形", expr: "20 × 12 ＝ 240", highlight: true }
          ], "也可比底：底從 8 變 20（2.5 倍）→ 面積 96 × 2.5 ＝ 240！"),
          explanation: "一句話記住：甲和長方形一樣高（96÷8＝12），長方形總底 8＋12＝20，面積就是 20×12＝240！"
        },
        similar: [
          {
            stem: "如圖，將長方形切成平行四邊形甲、三角形乙及三角形丙。\n已知平行四邊形甲的面積是 144 平方公分，請問整個長方形的面積是多少平方公分？",
            svg: svgRectCutPara(12, 18),
            options: [
              { text: "216", tag: "只算出乙和丙兩個三角形的面積和", feedback: "216 只是乙和丙的面積和，別忘了加上中間的甲(144)才是整個長方形！" },
              { text: "288", tag: "誤認平行四邊形甲剛好佔長方形一半", feedback: "甲的底 12 和空白段 18 不一樣長，所以甲不是長方形的一半喔！" },
              { text: "360", tag: null, feedback: "完全正確！先求高 144÷12＝12，總底＝12＋18＝30，長方形面積＝30×12＝360！" },
              { text: "180", tag: "忘記乘上完整底長（誤算面積）", feedback: "長方形總長是 12＋18＝30 公分，高是 12 公分，30×12＝360！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("甲和長方形等高：先求高再乘總底！", [
              { title: "1. 共同的高", expr: "144 ÷ 12 ＝ 12" },
              { title: "2. 長方形總底", expr: "12 ＋ 18 ＝ 30" },
              { title: "3. 長方形面積", expr: "30 × 12 ＝ 360", highlight: true }
            ], "✅ 同高比底：底變 2.5 倍 → 144 × 2.5 ＝ 360 平方公分！"),
            explanation: "一句話記住：由甲反推高 144÷12＝12，再乘長方形總底 (12＋18)＝30，得面積 360！"
          },
          {
            stem: "如圖，將長方形切成平行四邊形甲、三角形乙及三角形丙。\n已知平行四邊形甲的面積是 180 平方公分，請問整個長方形的面積是多少平方公分？",
            svg: svgRectCutPara(15, 10),
            options: [
              { text: "120", tag: "只算出乙和丙兩個三角形的面積和", feedback: "10×12＝120 只是三角形乙和丙合起來，還要加甲(180)才得 300！" },
              { text: "300", tag: null, feedback: "超穩！高＝180÷15＝12，長方形總長＝15＋10＝25，面積＝25×12＝300 平方公分！" },
              { text: "360", tag: "誤認平行四邊形甲剛好佔長方形一半", feedback: "甲的底 15 比剩餘段 10 還長，所以整個長方形不會是甲的 2 倍(360)！" },
              { text: "240", tag: "底長加總或高計算錯誤", feedback: "檢查高：180÷15＝12 公分，總長 15＋10＝25 公分，25×12＝300！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("共同的高 ＝ 180 ÷ 15 ＝ 12", [
              { title: "1. 求高", expr: "180 ÷ 15 ＝ 12" },
              { title: "2. 長方形總長", expr: "15 ＋ 10 ＝ 25" },
              { title: "3. 總面積", expr: "25 × 12 ＝ 300", highlight: true }
            ], "✅ 25 × 12 ＝ 300 平方公分！"),
            explanation: "一句話記住：甲和長方形同高（180÷15＝12），乘上長方形總底 (15＋10)＝25 得 300！"
          }
        ]
      },

      // ==================== 第 7 題 ====================
      {
        num: 7,
        source: "學力架構仿寫-Q7",
        typeBadge: "🔵 概念＋簡算",
        concept: "雙底雙高對應（面積反推鄰邊→周長）",
        guidingQuestion: "求「周長」只能加外面四條實線邊！紅色虛線是高不是邊，要先用面積除以它才能反推出哪條邊？",
        original: {
          stem: "如圖，四邊形 ABCD 是一個平行四邊形，面積是 160 平方公分，AB 長 20 公分，BC 邊上的高是 10 公分。\n請問平行四邊形 ABCD 的周長是多少公分？",
          svg: svgParaAreaToPerim(20, 10, 160),
          options: [
            { text: "72", tag: null, feedback: "完全沒掉陷阱！先用面積反推鄰邊 BC＝160÷10＝16，周長＝(20＋16)×2＝72 公分！" },
            { text: "60", tag: "誤把虛線高當作平行四邊形的鄰邊算周長", feedback: "10 是紅色虛線的「高」，不是實線邊 BC 喔！BC＝160÷10＝16 公分才對！" },
            { text: "36", tag: "求周長忘記乘以 2（只加兩條鄰邊）", feedback: "20＋16＝36 只是「兩條」鄰邊的和，平行四邊形有 4 條邊，周長要 ×2 得 72！" },
            { text: "64", tag: "誤把未知鄰邊當成四條等長邊算周長", feedback: "四條邊不是都 16 公分！是兩條 20 和兩條 16，周長＝(20＋16)×2＝72！" }
          ],
          answer: 0,
          explanationSvg: S.stepFlow("高 10 垂直踩在未知邊 BC 上 → 先反推 BC 再算周長！", [
            { title: "1. 面積反推鄰邊", expr: "BC ＝ 160 ÷ 10 ＝ 16" },
            { title: "2. 兩鄰邊相加", expr: "20 ＋ 16 ＝ 36" },
            { title: "3. 乘 2 得周長", expr: "36 × 2 ＝ 72 公分", highlight: true }
          ], "🚫 防陷阱：高 10 是虛線，絕對不能拿來當周長的邊長！"),
          explanation: "一句話記住：先用「面積÷高」反推未知鄰邊 160÷10＝16，再用四條實線邊算周長 (20＋16)×2＝72！"
        },
        similar: [
          {
            stem: "如圖，四邊形 ABCD 是一個平行四邊形，面積是 210 平方公分，AB 長 25 公分，BC 邊上的高是 15 公分。\n請問平行四邊形 ABCD 的周長是多少公分？",
            svg: svgParaAreaToPerim(25, 15, 210),
            options: [
              { text: "80", tag: "誤把虛線高當作平行四邊形的鄰邊算周長", feedback: "15 是垂直高不是鄰邊！先用 210÷15＝14 反推出鄰邊 BC 才能算周長！" },
              { text: "78", tag: null, feedback: "漂亮！鄰邊 BC＝210÷15＝14 公分，周長＝(25＋14)×2＝78 公分！" },
              { text: "39", tag: "求周長忘記乘以 2（只加兩條鄰邊）", feedback: "25＋14＝39 只有半圈！平行四邊形周長要乘以 2 得 78 公分！" },
              { text: "56", tag: "誤把未知鄰邊當成四條等長邊算周長", feedback: "兩組對邊分別是 25 和 14，不是四條都 14 喔！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("面積 ÷ 對應高 ＝ 未知鄰邊，再求四邊周長", [
              { title: "1. 反推 BC 邊長", expr: "210 ÷ 15 ＝ 14" },
              { title: "2. 求周長", expr: "(25 ＋ 14) × 2 ＝ 78", highlight: true }
            ], "✅ 只加實線四條邊（25、14、25、14），不加虛線高 15！"),
            explanation: "一句話記住：未知鄰邊＝210÷15＝14 公分，所以平行四邊形周長＝(25＋14)×2＝78 公分！"
          },
          {
            stem: "如圖，四邊形 ABCD 是一個平行四邊形，面積是 168 平方公分，AB 長 22 公分，BC 邊上的高是 12 公分。\n請問平行四邊形 ABCD 的周長是多少公分？",
            svg: svgParaAreaToPerim(22, 12, 168),
            options: [
              { text: "68", tag: "誤把虛線高當作平行四邊形的鄰邊算周長", feedback: "(22＋12)×2＝68 是把高 12 當鄰邊了！鄰邊 BC＝168÷12＝14 公分才對！" },
              { text: "36", tag: "求周長忘記乘以 2（只加兩條鄰邊）", feedback: "22＋14＝36 只算了兩條邊，記得乘以 2 才是四條邊的周長 72！" },
              { text: "72", tag: null, feedback: "完全正確！鄰邊 BC＝168÷12＝14 公分，周長＝(22＋14)×2＝72 公分！" },
              { text: "56", tag: "誤把未知鄰邊當成四條等長邊算周長", feedback: "四條邊長分別是 22、14、22、14，合起來是 72 公分！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("先反推實線鄰邊，再加四條實線邊！", [
              { title: "1. 面積除以高", expr: "BC ＝ 168 ÷ 12 ＝ 14" },
              { title: "2. 四條邊周長", expr: "(22 ＋ 14) × 2 ＝ 72", highlight: true }
            ], "✅ 周長 ＝ 72 公分！"),
            explanation: "一句話記住：用面積 168÷高 12＝鄰邊 14，周長就是 (22＋14)×2＝72 公分！"
          }
        ]
      },

      // ==================== 第 8 題 ====================
      {
        num: 8,
        source: "學力架構仿寫-Q8",
        typeBadge: "🔵 概念＋簡算",
        concept: "識別「無直角標記」＋整體扣減法",
        guidingQuestion: "灰色三角形那兩條邊之間「有沒有畫直角符號」？沒有直角符號時，要怎麼用整個大梯形算出灰色面積？",
        original: {
          stem: "如圖，四邊形 ABCD 是直角梯形（角 A 和角 B 都是直角），圖上標示了各段長度（單位：公分）。\n請問中間灰色三角形 EDC 的面積是多少平方公分？",
          svg: svgTrapSubtract(6, 12, 8, 5, 10, 13),
          options: [
            { text: "63", tag: null, feedback: "防騙大師！10 和 13 之間沒有直角符號，改用「梯形 117 － 上白 24 － 下白 30 ＝ 63」完全正確！" },
            { text: "65", tag: "誤將未標記直角的兩邊直接相乘除以 2", feedback: "大陷阱！10 和 13 夾角「沒有直角符號」（不是 90°），不能偷算 10×13÷2＝65 喔！" },
            { text: "54", tag: "算出兩塊白色三角形面積和卻忘記從梯形扣除", feedback: "24＋30＝54 是「白色」兩塊三角形的面積和，還要用大梯形 117 扣掉 54 得 63！" },
            { text: "117", tag: "只算出整個大梯形面積（忘記扣除白色區域）", feedback: "(6＋12)×13÷2＝117 是整個梯形，必須扣掉上下兩塊白色直角三角形！" }
          ],
          answer: 0,
          explanationSvg: S.stepFlow("🚫 10 與 13 沒直角！改用「大梯形 － 兩塊白直角三角形」", [
            { title: "1. 大梯形面積", expr: "(6＋12)×13÷2＝117" },
            { title: "2. 兩白三角形", expr: "6×8÷2＋12×5÷2＝54" },
            { title: "3. 相減得灰色", expr: "117 － 54 ＝ 63", highlight: true }
          ], "切記：圖上沒畫直角符號，絕不可拿 10×13÷2！"),
          explanation: "一句話記住：灰色三角形的 10 和 13 沒直角符號不能相乘，改用梯形 117 扣掉兩白三角形 24 與 30 得 63！"
        },
        similar: [
          {
            stem: "如圖，四邊形 ABCD 是一塊直角梯形紙板（角 A 和角 B 都是直角），圖上標示了各段長度（單位：公分）。\n請問灰色三角形 EDC 的面積是多少平方公分？",
            svg: svgTrapSubtract(8, 15, 6, 8, 10, 17),
            options: [
              { text: "85", tag: "誤將未標記直角的兩邊直接相乘除以 2", feedback: "10 和 17 之間沒有直角符號，不能算 10×17÷2＝85！請改用大梯形扣減！" },
              { text: "77", tag: null, feedback: "超精準！大梯形 (8＋15)×14÷2＝161，扣掉上白 24 與下白 60，161－84＝77！" },
              { text: "84", tag: "算出兩塊白色三角形面積和卻忘記從梯形扣除", feedback: "24＋60＝84 是兩塊「白色」面積，用整個梯形 161 減 84 才是灰色 77！" },
              { text: "161", tag: "只算出整個大梯形面積（忘記扣除白色區域）", feedback: "161 是整個梯形面積，還要扣掉兩塊白色直角三角形（24 和 60）喔！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("整體扣減法：梯形 － 上白 － 下白", [
              { title: "1. 大梯形", expr: "(8＋15)×14÷2＝161" },
              { title: "2. 兩白三角形", expr: "24 ＋ 60 ＝ 84" },
              { title: "3. 灰色面積", expr: "161 － 84 ＝ 77", highlight: true }
            ], "🚫 10 與 17 無直角標記，絕不能算 10×17÷2＝85！"),
            explanation: "一句話記住：10 和 17 沒直角符號，用大梯形 161 扣掉兩塊白三角形 (24＋60)＝84 得 77！"
          },
          {
            stem: "如圖，四邊形 ABCD 是一個直角梯形花圃（角 A 和角 B 都是直角），各段長度標示如圖（單位：公分）。\n請問塗色灰色三角形 EDC 的面積是多少平方公分？",
            svg: svgTrapSubtract(4, 12, 3, 9, 5, 15),
            options: [
              { text: "37.5", tag: "誤將未標記直角的兩邊直接相乘除以 2", feedback: "5 和 15 夾角不是直角！不能直接算 5×15÷2＝37.5，要用大梯形扣減！" },
              { text: "60", tag: "算出兩塊白色三角形面積和卻忘記從梯形扣除", feedback: "6＋54＝60 是兩塊白色三角形面積和，大梯形 96 扣掉 60 才是灰色 36！" },
              { text: "36", tag: null, feedback: "太穩了！大梯形 (4＋12)×12÷2＝96，扣掉上白 6 和下白 54，得 96－60＝36！" },
              { text: "96", tag: "只算出整個大梯形面積（忘記扣除白色區域）", feedback: "96 是整個梯形面積，還沒扣掉上下兩塊白色直角三角形喔！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("大梯形高 3＋9＝12，整體扣掉兩白直角三角形", [
              { title: "1. 大梯形", expr: "(4＋12)×12÷2＝96" },
              { title: "2. 兩白面積", expr: "6 ＋ 54 ＝ 60" },
              { title: "3. 灰色面積", expr: "96 － 60 ＝ 36", highlight: true }
            ], "✅ 沒直角符號就用整體扣減法 → 96 － 60 ＝ 36！"),
            explanation: "一句話記住：沒看到直角符號就別偷乘 5×15÷2，大梯形 96 扣掉兩白塊 6 與 54 就是 36！"
          }
        ]
      },

      // ==================== 第 9 題 ====================
      {
        num: 9,
        source: "學力架構仿寫-Q9",
        typeBadge: "🟢 純概念免算",
        concept: "直角三角形斜邊高補強（兩組底×高相等）",
        guidingQuestion: "為什麼這題直接算「兩條直角邊相乘 ÷ 斜邊」就好，完全不用先除以 2 再乘以 2？",
        original: {
          stem: "如圖是一個直角三角形，兩條直角邊長分別是 15 公分和 20 公分，斜邊長 25 公分，請問斜邊上的高 h 是多少公分？",
          svg: svgRightTriAlt("15", "20", "25", "h = ?", false),
          options: [
            { text: "6 公分", tag: "算出三角形面積後反求高忘記乘 2", feedback: "你算成 150÷25＝6 了！三角形面積要先乘 2（或直接算 15×20÷25＝12）！" },
            { text: "10 公分", tag: "誤將其中一股除以 2 當作高", feedback: "斜邊高不是 20÷2＝10，要用「兩股相乘 ÷ 斜邊」＝300÷25＝12！" },
            { text: "12 公分", tag: null, feedback: "完全正確！15×20 ＝ 25×h → 300÷25 ＝ 12 公分！" },
            { text: "17.5 公分", tag: "誤取兩直角邊平均數當作高", feedback: "斜邊高一定比最短的直角邊 15 公分還短，不可能 17.5 公分喔！" }
          ],
          answer: 2,
          explanationSvg: S.stepFlow("直角三角形面積守恆：兩股之積 ＝ 斜邊 × h", [
            { title: "1. 兩股相乘", expr: "15 × 20 ＝ 300" },
            { title: "2. 除以斜邊", expr: "300 ÷ 25 ＝ 12", highlight: true }
          ], "✅ h ＝ 12 公分（完全跳過除 2 又乘 2，杜絕錯選 6！）"),
          explanation: "一句話記住：直角三角形兩組「底×高」相等，直接算 15×20÷25＝12 公分！"
        },
        similar: [
          {
            stem: "如圖是一個直角三角形，兩條直角邊長分別是 21 公分和 28 公分，斜邊長 35 公分，請問斜邊上的高 h 是多少公分？",
            svg: svgRightTriAlt("21", "28", "35", "h = ?", false),
            options: [
              { text: "8.4 公分", tag: "算出三角形面積後反求高忘記乘 2", feedback: "忘記乘 2 囉！直接算 21×28÷35 ＝ 588÷35 ＝ 16.8 公分！" },
              { text: "16.8 公分", tag: null, feedback: "超穩！兩股相乘除以斜邊：21×28÷35＝588÷35＝16.8 公分！" },
              { text: "14 公分", tag: "誤將其中一股除以 2 當作高", feedback: "不是 28÷2＝14，應該用面積守恆算 21×28÷35＝16.8！" },
              { text: "24.5 公分", tag: "誤取兩直角邊平均數當作高", feedback: "斜邊高必定小於較短直角邊 21 公分喔！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("面積守恆：21 × 28 ＝ 35 × h", [
              { title: "1. 兩股之積", expr: "21 × 28 ＝ 588" },
              { title: "2. 除以斜邊 35", expr: "588 ÷ 35 ＝ 16.8", highlight: true }
            ], "✅ h ＝ 16.8 公分！"),
            explanation: "一句話記住：用「兩股相乘 ÷ 斜邊」直接求斜邊高：21×28÷35＝16.8 公分！"
          },
          {
            stem: "如圖是一個直角三角形，兩條直角邊長分別是 30 公分和 40 公分，斜邊長 50 公分，請問斜邊上的高 h 是多少公分？",
            svg: svgRightTriAlt("30", "40", "50", "h = ?", false),
            options: [
              { text: "24 公分", tag: null, feedback: "秒殺！30×40＝1200，1200÷50＝24 公分！" },
              { text: "12 公分", tag: "算出三角形面積後反求高忘記乘 2", feedback: "600÷50＝12 少了乘以 2！直接算 30×40÷50＝24 才對！" },
              { text: "20 公分", tag: "誤將其中一股除以 2 當作高", feedback: "斜邊高不是 40÷2，而是 30×40÷50＝24 公分！" },
              { text: "35 公分", tag: "誤取兩直角邊平均數當作高", feedback: "斜邊上的高一定比兩股 30 和 40 都短喔！" }
            ],
            answer: 0,
            explanationSvg: S.stepFlow("兩股相乘 ÷ 斜邊 ＝ 斜邊上的高", [
              { title: "1. 兩股相乘", expr: "30 × 40 ＝ 1200" },
              { title: "2. 除以斜邊 50", expr: "1200 ÷ 50 ＝ 24", highlight: true }
            ], "✅ h ＝ 24 公分！"),
            explanation: "一句話記住：直角三角形斜邊高 ＝ 兩股相乘 ÷ 斜邊 ＝ 30×40÷50＝24 公分！"
          }
        ]
      },

      // ==================== 第 10 題 ====================
      {
        num: 10,
        source: "學力架構仿寫-Q10",
        typeBadge: "🔵 概念＋簡算",
        concept: "雙底雙高反推鄰邊→周長補強",
        guidingQuestion: "看到求「周長」先提醒自己：只加外框四條實線邊，絕不把虛線的高直接當邊長加進去！",
        original: {
          stem: "如圖，平行四邊形 ABCD 的面積是 288 平方公分，其中一條邊 AB 長 24 公分，另一組對邊 BC 上的高是 16 公分。\n請問這個平行四邊形的周長是多少公分？",
          svg: svgParaAreaToPerim(24, 16, 288),
          options: [
            { text: "80 公分", tag: "誤把高直接當作鄰邊算周長", feedback: "16 公分是高不是鄰邊！先用 288÷16＝18 算出未知鄰邊，再求周長！" },
            { text: "84 公分", tag: null, feedback: "完全正確！未知鄰邊＝288÷16＝18 公分，周長＝(24＋18)×2＝84 公分！" },
            { text: "42 公分", tag: "求周長忘記乘以 2", feedback: "24＋18＝42 只有兩條鄰邊，四條邊的周長要 ×2＝84 公分！" },
            { text: "72 公分", tag: "誤將未知鄰邊乘以 4 當作周長", feedback: "對邊分別是 24 和 18，周長是 (24＋18)×2＝84 公分，不是 18×4！" }
          ],
          answer: 1,
          explanationSvg: S.stepFlow("面積 ÷ 高 ＝ 未知鄰邊 → 再算四條實線邊周長", [
            { title: "1. 反推未知鄰邊", expr: "288 ÷ 16 ＝ 18" },
            { title: "2. 兩鄰邊相加", expr: "24 ＋ 18 ＝ 42" },
            { title: "3. 乘 2 得周長", expr: "42 × 2 ＝ 84 公分", highlight: true }
          ], "⚠️ 只加實線四條邊，不把虛線高 16 當邊長！"),
          explanation: "一句話記住：先用面積 288÷高 16＝18 求出實線鄰邊，再算四邊周長 (24＋18)×2＝84 公分！"
        },
        similar: [
          {
            stem: "如圖，平行四邊形 ABCD 的面積是 300 平方公分，其中一條邊 AB 長 25 公分，另一組對邊 BC 上的高是 15 公分。\n請問這個平行四邊形的周長是多少公分？",
            svg: svgParaAreaToPerim(25, 15, 300),
            options: [
              { text: "80 公分", tag: "誤把高直接當作鄰邊算周長", feedback: "(25＋15)×2＝80 把高 15 當邊長了！鄰邊＝300÷15＝20 公分！" },
              { text: "45 公分", tag: "求周長忘記乘以 2", feedback: "25＋20＝45 只有半圈，記得乘以 2 才是完整周長 90 公分！" },
              { text: "90 公分", tag: null, feedback: "太棒了！鄰邊＝300÷15＝20 公分，周長＝(25＋20)×2＝90 公分！" },
              { text: "60 公分", tag: "誤把高乘以 4 當作周長", feedback: "15 是高不是邊！四條實線邊是 25、20、25、20，合起來是 90 公分！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("反推未知鄰邊 20，再求四邊總長", [
              { title: "1. 面積÷高", expr: "300 ÷ 15 ＝ 20" },
              { title: "2. 周長", expr: "(25 ＋ 20) × 2 ＝ 90", highlight: true }
            ], "✅ 周長 ＝ 90 公分！"),
            explanation: "一句話記住：先求未知鄰邊 300÷15＝20 公分，再算周長 (25＋20)×2＝90 公分！"
          },
          {
            stem: "如圖，平行四邊形 ABCD 的面積是 270 平方公分，其中一條邊 AB 長 20 公分，另一組對邊 BC 上的高是 15 公分。\n請問這個平行四邊形的周長是多少公分？",
            svg: svgParaAreaToPerim(20, 15, 270),
            options: [
              { text: "76 公分", tag: null, feedback: "零失誤！未知鄰邊＝270÷15＝18 公分，周長＝(20＋18)×2＝76 公分！" },
              { text: "70 公分", tag: "誤把高直接當作鄰邊算周長", feedback: "15 是虛線高！用 270÷15＝18 求出實線鄰邊後再算周長喔！" },
              { text: "38 公分", tag: "求周長忘記乘以 2", feedback: "20＋18＝38 只有兩條邊，周長要 ×2＝76 公分！" },
              { text: "72 公分", tag: "誤將未知鄰邊乘以 4 當作周長", feedback: "四條邊不是都 18 公分，是兩條 20 和兩條 18，周長 76 公分！" }
            ],
            answer: 0,
            explanationSvg: S.stepFlow("反推實線鄰邊 18 → 四邊相加得周長", [
              { title: "1. 面積÷高", expr: "270 ÷ 15 ＝ 18" },
              { title: "2. 四邊周長", expr: "(20 ＋ 18) × 2 ＝ 76", highlight: true }
            ], "✅ 周長 ＝ 76 公分！"),
            explanation: "一句話記住：由面積 270÷高 15＝18 推出實線鄰邊，周長就是 (20＋18)×2＝76 公分！"
          }
        ]
      }
    ]
  };
})();
