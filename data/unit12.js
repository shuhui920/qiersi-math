// =========================================================================
// 第 12 回：第 9 單元(上) 底高辨識與基本圖形面積（學力架構・全新改數原創題庫＋圖表破題版）
// 10 題同架構改數主體題 ＋ 20 題變式類似題 ＝ 30 題（每題附專屬 SVG 圖解與選項迷思標籤）
// =========================================================================
(function () {
  var S = window.MATH_SVG;

  // 題目／解析輔助 SVG：三圖形等底比高（Q1 解析）
  function svgCompareThreeHeights(base, h, names) {
    // names: [rectName, sameHParaName, slantParaName]
    return (
      '<svg viewBox="0 0 540 190" xmlns="http://www.w3.org/2000/svg" class="exp-svg">' +
      '<rect width="540" height="190" rx="12" fill="#f8fafc" stroke="#e2e8f0"/>' +
      '<text x="270" y="23" text-anchor="middle" font-size="14" font-weight="800" fill="#1d4ed8">📏 底都是 ' + base + ' 公分，免算面積直接比「垂直高度」！</text>' +
      '<line x1="26" y1="54" x2="514" y2="54" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="5 4"/>' +
      '<line x1="26" y1="134" x2="514" y2="134" stroke="#94a3b8" stroke-width="1.6"/>' +
      // 圖1 長方形
      '<rect x="44" y="54" width="110" height="80" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.2"/>' +
      '<text x="99" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">' + names[0] + '</text>' +
      '<text x="99" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8">底' + base + '、高＝' + h + '</text>' +
      // 圖2 同高平行四邊形
      '<polygon points="212,54 322,54 294,134 184,134" fill="#dcfce7" stroke="#059669" stroke-width="2.2"/>' +
      '<line x1="212" y1="54" x2="212" y2="134" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<rect x="212" y="124" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
      '<text x="256" y="96" text-anchor="middle" font-size="14" font-weight="900" fill="#065f46">' + names[1] + '</text>' +
      '<text x="242" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#059669">底' + base + '、高＝' + h + '</text>' +
      // 圖3 鄰邊為h的歪斜平行四邊形（高較矮！）
      '<polygon points="402,76 512,76 474,134 364,134" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>' +
      '<line x1="402" y1="76" x2="402" y2="134" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<rect x="402" y="124" width="10" height="10" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
      '<text x="444" y="110" text-anchor="middle" font-size="14" font-weight="900" fill="#92400e">' + names[2] + '</text>' +
      '<text x="372" y="102" text-anchor="end" font-size="11.5" font-weight="800" fill="#b45309">斜邊' + h + '</text>' +
      '<text x="430" y="152" text-anchor="middle" font-size="12" font-weight="800" fill="#dc2626">高＜' + h + '（最矮！）</text>' +
      '<text x="270" y="177" text-anchor="middle" font-size="13.5" font-weight="900" fill="#059669">✅ 結論：' + names[0] + ' ＝ ' + names[1] + '，且大於 ' + names[2] + '！</text>' +
      '</svg>'
    );
  }

  // Q2 題目圖：平行四邊形字母邊長與高（含干擾對角線）
  function svgParallelogramVars(topLbl, sideLbl, diagLbl, heightLbl, verts) {
    return (
      '<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      '<polygon points="145,42 355,42 305,146 95,146" fill="#eff6ff" stroke="#1d4ed8" stroke-width="2.5"/>' +
      // 對角線（干擾線）
      '<line x1="145" y1="42" x2="305" y2="146" stroke="#64748b" stroke-width="1.8" stroke-dasharray="5 4"/>' +
      // 垂直高
      '<line x1="145" y1="42" x2="145" y2="146" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>' +
      '<rect x="145" y="133" width="13" height="13" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      // 頂點名
      '<text x="134" y="36" text-anchor="end" font-size="15" font-weight="900" fill="#0f172a">' + verts[0] + '</text>' +
      '<text x="364" y="36" text-anchor="start" font-size="15" font-weight="900" fill="#0f172a">' + verts[1] + '</text>' +
      '<text x="315" y="160" text-anchor="start" font-size="15" font-weight="900" fill="#0f172a">' + verts[2] + '</text>' +
      '<text x="86" y="160" text-anchor="end" font-size="15" font-weight="900" fill="#0f172a">' + verts[3] + '</text>' +
      // 邊長字母
      '<text x="250" y="33" text-anchor="middle" font-size="17" font-weight="900" fill="#1d4ed8">' + topLbl + '</text>' +
      '<text x="106" y="96" text-anchor="end" font-size="17" font-weight="900" fill="#0f172a">' + sideLbl + '</text>' +
      '<text x="160" y="102" font-size="17" font-weight="900" fill="#dc2626">' + heightLbl + '</text>' +
      '<text x="242" y="95" font-size="16" font-weight="800" fill="#475569">' + diagLbl + '</text>' +
      '<text x="444" y="176" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">（單位：公分）</text>' +
      '</svg>'
    );
  }

  // Q3 / Q10 題目圖：鈍角三角形外側高
  function svgObtuseTri(baseLbl, extLbl, heightLbl, slantLbl, flipRight) {
    if (!flipRight) {
      return (
        '<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
        '<rect width="460" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
        '<polygon points="95,40 190,144 375,144" fill="#bfdbfe" fill-opacity="0.75" stroke="#1d4ed8" stroke-width="2.6"/>' +
        '<line x1="95" y1="144" x2="190" y2="144" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/>' +
        '<line x1="95" y1="40" x2="95" y2="144" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>' +
        '<rect x="95" y="131" width="13" height="13" fill="none" stroke="#dc2626" stroke-width="2"/>' +
        '<text x="282" y="166" text-anchor="middle" font-size="17" font-weight="900" fill="#1d4ed8">' + baseLbl + '</text>' +
        '<text x="142" y="166" text-anchor="middle" font-size="16" font-weight="800" fill="#64748b">' + extLbl + '</text>' +
        '<text x="84" y="96" text-anchor="end" font-size="17" font-weight="900" fill="#dc2626">' + heightLbl + '</text>' +
        '<text x="160" y="88" font-size="16" font-weight="800" fill="#0f172a">' + slantLbl + '</text>' +
        '<text x="444" y="176" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">（單位：公分）</text>' +
        '</svg>'
      );
    }
    return (
      '<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      '<polygon points="365,40 85,144 270,144" fill="#bfdbfe" fill-opacity="0.75" stroke="#1d4ed8" stroke-width="2.6"/>' +
      '<line x1="270" y1="144" x2="365" y2="144" stroke="#64748b" stroke-width="2" stroke-dasharray="5 4"/>' +
      '<line x1="365" y1="40" x2="365" y2="144" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5 3"/>' +
      '<rect x="352" y="131" width="13" height="13" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<text x="178" y="166" text-anchor="middle" font-size="17" font-weight="900" fill="#1d4ed8">' + baseLbl + '</text>' +
      '<text x="318" y="166" text-anchor="middle" font-size="16" font-weight="800" fill="#64748b">' + extLbl + '</text>' +
      '<text x="376" y="96" text-anchor="start" font-size="17" font-weight="900" fill="#dc2626">' + heightLbl + '</text>' +
      '<text x="296" y="88" font-size="16" font-weight="800" fill="#0f172a">' + slantLbl + '</text>' +
      '<text x="444" y="176" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">（單位：公分）</text>' +
      '</svg>'
    );
  }

  // Q4 題目圖：長方形內塗色鈍角三角形（非水平底）
  function svgRectShadedTri(aLbl, bLbl, cLbl, mode) {
    if (mode === "left") {
      return (
        '<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
        '<rect width="460" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
        '<rect x="115" y="34" width="230" height="118" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>' +
        '<polygon points="115,34 115,104 345,152" fill="#93c5fd" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="2.5"/>' +
        '<rect x="115" y="139" width="13" height="13" fill="none" stroke="#dc2626" stroke-width="2"/>' +
        '<line x1="115" y1="34" x2="115" y2="104" stroke="#1d4ed8" stroke-width="4.5"/>' +
        '<text x="100" y="74" text-anchor="end" font-size="17" font-weight="900" fill="#1d4ed8">' + aLbl + '</text>' +
        '<text x="100" y="134" text-anchor="end" font-size="16" font-weight="800" fill="#64748b">' + bLbl + '</text>' +
        '<text x="230" y="174" text-anchor="middle" font-size="17" font-weight="900" fill="#dc2626">' + cLbl + '</text>' +
        '<text x="444" y="178" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">（單位：公分）</text>' +
        '</svg>'
      );
    } else if (mode === "right") {
      return (
        '<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
        '<rect width="460" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
        '<rect x="115" y="34" width="230" height="118" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>' +
        '<polygon points="345,34 345,104 115,152" fill="#93c5fd" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="2.5"/>' +
        '<rect x="332" y="139" width="13" height="13" fill="none" stroke="#dc2626" stroke-width="2"/>' +
        '<line x1="345" y1="34" x2="345" y2="104" stroke="#1d4ed8" stroke-width="4.5"/>' +
        '<text x="360" y="74" text-anchor="start" font-size="17" font-weight="900" fill="#1d4ed8">' + aLbl + '</text>' +
        '<text x="360" y="134" text-anchor="start" font-size="16" font-weight="800" fill="#64748b">' + bLbl + '</text>' +
        '<text x="230" y="174" text-anchor="middle" font-size="17" font-weight="900" fill="#dc2626">' + cLbl + '</text>' +
        '<text x="444" y="178" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">（單位：公分）</text>' +
        '</svg>'
      );
    }
    // top mode
    return (
      '<svg viewBox="0 0 460 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      '<rect x="115" y="42" width="230" height="112" fill="#f8fafc" stroke="#334155" stroke-width="2.2"/>' +
      '<polygon points="115,42 250,42 345,154" fill="#93c5fd" fill-opacity="0.72" stroke="#1d4ed8" stroke-width="2.5"/>' +
      '<rect x="332" y="42" width="13" height="13" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<line x1="115" y1="42" x2="250" y2="42" stroke="#1d4ed8" stroke-width="4.5"/>' +
      '<text x="182" y="33" text-anchor="middle" font-size="17" font-weight="900" fill="#1d4ed8">' + aLbl + '</text>' +
      '<text x="298" y="33" text-anchor="middle" font-size="16" font-weight="800" fill="#64748b">' + bLbl + '</text>' +
      '<text x="360" y="104" text-anchor="start" font-size="17" font-weight="900" fill="#dc2626">' + cLbl + '</text>' +
      '<text x="444" y="178" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">（單位：公分）</text>' +
      '</svg>'
    );
  }

  // Q5 題目圖：左三角形＋右對角線垂直平行四邊形
  function svgTriAndDiagPara(triB, triH, paraSide, paraDiag, paraHyp) {
    return (
      '<svg viewBox="0 0 540 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      // 左：三角形
      '<text x="135" y="24" text-anchor="middle" font-size="13.5" font-weight="900" fill="#1d4ed8">三角形</text>' +
      '<polygon points="120,46 52,146 218,146" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '<line x1="120" y1="46" x2="120" y2="146" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<rect x="120" y="134" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<text x="135" y="168" text-anchor="middle" font-size="15" font-weight="900" fill="#1d4ed8">' + triB + '</text>' +
      '<text x="134" y="102" font-size="15" font-weight="900" fill="#dc2626">' + triH + '</text>' +
      // 分隔線
      '<line x1="270" y1="20" x2="270" y2="170" stroke="#e2e8f0" stroke-width="1.5"/>' +
      // 右：平行四邊形（垂直對角線切割兩個全等直角三角形）
      '<text x="405" y="24" text-anchor="middle" font-size="13.5" font-weight="900" fill="#059669">平行四邊形</text>' +
      // 頂點：左垂直邊 (325,95)-(325,155) 長 paraSide，垂直對角線 (325,95)-(475,95) 長 paraDiag？
      // 為了像常見斜立平行四邊形：左底(315,148)、右上(405,48)、左下斜邊 paraHyp、右垂直高/對角線！
      // 更直覺畫法：把兩條平行邊畫成垂直左右兩邊，對角線畫成水平虛線，直角超級清楚！
      // 頂點：(330,86) -> (460,42) -> (460,108) -> (330,152)
      // 檢查：左邊(330,86)到(330,152)是鉛直長66；對角線(330,86)到(460,108)不是水平。
      // 讓對角線完全水平：(330,96) 到 (460,96)！
      // 左邊從 (330,96) 往下到 (330,154)（長58），右邊從 (460,38) 往下到 (460,96)（長58）！
      // 檢查四邊形：(330,96)-(460,38)-(460,96)-(330,154) 是完美平行四邊形！
      // 對角線 (330,96)-(460,96) 與左右兩邊 (330,96)-(330,154) 和 (460,38)-(460,96) 完全成 90 度直角！
      '<polygon points="330,96 460,38 460,96 330,154" fill="#dcfce7" stroke="#059669" stroke-width="2.4"/>' +
      '<line x1="330" y1="96" x2="460" y2="96" stroke="#dc2626" stroke-width="2.3" stroke-dasharray="5 3"/>' +
      '<rect x="330" y="96" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<rect x="448" y="84" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<text x="318" y="130" text-anchor="end" font-size="15" font-weight="900" fill="#059669">' + paraSide + '</text>' +
      '<text x="472" y="72" text-anchor="start" font-size="15" font-weight="900" fill="#059669">' + paraSide + '</text>' +
      '<text x="395" y="90" text-anchor="middle" font-size="15" font-weight="900" fill="#dc2626">' + paraDiag + '</text>' +
      '<text x="405" y="142" text-anchor="middle" font-size="14" font-weight="800" fill="#475569">' + paraHyp + '</text>' +
      '<text x="524" y="180" text-anchor="end" font-size="11.5" font-weight="700" fill="#64748b">（單位：公分）</text>' +
      '</svg>'
    );
  }

  // Q6 題目圖：同底雙三角形
  function svgSharedBaseTwoTris(baseNum, h1, h2) {
    return (
      '<svg viewBox="0 0 460 195" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:440px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="460" height="195" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      '<polygon points="85,96 375,96 200,32" fill="#dbeafe" fill-opacity="0.75" stroke="#1d4ed8" stroke-width="2.4"/>' +
      '<polygon points="85,96 375,96 270,172" fill="#dcfce7" fill-opacity="0.75" stroke="#059669" stroke-width="2.4"/>' +
      '<line x1="85" y1="96" x2="375" y2="96" stroke="#0f172a" stroke-width="3.2"/>' +
      // 上高
      '<line x1="200" y1="32" x2="200" y2="96" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<rect x="200" y="84" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<text x="190" y="68" text-anchor="end" font-size="15" font-weight="900" fill="#dc2626">' + h1 + '</text>' +
      // 下高
      '<line x1="270" y1="96" x2="270" y2="172" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<rect x="270" y="96" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<text x="288" y="138" font-size="15" font-weight="900" fill="#dc2626">' + h2 + '</text>' +
      // 共用底
      '<text x="135" y="116" text-anchor="middle" font-size="15" font-weight="900" fill="#0f172a">底 ' + baseNum + '</text>' +
      '<text x="444" y="182" text-anchor="end" font-size="12" font-weight="700" fill="#64748b">（單位：公分）</text>' +
      '</svg>'
    );
  }

  // Q7 題目圖：正三角形＋正方形＋長方形貼合圖
  function svgJoinedShapes(triPerim, rectLen) {
    return (
      '<svg viewBox="0 0 480 185" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:460px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="480" height="185" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      // 正三角形（右邊在 x=145, y=48..138, 邊長90, 左頂點 x=145-78=67, y=93）
      '<polygon points="67,93 145,48 145,138" fill="#fef3c7" stroke="#d97706" stroke-width="2.4"/>' +
      // 正方形（x=145..235, y=48..138）
      '<rect x="145" y="48" width="90" height="90" fill="#dcfce7" stroke="#059669" stroke-width="2.4"/>' +
      // 長方形（x=235..410, y=48..138）
      '<rect x="235" y="48" width="175" height="90" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.4"/>' +
      // 共用邊標記（紅粗線）
      '<line x1="145" y1="48" x2="145" y2="138" stroke="#e11d48" stroke-width="3.2"/>' +
      '<line x1="235" y1="48" x2="235" y2="138" stroke="#e11d48" stroke-width="3.2"/>' +
      '<text x="115" y="98" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400e">正三角形</text>' +
      '<text x="106" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="#b45309">周長 ' + triPerim + ' 公分</text>' +
      '<text x="190" y="98" text-anchor="middle" font-size="13.5" font-weight="800" fill="#065f46">正方形</text>' +
      '<text x="322" y="98" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1e3a8a">長方形</text>' +
      '<text x="322" y="38" text-anchor="middle" font-size="15" font-weight="900" fill="#1d4ed8">' + rectLen + ' 公分</text>' +
      '</svg>'
    );
  }

  // Q8 題目圖：梯形木板示意圖
  function svgTrapezoidBasic() {
    return (
      '<svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:400px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="420" height="155" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      '<polygon points="145,36 275,36 335,122 85,122" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>' +
      '<line x1="145" y1="36" x2="145" y2="122" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>' +
      '<rect x="145" y="110" width="12" height="12" fill="none" stroke="#dc2626" stroke-width="2"/>' +
      '<text x="210" y="27" text-anchor="middle" font-size="14" font-weight="900" fill="#059669">上底</text>' +
      '<text x="210" y="142" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">下底</text>' +
      '<text x="164" y="84" font-size="14" font-weight="900" fill="#dc2626">高</text>' +
      '</svg>'
    );
  }

  // Q9 題目圖：同邊長不同高的兩個平行四邊形
  function svgSameSidesDiffHeight(s1, s2, hA, hB) {
    var topA = hA >= hB ? 44 : 74;
    var topB = hB >= hA ? 44 : 74;
    var dxA = hA >= hB ? 24 : 58;
    var dxB = hB >= hA ? 24 : 58;
    return (
      '<svg viewBox="0 0 520 175" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:500px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="520" height="175" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      // 甲
      '<polygon points="' + (65 + dxA) + ',' + topA + ' ' + (195 + dxA) + ',' + topA + ' 195,134 65,134" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.3"/>' +
      '<line x1="' + (65 + dxA) + '" y1="' + topA + '" x2="' + (65 + dxA) + '" y2="134" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<rect x="' + (65 + dxA) + '" y="123" width="11" height="11" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
      '<text x="148" y="102" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">甲</text>' +
      '<text x="' + (65 + dxA + 28) + '" y="' + Math.round((topA + 134) / 2) + '" font-size="13" font-weight="900" fill="#dc2626">高' + hA + '</text>' +
      '<text x="130" y="154" text-anchor="middle" font-size="13.5" font-weight="800" fill="#1d4ed8">底 ' + s1 + '</text>' +
      '<text x="58" y="104" text-anchor="end" font-size="13" font-weight="800" fill="#334155">邊' + s2 + '</text>' +
      // 乙
      '<polygon points="' + (315 + dxB) + ',' + topB + ' ' + (445 + dxB) + ',' + topB + ' 445,134 315,134" fill="#dcfce7" stroke="#059669" stroke-width="2.3"/>' +
      '<line x1="' + (315 + dxB) + '" y1="' + topB + '" x2="' + (315 + dxB) + '" y2="134" stroke="#dc2626" stroke-width="2" stroke-dasharray="4 3"/>' +
      '<rect x="' + (315 + dxB) + '" y="123" width="11" height="11" fill="none" stroke="#dc2626" stroke-width="1.8"/>' +
      '<text x="398" y="108" text-anchor="middle" font-size="15" font-weight="900" fill="#065f46">乙</text>' +
      '<text x="' + (315 + dxB + 28) + '" y="' + Math.round((topB + 134) / 2 + 4) + '" font-size="13" font-weight="900" fill="#dc2626">高' + hB + '</text>' +
      '<text x="380" y="154" text-anchor="middle" font-size="13.5" font-weight="800" fill="#059669">底 ' + s1 + '</text>' +
      '<text x="308" y="108" text-anchor="end" font-size="13" font-weight="800" fill="#334155">邊' + s2 + '</text>' +
      '<text x="506" y="166" text-anchor="end" font-size="11.5" font-weight="700" fill="#64748b">（單位：公分）</text>' +
      '</svg>'
    );
  }

  window.UNIT_DATA_REGISTRY["12"] = {
    unitId: "12",
    unitTitle: "第 9 單元(上)：底高辨識與基本圖形面積",
    roundLabel: "第 12 回",
    summaryFocus: "核心概念：底與高必須互相垂直、鈍角三角形外側高辨識與基本圖形面積公式推導",
    questions: [
      // ==================== 第 1 題 ====================
      {
        num: 1,
        source: "學力架構仿寫-Q1",
        typeBadge: "🟢 純概念免算",
        concept: "等底等高＋垂線段最短（斜邊＞高）",
        guidingQuestion: "三個圖形的底邊都一樣長，不用算面積！誰的「垂直高度」比斜邊短？",
        original: {
          stem: "平行四邊形乙和平行四邊形丙都不是長方形。\n　長方形甲的長是 20 公分、寬是 14 公分；\n　平行四邊形乙的底邊是 20 公分、高是 14 公分；\n　平行四邊形丙的底邊是 20 公分、鄰邊是 14 公分。\n下列關於甲、乙、丙三個圖形面積大小順序的描述，何者正確？",
          options: [
            { text: "甲＝乙，乙＞丙", tag: null, feedback: "完全正確！甲和乙都是底 20、高 14 所以相等；丙的鄰邊 14 是斜的，垂直高必小於 14，所以丙最小！" },
            { text: "甲＝乙，乙＜丙", tag: "誤以為歪斜鄰邊的高比斜邊長", feedback: "斜邊一定比垂直高長！丙的鄰邊斜著站是 14，它的垂直高度一定比 14 矮喔！" },
            { text: "甲＞乙，乙＞丙", tag: "誤以為長方形面積大於同底同高的平行四邊形", feedback: "長方形甲和平行四邊形乙都是底 20、高 14，剪貼就能拼成一樣大，所以甲＝乙！" },
            { text: "甲＞乙，乙＝丙", tag: "把平行四邊形鄰邊誤當作高", feedback: "鄰邊不是高！丙不是長方形，斜著的鄰邊 14 會讓高小於 14，所以乙＞丙！" }
          ],
          answer: 0,
          explanationSvg: svgCompareThreeHeights(20, 14, ["甲", "乙", "丙"]),
          explanation: "一句話記住：底都是 20 免硬算，甲和乙的高都是 14 所以相等，丙的斜邊 14 必使高小於 14！"
        },
        similar: [
          {
            stem: "平行四邊形乙和平行四邊形丙都不是長方形。\n　長方形甲的長是 24 公分、寬是 10 公分；\n　平行四邊形乙的底邊是 24 公分、鄰邊是 10 公分；\n　平行四邊形丙的底邊是 24 公分、高是 10 公分。\n下列關於甲、乙、丙三個圖形面積大小的描述，何者正確？",
            options: [
              { text: "甲＝乙，乙＞丙", tag: "把平行四邊形鄰邊誤當作高", feedback: "看仔細題目！這次是「乙」給鄰邊 10（高＜10），「丙」才給高 10 喔！" },
              { text: "甲＝丙，丙＞乙", tag: null, feedback: "沒被調包騙到！甲和丙都是底 24、高 10 所以相等，乙的鄰邊 10 斜著站，高最矮！" },
              { text: "甲＞丙，丙＞乙", tag: "誤以為長方形面積大於同底同高的平行四邊形", feedback: "等底等高的長方形和平行四邊形面積完全相等，所以甲＝丙！" },
              { text: "甲＝丙，丙＜乙", tag: "誤以為歪斜鄰邊的高比斜邊長", feedback: "歪斜的鄰邊 10 站不直，垂直高度一定比 10 短，所以乙比丙小！" }
            ],
            answer: 1,
            explanationSvg: svgCompareThreeHeights(24, 10, ["甲", "丙", "乙"]),
            explanation: "一句話記住：甲和丙同為底 24、高 10 所以相等；乙的鄰邊 10 是斜邊，垂直高度小於 10 故最小！"
          },
          {
            stem: "平行四邊形甲和平行四邊形丙都不是長方形。\n　平行四邊形甲的底邊是 16 公分、鄰邊是 11 公分；\n　長方形乙的長是 16 公分、寬是 11 公分；\n　平行四邊形丙的底邊是 16 公分、高是 11 公分。\n下列關於甲、乙、丙面積大小的描述，何者正確？",
            options: [
              { text: "乙＞丙，丙＞甲", tag: "誤以為長方形面積大於同底同高的平行四邊形", feedback: "長方形乙和平行四邊形丙都是底 16、高 11，面積一樣大喔！" },
              { text: "乙＝丙，丙＜甲", tag: "誤以為歪斜鄰邊的高比斜邊長", feedback: "甲的鄰邊 11 斜斜的，垂直高一定小於 11，所以甲最小！" },
              { text: "甲＝乙，乙＝丙", tag: "把平行四邊形鄰邊誤當作高", feedback: "甲不是長方形，鄰邊 11 不是高，所以甲的面積比乙和丙都小！" },
              { text: "乙＝丙，丙＞甲", tag: null, feedback: "滿分判斷！乙和丙都是底 16、高 11 相等，甲的鄰邊 11 不是高所以面積最小！" }
            ],
            answer: 3,
            explanationSvg: svgCompareThreeHeights(16, 11, ["乙", "丙", "甲"]),
            explanation: "一句話記住：底都是 16 比垂直高，乙與丙的高都是 11 故相等，甲因鄰邊斜著站高＜11 最小！"
          }
        ]
      },

      // ==================== 第 2 題 ====================
      {
        num: 2,
        source: "學力架構仿寫-Q2",
        typeBadge: "🟢 純概念免算",
        concept: "垂直底高對應（平行四邊形對邊等長）",
        guidingQuestion: "口訣「找直角、踩底邊」：紅色直角符號垂直踩在哪條底邊上？那條邊的對面是哪個字母？",
        original: {
          stem: "如圖，下列哪個算式可以算出平行四邊形甲乙丙丁的面積是多少平方公分？",
          svg: svgParallelogramVars("m", "n", "k", "h", ["甲", "乙", "丙", "丁"]),
          options: [
            { text: "m × n", tag: "誤把鄰邊當作平行四邊形的高", feedback: "n 是斜著的鄰邊，和底邊沒有直角符號，不能拿來當高喔！" },
            { text: "m × h", tag: null, feedback: "完全正確！直角踩在底邊丙丁（對邊等長＝m）上，垂直高是 h，面積＝m×h！" },
            { text: "n × k", tag: "誤拿鄰邊乘對角線算面積", feedback: "n 和 k 之間沒有垂直關係，平行四邊形面積一定要用「互相垂直的底 × 高」！" },
            { text: "m × h ÷ 2", tag: "受對角線干擾誤把平行四邊形除以 2", feedback: "題目問的是「整個平行四邊形」，不是被切開的一半三角形，不用除以 2！" }
          ],
          answer: 1,
          explanationSvg: S.areaFigure("找直角、踩底邊：底＝m、垂直高＝h", "parallelogram", "m（對邊等長）", "h", "", "面積 ＝ m × h", "⚠️ 整個平行四邊形「不」除以 2！"),
          explanation: "一句話記住：找直角符號鎖定垂直高 h 與對應底邊 m（對邊等長），整個平行四邊形直接算 m×h！"
        },
        similar: [
          {
            stem: "如圖，下列哪個算式可以算出平行四邊形 ABCD 的面積是多少平方公分？",
            svg: svgParallelogramVars("p", "q", "r", "s", ["A", "B", "C", "D"]),
            options: [
              { text: "p × s", tag: null, feedback: "一秒命中！高 s 垂直踩在底邊 CD（長度＝對邊 p），面積就是 p×s！" },
              { text: "p × q", tag: "誤把鄰邊當作平行四邊形的高", feedback: "q 是斜邊不是高，必須找有直角符號的垂直線段 s！" },
              { text: "q × r", tag: "誤拿鄰邊乘對角線算面積", feedback: "r 是對角線，不是底邊對應的垂直高喔！" },
              { text: "p × s ÷ 2", tag: "受對角線干擾誤把平行四邊形除以 2", feedback: "只有三角形面積才要除以 2，整個平行四邊形直接底×高即可！" }
            ],
            answer: 0,
            explanationSvg: S.areaFigure("平行四邊形對邊等長：CD ＝ AB ＝ p", "parallelogram", "p", "s", "", "面積 ＝ p × s", "✅ 底 p × 對應垂直高 s（不除以 2）！"),
            explanation: "一句話記住：直角踩在底邊 CD（＝p），高是 s，平行四邊形面積就是 p×s！"
          },
          {
            stem: "如圖，下列哪個算式可以算出平行四邊形 PQRS 的面積是多少平方公分？",
            svg: svgParallelogramVars("w", "x", "y", "z", ["P", "Q", "R", "S"]),
            options: [
              { text: "w × x", tag: "誤把鄰邊當作平行四邊形的高", feedback: "x 是斜著的鄰邊，不是和底邊垂直的高！" },
              { text: "x × y", tag: "誤拿鄰邊乘對角線算面積", feedback: "x 和 y 沒有垂直，不能拿來相乘當面積！" },
              { text: "w × z ÷ 2", tag: "受對角線干擾誤把平行四邊形除以 2", feedback: "別被虛線對角線騙了！問整個平行四邊形面積不用 ÷ 2！" },
              { text: "w × z", tag: null, feedback: "超穩！直角對應底邊 RS（對邊＝w）與高 z，面積就是 w×z！" }
            ],
            answer: 3,
            explanationSvg: S.areaFigure("先找直角再對底邊：底＝w、高＝z", "parallelogram", "w", "z", "", "面積 ＝ w × z", "✅ 忽略干擾斜邊 x 和對角線 y，直接算 w × z！"),
            explanation: "一句話記住：只取有直角符號的垂直高 z 與對應底邊 w，整個平行四邊形面積為 w×z！"
          }
        ]
      },

      // ==================== 第 3 題 ====================
      {
        num: 3,
        source: "學力架構仿寫-Q3",
        typeBadge: "🟢 純概念免算",
        concept: "鈍角三角形外側高（虛線延長段不算底）",
        guidingQuestion: "那段虛線延長段有在藍色三角形裡面嗎？不在裡面的線段可以加進底邊裡嗎？",
        original: {
          stem: "如圖，下列哪個算式可以算出塗色部分三角形的面積是多少平方公分？",
          svg: svgObtuseTri("p", "q", "h", "s", false),
          options: [
            { text: "p × h", tag: "忘記三角形面積公式要除以 2", feedback: "找對底 p 和高 h 了，但這是「三角形」，公式最後一定要除以 2！" },
            { text: "p × h ÷ 2", tag: null, feedback: "完全正確！實線底邊是 p，外側垂直高是 h，虛線 q 不算底，面積＝p×h÷2！" },
            { text: "p × s ÷ 2", tag: "誤拿三角形斜邊當作高", feedback: "s 是斜邊沒有直角符號！外側的虛線 h 才是垂直於底邊延長線的高！" },
            { text: "(p ＋ q) × h ÷ 2", tag: "誤將虛線延長段加進底邊長度", feedback: "虛線 q 只是幫忙量高度的輔助延長線，不在塗色三角形裡面，不能加上 q！" }
          ],
          answer: 1,
          explanationSvg: S.areaFigure("鈍角三角形：虛線延長段 q 不算底！", "obtuse_triangle", "p（實線才算）", "h", "", "p × h ÷ 2", "🚫 別把外面的虛線 q 加進底邊！"),
          explanation: "一句話記住：虛線延長段 q 不在塗色三角形內不算底，只取實線底 p 和外高 h 算 p×h÷2！"
        },
        similar: [
          {
            stem: "如圖，下面哪一個算式可以算出藍色塗色三角形的面積（單位：平方公分）？",
            svg: svgObtuseTri("m", "n", "k", "t", false),
            options: [
              { text: "(m ＋ n) × k ÷ 2", tag: "誤將虛線延長段加進底邊長度", feedback: "n 是畫在三角形外面的虛線延長段，不是塗色三角形的底邊喔！" },
              { text: "m × t ÷ 2", tag: "誤拿三角形斜邊當作高", feedback: "t 是斜邊不是高，看直角符號才知道垂直高是 k！" },
              { text: "m × k ÷ 2", tag: null, feedback: "太準了！實線底 m 搭配外側垂直高 k，再除以 2 就是 m×k÷2！" },
              { text: "m × k", tag: "忘記三角形面積公式要除以 2", feedback: "差一步！三角形面積是「底×高÷2」，別忘了除以 2！" }
            ],
            answer: 2,
            explanationSvg: S.areaFigure("實線底 m ＋ 外側垂直高 k（虛線 n 忽略！）", "obtuse_triangle", "m", "k", "", "m × k ÷ 2", "✅ 塗色三角形面積 ＝ m × k ÷ 2！"),
            explanation: "一句話記住：只看塗色三角形的實線底 m 和直角外高 k，面積就是 m×k÷2！"
          },
          {
            stem: "如圖是一個鈍角三角形，請問哪個算式代表塗色三角形的面積是多少平方公分？",
            svg: svgObtuseTri("x", "y", "z", "w", true),
            options: [
              { text: "x × z ÷ 2", tag: null, feedback: "換到右邊也難不倒你！實線底是 x，右側外高是 z，面積＝x×z÷2！" },
              { text: "(x ＋ y) × z ÷ 2", tag: "誤將虛線延長段加進底邊長度", feedback: "虛線 y 在塗色三角形外面，只是延長線，千萬不能加進去！" },
              { text: "x × w ÷ 2", tag: "誤拿三角形斜邊當作高", feedback: "w 是斜邊沒有直角，垂直高度是外側的 z！" },
              { text: "x × z", tag: "忘記三角形面積公式要除以 2", feedback: "三角形面積一定要記得最後「÷ 2」喔！" }
            ],
            answer: 0,
            explanationSvg: S.areaFigure("外高在右邊原理完全相同：只取實線底 x 與高 z", "obtuse_triangle", "x", "z", "", "x × z ÷ 2", "✅ 面積 ＝ x × z ÷ 2（虛線 y 不算底）！"),
            explanation: "一句話記住：不管外高畫在左邊或右邊，延長虛線 y 都不是底，面積一定是 x×z÷2！"
          }
        ]
      },

      // ==================== 第 4 題 ====================
      {
        num: 4,
        source: "學力架構仿寫-Q4",
        typeBadge: "🟢 純概念免算",
        concept: "旋轉視角看非水平底與外側高",
        guidingQuestion: "把圖形轉 90 度看藍色三角形：底是哪一條實線邊？對面頂點垂直量到底邊延長線的距離是誰？",
        original: {
          stem: "如圖是一個長方形。請問下列哪個算式可以算出塗色部分三角形的面積是多少平方公分？",
          svg: svgRectShadedTri("m", "n", "w", "left"),
          options: [
            { text: "m × w", tag: "忘記三角形面積要除以 2", feedback: "底 m 和垂直外高 w 都找對了，但這是三角形，必須除以 2！" },
            { text: "m × w ÷ 2", tag: null, feedback: "空間視角滿分！把直立的 m 當底，對面頂點到左邊界的垂直距離正是長方形寬 w，面積＝m×w÷2！" },
            { text: "(m ＋ n) × w", tag: "誤算出整個長方形面積", feedback: "(m＋n)×w 是整個大長方形的面積，不是藍色三角形的面積喔！" },
            { text: "n × w ÷ 2", tag: "看錯底邊（誤把空白延長段當作底）", feedback: "n 是下面白色空白邊，藍色三角形真正的底邊是上面的實線 m！" }
          ],
          answer: 1,
          explanationSvg: S.areaFigure("轉 90° 來看：直立底＝m，垂直外高＝長方形寬 w", "obtuse_triangle", "m（直立底）", "w（橫向高）", "", "m × w ÷ 2", "✅ 底邊不一定要橫躺著！直立底 m 配橫向高 w！"),
          explanation: "一句話記住：轉個方向看，塗色三角形的底是實線 m、垂直外高是長方形寬 w，面積為 m×w÷2！"
        },
        similar: [
          {
            stem: "如圖是一個長方形紙板。請問哪一個算式可以算出藍色塗色三角形的面積是多少平方公分？",
            svg: svgRectShadedTri("p", "q", "k", "right"),
            options: [
              { text: "p × k ÷ 2", tag: null, feedback: "超棒！右側直立實線 p 當底，對面頂點到右邊界的垂直距離正是 k，面積＝p×k÷2！" },
              { text: "p × k", tag: "忘記三角形面積要除以 2", feedback: "底 p、高 k 都正確，別忘記三角形面積要「÷ 2」！" },
              { text: "(p ＋ q) × k", tag: "誤算出整個長方形面積", feedback: "這是整個長方形面積，題目只問藍色塗色三角形喔！" },
              { text: "q × k ÷ 2", tag: "看錯底邊（誤把空白延長段當作底）", feedback: "q 是空白邊不在塗色三角形上，塗色三角形的底邊是 p！" }
            ],
            answer: 0,
            explanationSvg: S.areaFigure("右邊直立底＝p，對面頂點到右邊垂直距離＝k", "obtuse_triangle", "p", "k", "", "p × k ÷ 2", "✅ 面積 ＝ p × k ÷ 2！"),
            explanation: "一句話記住：以右側實線 p 為底，橫向長方形寬 k 就是它的垂直外高，面積為 p×k÷2！"
          },
          {
            stem: "如圖是一塊長方形色紙。請問下列哪個算式能算出塗色三角形的面積是多少平方公分？",
            svg: svgRectShadedTri("x", "y", "h", "top"),
            options: [
              { text: "x × h", tag: "忘記三角形面積要除以 2", feedback: "這是三角形不是平行四邊形，記得除以 2 喔！" },
              { text: "(x ＋ y) × h", tag: "誤算出整個長方形面積", feedback: "(x＋y)×h 是整個長方形，不是塗色三角形！" },
              { text: "y × h ÷ 2", tag: "看錯底邊（誤把空白延長段當作底）", feedback: "y 是右上方空白邊的延長段，塗色三角形的底邊是左上方實線 x！" },
              { text: "x × h ÷ 2", tag: null, feedback: "完全正確！上方實線 x 為底，右下角頂點到上邊界的垂直距離正是 h，面積＝x×h÷2！" }
            ],
            answer: 3,
            explanationSvg: S.areaFigure("上方實線底＝x，垂直外高＝長方形高 h", "obtuse_triangle", "x", "h", "", "x × h ÷ 2", "✅ 空白段 y 只是延長線不算底 → x × h ÷ 2！"),
            explanation: "一句話記住：上方實線 x 是底，垂直邊 h 是外側高，塗色三角形面積就是 x×h÷2！"
          }
        ]
      },

      // ==================== 第 5 題 ====================
      {
        num: 5,
        source: "學力架構仿寫-Q5",
        typeBadge: "🟢 純概念免算",
        concept: "圖形分割重組（垂直對角線切出兩全等直角三角形）",
        guidingQuestion: "沿著右圖平行四邊形的紅色虛線剪開，會剪出兩個一模一樣的什麼三角形？它們合起來面積是多少？",
        original: {
          stem: "如圖，下面是小宇計算三角形面積和平行四邊形面積的算法和答案：\n　三角形面積：10 × 6 ÷ 2 ＝ 60 ÷ 2 ＝ 30，答：30 平方公分\n　平行四邊形面積：6 × 8 ＝ 48，答：48 平方公分\n請問哪個圖形的算法和答案都正確？",
          svg: svgTriAndDiagPara(10, 6, 6, 8, 10),
          options: [
            { text: "只有三角形面積正確", tag: "僵化迷思（誤認高必須垂直於水平底邊）", feedback: "看右圖！紅色虛線 8 和兩條長度 6 的邊成直角，平行四邊形被切成兩個 6×8÷2 的直角三角形，合起來就是 6×8＝48，也對喔！" },
            { text: "只有平行四邊形面積正確", tag: "三角形面積公式判讀錯誤", feedback: "左圖三角形底 10、垂直高 6，10×6÷2＝30 也完全正確喔！" },
            { text: "三角形面積和平行四邊形面積都正確", tag: null, feedback: "破除僵化思維！把 6 當底、垂直的 8 當高（或拆成兩個直角三角形），6×8＝48 完全正確，兩個都對！" },
            { text: "三角形面積和平行四邊形面積都錯誤", tag: "底高垂直對應概念模糊", feedback: "兩張圖的直角符號都準確對到對應的底與高，兩個算法其實都正確！" }
          ],
          answer: 2,
          explanationSvg: S.stepFlow("右圖把 6 當底、8 當垂直高（＝兩個全等直角三角形）", [
            { title: "左圖三角形", expr: "10 × 6 ÷ 2 ＝ 30 ✅" },
            { title: "右圖剪成兩半", expr: "2 個 (6×8÷2)" },
            { title: "合併平行四邊形", expr: "6 × 8 ＝ 48 ✅", highlight: true }
          ], "破除迷思：底不一定要平躺著，只要與高互相垂直就行！"),
          explanation: "一句話記住：右圖平行四邊形以 6 為底、垂直對角線 8 為高（兩個直角三角形合成），所以兩圖都正確！"
        },
        similar: [
          {
            stem: "如圖，下面是小晴計算三角形面積和平行四邊形面積的算法和答案：\n　三角形面積：12 × 5 ÷ 2 ＝ 60 ÷ 2 ＝ 30，答：30 平方公分\n　平行四邊形面積：5 × 12 ＝ 60，答：60 平方公分\n請問哪個圖形的算法和答案都正確？",
            svg: svgTriAndDiagPara(12, 5, 5, 12, 13),
            options: [
              { text: "三角形面積和平行四邊形面積都正確", tag: null, feedback: "完全正確！左圖 12×5÷2＝30 正確；右圖以 5 為底、垂直虛線 12 為高，5×12＝60 也完全正確！" },
              { text: "只有三角形面積正確", tag: "僵化迷思（誤認高必須垂直於水平底邊）", feedback: "右圖紅色虛線 12 和邊長 5 有直角符號！拆成兩個 5×12÷2 的三角形，合起來就是 5×12＝60！" },
              { text: "只有平行四邊形面積正確", tag: "三角形面積公式判讀錯誤", feedback: "左圖三角形底 12、高 5，12×5÷2＝30 也沒錯喔！" },
              { text: "三角形面積和平行四邊形面積都錯誤", tag: "底高垂直對應概念模糊", feedback: "兩邊都找對了互相垂直的底和高，算式也正確！" }
            ],
            answer: 0,
            explanationSvg: S.stepFlow("雙圖檢驗：直角符號對應的兩邊才是真底高", [
              { title: "左圖三角形", expr: "12 × 5 ÷ 2 ＝ 30 ✅" },
              { title: "右圖平行四邊形", expr: "底 5 ⊥ 高 12" },
              { title: "結果檢核", expr: "5 × 12 ＝ 60 ✅", highlight: true }
            ], "斜邊 13 只是干擾數字，5 和 12 互相垂直 → 兩題都對！"),
            explanation: "一句話記住：右圖 5 與 12 互成直角，平行四邊形面積就是 5×12＝60，兩題都正確！"
          },
          {
            stem: "如圖，下面是阿豪計算三角形面積和平行四邊形面積的算法和答案：\n　三角形面積：8 × 6 ＝ 48，答：48 平方公分\n　平行四邊形面積：9 × 12 ＝ 108，答：108 平方公分\n請問哪個圖形的算法和答案都正確？",
            svg: svgTriAndDiagPara(8, 6, 9, 12, 15),
            options: [
              { text: "只有三角形面積正確", tag: "忘記三角形面積要除以 2 且誤判平行四邊形", feedback: "剛好相反！左圖三角形忘了 ÷2（應為 24），右圖平行四邊形 9×12＝108 才是正確的！" },
              { text: "只有平行四邊形面積正確", tag: null, feedback: "眼力超精準！左圖三角形漏了除以 2 算錯，右圖 9 與 12 垂直（9×12＝108）完全正確！" },
              { text: "三角形面積和平行四邊形面積都正確", tag: "忘記檢查三角形面積是否除以 2", feedback: "左圖三角形只寫 8×6＝48，忘了除以 2 喔！" },
              { text: "三角形面積和平行四邊形面積都錯誤", tag: "僵化迷思（誤認高必須垂直於水平底邊）", feedback: "右圖平行四邊形的邊 9 和虛線 12 成直角，9×12＝108 是正確的！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("逐一檢驗：誰漏了 ÷2？誰的垂直底高對了？", [
              { title: "左圖三角形", expr: "8×6 漏 ÷2 ❌（應 24）" },
              { title: "右圖平行四邊形", expr: "底 9 ⊥ 高 12" },
              { title: "結論", expr: "僅平行四邊形正確 ✅", highlight: true }
            ], "看仔細每一行的公式與直角符號，不盲猜！"),
            explanation: "一句話記住：左圖三角形忘記除以 2 算錯，右圖底 9 垂直高 12 得 108 正確，故僅平行四邊形對！"
          }
        ]
      },

      // ==================== 第 6 題 ====================
      {
        num: 6,
        source: "學力架構仿寫-Q6",
        typeBadge: "🟢 純概念免算",
        concept: "同底雙三角形面積合併（分配律視覺化）",
        guidingQuestion: "兩個三角形各要除以 2，用分配律把相同的底和「÷2」提出來，合起來要不要保留「÷2」？",
        original: {
          stem: "如圖是由兩個底邊相同、高不相同的三角形組合成的圖形。已知共用底邊為 64 公分，高分別是 28 公分和 46 公分。\n下列哪個算式可以算出這兩個三角形的面積和是多少平方公分？",
          svg: svgSharedBaseTwoTris(64, 28, 46),
          options: [
            { text: "28 ＋ 46 × 64 ÷ 2", tag: "漏加括號（僅算其中一個三角形面積）", feedback: "沒加括號會變成先算 46×64÷2，前面的 28 沒乘底也沒除以 2 喔！" },
            { text: "64 × 28 ＋ 64 × 46 ÷ 2", tag: "其中一個三角形漏除 2", feedback: "上面那個三角形 64×28 忘了除以 2！兩個三角形都要除以 2！" },
            { text: "64 × (28 ＋ 46)", tag: "誤認兩個三角形合併後不必除以 2", feedback: "這兩個三角形只佔外圍大長方形的一半，合併起來「還是要除以 2」！" },
            { text: "(28 ＋ 46) × 64 ÷ 2", tag: null, feedback: "完美結合分配律！28×64÷2 ＋ 46×64÷2 ＝ (28＋46)×64÷2！" }
          ],
          answer: 3,
          explanationSvg: S.stepFlow("同底雙三角形合併：把共同的「×64÷2」提出來！", [
            { title: "上三角形", expr: "28 × 64 ÷ 2" },
            { title: "下三角形", expr: "46 × 64 ÷ 2" },
            { title: "分配律合併", expr: "(28＋46)×64÷2", highlight: true }
          ], "切記：兩個三角形合併面積依然只有大長方形的一半，一定要 ÷2！"),
          explanation: "一句話記住：兩塊三角形共用底 64 且都要除以 2，合併成 (28＋46)×64÷2，絕對不能忘記 ÷2！"
        },
        similar: [
          {
            stem: "如圖是由兩個底邊相同、高不相同的三角形組合成的圖形。已知共用底邊為 82 公分，高分別是 35 公分和 53 公分。\n下列哪個算式可以算出這兩個三角形的面積和是多少平方公分？",
            svg: svgSharedBaseTwoTris(82, 35, 53),
            options: [
              { text: "(35 ＋ 53) × 82 ÷ 2", tag: null, feedback: "完全正確！先加兩高 (35＋53)，再乘共用底 82 並除以 2！" },
              { text: "82 × (35 ＋ 53)", tag: "誤認兩個三角形合併後不必除以 2", feedback: "就算拼成一個四邊形，面積仍是大長方形的一半，最後一定要 ÷2！" },
              { text: "35 ＋ 53 × 82 ÷ 2", tag: "漏加括號（僅算其中一個三角形面積）", feedback: "35 和 53 要先用括號加起來再乘 82 除以 2！" },
              { text: "82 × 35 ＋ 82 × 53 ÷ 2", tag: "其中一個三角形漏除 2", feedback: "第一個三角形 82×35 忘了除以 2 喔！" }
            ],
            answer: 0,
            explanationSvg: S.stepFlow("共用底 82，兩高相加再乘底除以 2", [
              { title: "兩塊分算", expr: "35×82÷2 ＋ 53×82÷2" },
              { title: "提出共同項", expr: "(35 ＋ 53) × 82 ÷ 2", highlight: true }
            ], "兩塊都得除以 2，合併後仍然要除以 2！"),
            explanation: "一句話記住：共用底邊 82 的雙三角形，把兩高相加括起來再 ×82÷2：(35＋53)×82÷2！"
          },
          {
            stem: "如圖是由兩個底邊相同、高不相同的三角形組合成的圖形。已知共用底邊為 56 公分，高分別是 24 公分和 38 公分。\n下列哪個算式可以算出這兩個三角形的面積和是多少平方公分？",
            svg: svgSharedBaseTwoTris(56, 24, 38),
            options: [
              { text: "24 ＋ 38 × 56 ÷ 2", tag: "漏加括號（僅算其中一個三角形面積）", feedback: "少了括號會變成先算 38×56÷2，沒有把兩個高先相加！" },
              { text: "(24 ＋ 38) × 56 ÷ 2", tag: null, feedback: "太穩了！(24＋38)×56÷2 就是兩個三角形面積和的標準合併算式！" },
              { text: "56 × (24 ＋ 38)", tag: "誤認兩個三角形合併後不必除以 2", feedback: "別掉進陷阱！兩個三角形加起來還是要除以 2！" },
              { text: "56 × 24 ＋ 56 × 38 ÷ 2", tag: "其中一個三角形漏除 2", feedback: "前面 56×24 少寫了 ÷2 喔！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("同底雙三角形面積和＝(高1＋高2)×底÷2", [
              { title: "上塊＋下塊", expr: "24×56÷2 ＋ 38×56÷2" },
              { title: "分配律合併", expr: "(24 ＋ 38) × 56 ÷ 2", highlight: true }
            ], "✅ 括號保護 (24＋38)，尾巴保留 ÷2！"),
            explanation: "一句話記住：兩個共用底邊 56 的三角形面積和，就是把兩高加起來 (24＋38)×56÷2！"
          }
        ]
      },

      // ==================== 第 7 題 ====================
      {
        num: 7,
        source: "學力架構仿寫-Q7",
        typeBadge: "🔵 概念＋簡算",
        concept: "貼合圖形的共用邊長傳遞",
        guidingQuestion: "正三角形周長先除以幾得到 1 條邊長？這條邊透過正方形會傳到長方形的哪裡？",
        original: {
          stem: "如圖，妹妹拿出一個正三角形、一個正方形和一個長方形的色紙貼在一起。已知正三角形周長是 45 公分，長方形較長一邊的長是 24 公分，請問長方形面積是多少平方公分？",
          svg: svgJoinedShapes(45, 24),
          options: [
            { text: "78", tag: "把長方形面積誤算成周長", feedback: "(24＋15)×2＝78 是長方形的「周長」，題目問的是「面積」（長×寬）喔！" },
            { text: "180", tag: "長方形面積誤除以 2", feedback: "長方形面積是直接「長 × 寬」＝24×15＝360，不用除以 2！" },
            { text: "360", tag: null, feedback: "邊長傳遞超清楚！正三角形邊長 45÷3＝15 → 正方形邊長 15 → 長方形寬 15 → 面積 24×15＝360！" },
            { text: "1080", tag: "忘記將正三角形周長除以 3 求邊長", feedback: "45 公分是正三角形三條邊的「周長」，要先除以 3 得邊長 15 公分喔！" }
          ],
          answer: 2,
          explanationSvg: S.stepFlow("共用邊長一路傳遞（紅線全等長！）", [
            { title: "1. 正三角形邊長", expr: "45 ÷ 3 ＝ 15" },
            { title: "2. 傳到長方形寬", expr: "正方形邊＝寬＝15" },
            { title: "3. 長方形面積", expr: "24 × 15 ＝ 360", highlight: true }
          ], "正三角形三邊等長 → 邊長一路傳給正方形與長方形寬！"),
          explanation: "一句話記住：先用 45÷3＝15 算出共用邊長，一路傳成正方形邊長與長方形寬，面積＝24×15＝360！"
        },
        similar: [
          {
            stem: "如圖，哥哥用一個正三角形、一個正方形和一個長方形的紙板貼成下面圖形。已知正三角形周長是 42 公分，長方形較長一邊的長是 25 公分，請問長方形面積是多少平方公分？",
            svg: svgJoinedShapes(42, 25),
            options: [
              { text: "350", tag: null, feedback: "超快！42÷3＝14 公分一路傳成正方形邊長與長方形寬，面積 25×14＝350！" },
              { text: "78", tag: "把長方形面積誤算成周長", feedback: "(25＋14)×2＝78 是周長，求面積要用長×寬＝25×14！" },
              { text: "175", tag: "長方形面積誤除以 2", feedback: "這是長方形面積不是三角形，不用除以 2 喔！" },
              { text: "1050", tag: "忘記將正三角形周長除以 3 求邊長", feedback: "42 是正三角形周長，必須先 42÷3＝14 才是共用邊長！" }
            ],
            answer: 0,
            explanationSvg: S.stepFlow("周長 ÷3 求出共用邊，傳遞求長方形面積", [
              { title: "1. 正三角形邊長", expr: "42 ÷ 3 ＝ 14" },
              { title: "2. 長方形的寬", expr: "共用邊 ＝ 14" },
              { title: "3. 長方形面積", expr: "25 × 14 ＝ 350", highlight: true }
            ], "巧算：25 × 14 ＝ 25 × 2 × 7 ＝ 50 × 7 ＝ 350！"),
            explanation: "一句話記住：正三角形周長 42÷3＝14 傳成正方形邊長和長方形寬，長方形面積＝25×14＝350！"
          },
          {
            stem: "如圖，小安用一個正三角形、一個正方形和一個長方形拼貼成下面圖形。已知正三角形周長是 54 公分，長方形較長一邊的長是 30 公分，請問長方形面積是多少平方公分？",
            svg: svgJoinedShapes(54, 30),
            options: [
              { text: "96", tag: "把長方形面積誤算成周長", feedback: "(30＋18)×2＝96 是周長喔！面積是 30×18＝540！" },
              { text: "270", tag: "長方形面積誤除以 2", feedback: "長方形面積不用除以 2，直接 30×18＝540！" },
              { text: "1620", tag: "忘記將正三角形周長除以 3 求邊長", feedback: "54 是三條邊加起來的周長，要先除以 3 得 18 才是寬！" },
              { text: "540", tag: null, feedback: "完全正確！54÷3＝18 公分傳為長方形寬，面積 30×18＝540 平方公分！" }
            ],
            answer: 3,
            explanationSvg: S.stepFlow("找共用紅線：正三角形 → 正方形 → 長方形寬", [
              { title: "1. 求正三角形邊", expr: "54 ÷ 3 ＝ 18" },
              { title: "2. 傳遞給長方形", expr: "寬 ＝ 18 公分" },
              { title: "3. 算長方形面積", expr: "30 × 18 ＝ 540", highlight: true }
            ], "✅ 共用邊長傳遞：54÷3＝18，30×18＝540！"),
            explanation: "一句話記住：共用邊把正三角形邊長 54÷3＝18 傳成正方形邊和長方形寬，面積為 30×18＝540！"
          }
        ]
      },

      // ==================== 第 8 題 ====================
      {
        num: 8,
        source: "學力架構仿寫-Q8",
        typeBadge: "🟢 純概念免算",
        concept: "梯形面積公式推導的邏輯嚴謹性",
        guidingQuestion: "題目要用「已經學過」的長方形、三角形或平行四邊形來推算梯形面積，拆成小梯形有幫到忙嗎？",
        original: {
          stem: "如圖，小華拿到一塊梯形紙板，他想使用「已經學過」的長方形、三角形和平行四邊形的面積公式，求算這塊梯形紙板的面積。\n下列哪一個選項的敘述「不完整」？",
          svg: svgTrapezoidBasic(),
          options: [
            { text: "拆成兩個三角形，梯形面積是「上底×高÷2＋下底×高÷2」。", tag: "未辨識雙三角形拆解推導正確", feedback: "沿對角線拆成兩個等高三角形，各自算底×高÷2再相加，非常完整且正確！" },
            { text: "拆成一個平行四邊形和一個三角形，梯形面積是「上底×高＋(下底－上底)×高÷2」。", tag: "未辨識平行四邊形加三角形拆解正確", feedback: "平行四邊形面積是上底×高，剩下三角形底是(下底－上底)，敘述非常完整！" },
            { text: "拆成兩個梯形，梯形面積是「(上底＋下底)×高÷2」。", tag: null, feedback: "邏輯超清晰！「拆成兩個小梯形」還是梯形，沒用到已學圖形；這公式是要拿兩個全等梯形「拼」成平行四邊形才推得出來！" },
            { text: "拆成一個長方形和兩個三角形，梯形面積是「上底×高＋(下底－上底)×高÷2」。", tag: "未辨識長方形加兩三角形合併推導正確", feedback: "中間長方形是上底×高，左右兩個等高三角形底邊合起來正好是(下底－上底)，完全正確！" }
          ],
          answer: 2,
          explanationSvg: S.table("用「已學圖形」推導梯形面積：誰的邏輯卡住了？", ["方法敘述", "用到已學圖形？", "推導邏輯判定"], [
            ["拆成兩個三角形", "✅ 三角形", "上底×高÷2＋下底×高÷2（完整）"],
            ["拆成平行四邊形＋三角形", "✅ 平行四邊形、三角形", "上底×高＋(下底－上底)×高÷2（完整）"],
            ["拆成兩個梯形", "❌ 拆完還是梯形！", "不完整！應由兩梯形「拼成」平行四邊形"],
            ["拆成長方形＋兩個三角形", "✅ 長方形、三角形", "上底×高＋(下底－上底)×高÷2（完整）"]
          ], 2, "⚠️ 切記：公式 (上底＋下底)×高÷2 是「兩個全等梯形拼成平行四邊形」推得的！"),
          explanation: "一句話記住：把梯形「拆成兩個梯形」沒轉成已學圖形，標準公式是由兩個全等梯形「拼」成平行四邊形推得的！"
        },
        similar: [
          {
            stem: "如圖是一塊梯形花圃，小美想用「已經學過」的圖形面積公式推導出梯形面積。請問下面哪一個做法與公式推導最正確且完整？",
            svg: svgTrapezoidBasic(),
            options: [
              { text: "把一個梯形橫切成兩個小梯形，就能直接得到「(上底＋下底)×高÷2」。", tag: "誤認拆成兩個梯形即可推導公式", feedback: "還沒學會梯形面積前，切成兩個小梯形一樣不會算喔！" },
              { text: "拿兩個全等梯形倒扣拼成一個大平行四邊形再除以 2，得到「(上底＋下底)×高÷2」。", tag: null, feedback: "完全正確！大平行四邊形的底是(上底＋下底)、高不變，除以 2 正好得到單一梯形面積！" },
              { text: "把梯形當成平行四邊形直接算「(上底＋下底)×高」，不用除以 2。", tag: "拼成平行四邊形後忘記除以 2", feedback: "(上底＋下底)×高是「兩個」梯形拼成的大平行四邊形，一個梯形必須除以 2！" },
              { text: "沿對角線拆成兩個三角形，所以面積是「上底×高＋下底×高」。", tag: "拆成三角形後忘記除以 2", feedback: "拆成兩個三角形時，每個三角形面積都要除以 2 才對！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("標準梯形公式的誕生：兩全等梯形拼平行四邊形", [
              { title: "1. 拼合", expr: "2 個全等梯形拼一起" },
              { title: "2. 大平行四邊形", expr: "底(上底＋下底) × 高" },
              { title: "3. 除以 2 還原", expr: "(上底＋下底)×高÷2", highlight: true }
            ], "✅ 是「拼」成平行四邊形再 ÷2，不是把一個梯形拆成兩個小梯形！"),
            explanation: "一句話記住：兩個全等梯形拼成底為(上底＋下底)的平行四邊形，再除以 2 就是梯形面積公式！"
          },
          {
            stem: "如圖，老師請大家討論如何利用已學過的圖形求梯形面積。下列哪一個同學的說法「不完整」？",
            svg: svgTrapezoidBasic(),
            options: [
              { text: "沿對角線切成兩個等高三角形，面積是「上底×高÷2＋下底×高÷2」。", tag: "未辨識雙三角形拆解正確", feedback: "這個做法把梯形轉成已學的兩個三角形，公式也完全正確！" },
              { text: "剪成一個平行四邊形和一個三角形，面積是「上底×高＋(下底－上底)×高÷2」。", tag: "未辨識平行四邊形加三角形拆解正確", feedback: "這個拆解用到了平行四邊形和三角形，非常完整！" },
              { text: "拿兩個相同的梯形拼成一個平行四邊形，面積是「(上底＋下底)×高÷2」。", tag: "誤以為拼成平行四邊形推導不完整", feedback: "用兩個全等梯形拼成大平行四邊形再除以 2，這正是課本最標準的完整推導喔！" },
              { text: "把一塊梯形橫著切開變成兩個梯形，面積就是「(上底＋下底)×高÷2」。", tag: null, feedback: "抓到不完整敘述了！橫切成兩個小梯形並沒有轉成已學圖形，無法推出該公式！" }
            ],
            answer: 3,
            explanationSvg: S.table("檢驗四位同學的梯形推導邏輯", ["推導方式", "是否轉化為已學圖形", "判定"], [
              ["切兩個三角形", "✅ 三角形", "正確完整"],
              ["切平行四邊形＋三角形", "✅ 平行四邊形、三角形", "正確完整"],
              ["兩相同梯形拼平行四邊形", "✅ 平行四邊形", "正確完整"],
              ["橫切變成兩個梯形", "❌ 仍是梯形", "敘述不完整！"]
            ], 3, "關鍵字檢查：拆成兩個「梯形」無法用已學公式推導！"),
            explanation: "一句話記住：推導梯形面積必須轉成三角形、長方形或平行四邊形，切成兩個小梯形無法推出公式！"
          }
        ]
      },

      // ==================== 第 9 題 ====================
      {
        num: 9,
        source: "學力架構仿寫-Q9",
        typeBadge: "🟢 純概念免算",
        concept: "周長不變 vs. 面積隨高度改變",
        guidingQuestion: "兩組平行四邊形的四條邊都一樣長，所以「周長」相同；但誰站得比較高，誰的「面積」就大！",
        original: {
          stem: "如圖，有甲、乙兩個平行四邊形，它們的四條邊長都分別是 16 公分和 12 公分。已知甲的高是 10 公分，乙的高是 7 公分。\n下列敘述何者正確？",
          svg: svgSameSidesDiffHeight(16, 12, 10, 7),
          options: [
            { text: "因為四條邊都一樣長，所以甲和乙的面積一樣大", tag: "誤認周長相等面積必相等", feedback: "周長一樣不等於面積一樣！平行四邊形壓得越扁、高越矮，面積就越小！" },
            { text: "甲的周長比乙的周長長", tag: "混淆周長與面積概念（誤認高越大周長越長）", feedback: "周長只加外面四條邊長：(16＋12)×2＝56 公分，兩者周長完全一樣喔！" },
            { text: "甲和乙的周長一樣長，但甲的面積比乙大", tag: null, feedback: "概念滿分！四邊相同故周長一樣長；同底 16 下甲的高(10)＞乙的高(7)，所以甲面積較大！" },
            { text: "無法比較甲和乙的周長與面積", tag: "誤認條件不足無法比較", feedback: "底邊、鄰邊和高都給你了，周長與面積完全可以比較喔！" }
          ],
          answer: 2,
          explanationSvg: S.table("四條邊都是 16 和 12，比較周長與面積！", ["圖形", "周長（四條邊總和）", "面積（底 16 × 高）", "大小比較"], [
            ["甲", "(16＋12)×2 ＝ 56 公分", "16 × 10 ＝ 160 平方公分", "高較高 → 面積大"],
            ["乙", "(16＋12)×2 ＝ 56 公分", "16 × 7 ＝ 112 平方公分", "高較矮 → 面積小"]
          ], 0, "✅ 結論：周長一樣長，甲的高＞乙的高 → 甲的面積比乙大！"),
          explanation: "一句話記住：邊長相同周長就相同，但平行四邊形面積看垂直高，甲的高 10＞乙的高 7 故甲面積較大！"
        },
        similar: [
          {
            stem: "如圖，有甲、乙兩個平行四邊形，它們的四條邊長都分別是 20 公分和 14 公分。已知甲的高是 9 公分，乙的高是 12 公分。\n下列敘述何者正確？",
            svg: svgSameSidesDiffHeight(20, 14, 9, 12),
            options: [
              { text: "因為四條邊都一樣長，所以甲和乙的面積一樣大", tag: "誤認周長相等面積必相等", feedback: "四條邊長一樣代表「周長」一樣，但高不同，面積就會不同喔！" },
              { text: "甲和乙的周長一樣長，但乙的面積比甲大", tag: null, feedback: "眼力超好！這次是乙的高(12)＞甲的高(9)，所以周長相同但乙的面積比甲大！" },
              { text: "乙的周長比甲的周長長", tag: "混淆周長與面積概念（誤認高越大周長越長）", feedback: "兩者的四條邊長都是 20、20、14、14，周長完全相同！" },
              { text: "甲和乙的周長一樣長，但甲的面積比乙大", tag: "比較高大小看反", feedback: "仔細看數值！甲的高是 9，乙的高是 12，所以是「乙」的面積比較大喔！" }
            ],
            answer: 1,
            explanationSvg: S.table("周長只看外框四邊，面積看底與高！", ["圖形", "周長", "面積（底 20 × 高）", "比較"], [
              ["甲", "(20＋14)×2 ＝ 68", "20 × 9 ＝ 180", "較矮 → 面積小"],
              ["乙", "(20＋14)×2 ＝ 68", "20 × 12 ＝ 240", "較高 → 面積大"]
            ], 1, "✅ 周長一樣長，乙的高(12)＞甲的高(9) → 乙面積較大！"),
            explanation: "一句話記住：四邊相同則周長相等，同底 20 比高度，乙的高 12＞甲的高 9，所以乙面積較大！"
          },
          {
            stem: "如圖，有甲、乙兩個平行四邊形，它們的四條邊長都分別是 18 公分和 10 公分。已知甲的高是 8 公分，乙的高是 5 公分。\n下列敘述何者正確？",
            svg: svgSameSidesDiffHeight(18, 10, 8, 5),
            options: [
              { text: "甲和乙的周長一樣長，但甲的面積比乙大", tag: null, feedback: "完全正確！四邊一樣長故周長相等，甲的高 8＞乙的高 5，故甲面積較大！" },
              { text: "因為四條邊一樣長，所以周長和面積都一樣大", tag: "誤認周長相等面積必相等", feedback: "把吸管圍成的平行四邊形壓扁時，周長不變但裡面面積會變小！" },
              { text: "甲的周長比乙長，且甲的面積比乙大", tag: "混淆周長與面積概念", feedback: "高變大不會讓周長變長喔！兩者周長都是 (18＋10)×2＝56 公分！" },
              { text: "甲和乙的面積一樣大，但甲的周長比乙長", tag: "周長與面積性質完全顛倒", feedback: "剛好說反了！是周長一樣長，面積不同（甲較大）！" }
            ],
            answer: 0,
            explanationSvg: S.table("吸管壓扁原理：周長不變、高度決定面積", ["圖形", "周長", "面積（底 18 × 高）", "結論"], [
              ["甲", "(18＋10)×2 ＝ 56", "18 × 8 ＝ 144", "面積較大 ✅"],
              ["乙", "(18＋10)×2 ＝ 56", "18 × 5 ＝ 90", "面積較小"]
            ], 0, "✅ 甲和乙周長相同，甲的高較大所以甲面積大！"),
            explanation: "一句話記住：邊長相同周長必相等，面積由垂直高度決定，甲的高 8＞乙的高 5 所以甲面積較大！"
          }
        ]
      },

      // ==================== 第 10 題 ====================
      {
        num: 10,
        source: "學力架構仿寫-Q10",
        typeBadge: "🔵 概念＋簡算",
        concept: "鈍角外側高辨識（過濾斜邊與延長段干擾）",
        guidingQuestion: "圖上有四個數字，請先劃掉「在三角形外面的虛線延長段」和「沒直角符號的斜邊」，還剩哪兩個數？",
        original: {
          stem: "如圖是一個鈍角三角形，圖上標示了四段長度（單位：公分）。請問這個塗色鈍角三角形的面積是多少平方公分？",
          svg: svgObtuseTri("8", "5", "12", "13", false),
          options: [
            { text: "48", tag: null, feedback: "火眼金睛！鎖定實線底 8 和垂直外高 12，面積＝8×12÷2＝48 平方公分！" },
            { text: "52", tag: "誤拿斜邊當作三角形的高", feedback: "13 是斜邊沒有直角符號！8×13÷2＝52 找錯高了，垂直外高是 12 喔！" },
            { text: "78", tag: "誤將虛線延長段加進底邊", feedback: "你算成 (8＋5)×12÷2＝78 了！虛線 5 不在塗色三角形裡，不能加進底邊！" },
            { text: "96", tag: "三角形面積忘記除以 2", feedback: "8×12＝96 找對底和高了，但三角形面積最後一定要除以 2 得 48！" }
          ],
          answer: 0,
          explanationSvg: S.areaFigure("劃掉延長段 5 和斜邊 13，只留底 8 與外高 12！", "obtuse_triangle", "8 公分", "12 公分", "", "8 × 12 ÷ 2 ＝ 48", "✅ 塗色鈍角三角形面積 ＝ 48 平方公分！"),
          explanation: "一句話記住：劃掉虛線延長段 5 與斜邊 13，只用實線底 8 × 垂直外高 12 ÷ 2 ＝ 48！"
        },
        similar: [
          {
            stem: "如圖是一個鈍角三角形旗幟，圖上標了四段長度（單位：公分）。請問這個藍色鈍角三角形的面積是多少平方公分？",
            svg: svgObtuseTri("14", "6", "8", "10", false),
            options: [
              { text: "70", tag: "誤拿斜邊當作三角形的高", feedback: "10 是斜邊沒有直角！應該用外側垂直高 8，算 14×8÷2＝56！" },
              { text: "56", tag: null, feedback: "完全命中！實線底 14 配垂直外高 8，14×8÷2＝56 平方公分！" },
              { text: "80", tag: "誤將虛線延長段加進底邊", feedback: "虛線 6 在三角形外面不算底！不能把 (14＋6) 當成底邊喔！" },
              { text: "112", tag: "三角形面積忘記除以 2", feedback: "14×8＝112 忘了除以 2，三角形面積一定要 ÷2 得 56！" }
            ],
            answer: 1,
            explanationSvg: S.areaFigure("過濾干擾數 6(延長段) 與 10(斜邊)", "obtuse_triangle", "14 公分", "8 公分", "", "14 × 8 ÷ 2 ＝ 56", "✅ 塗色三角形面積 ＝ 56 平方公分！"),
            explanation: "一句話記住：過濾延長段 6 和斜邊 10，只拿實線底 14 × 垂直外高 8 ÷ 2 ＝ 56！"
          },
          {
            stem: "如圖是一塊鈍角三角形木板，圖上標示了四段長度（單位：公分）。請問塗色鈍角三角形的面積是多少平方公分？",
            svg: svgObtuseTri("10", "8", "15", "17", true),
            options: [
              { text: "85", tag: "誤拿斜邊當作三角形的高", feedback: "17 是斜邊，有直角符號的外側高是 15 才對！" },
              { text: "135", tag: "誤將虛線延長段加進底邊", feedback: "虛線延長段 8 不在塗色三角形內，不能算 (10＋8)×15÷2！" },
              { text: "75", tag: null, feedback: "零失誤！實線底 10 乘右側外高 15 再除以 2，10×15÷2＝75 平方公分！" },
              { text: "150", tag: "三角形面積忘記除以 2", feedback: "10×15＝150 忘記除以 2 囉！三角形要除以 2 得 75！" }
            ],
            answer: 2,
            explanationSvg: S.areaFigure("只留實線底 10 與右側垂直外高 15", "obtuse_triangle", "10 公分", "15 公分", "", "10 × 15 ÷ 2 ＝ 75", "✅ 塗色三角形面積 ＝ 75 平方公分！"),
            explanation: "一句話記住：不管延長段 8 和斜邊 17，實線底 10 × 垂直外高 15 ÷ 2 ＝ 75！"
          }
        ]
      }
    ]
  };
})();
