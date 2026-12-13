// =========================================================================
// 第 06 回：第 5 單元(上) 三角形與多邊形邊角推理（學力架構・全新改數原創題庫＋圖表破題版）
// 10 題同架構改數主體題 ＋ 20 題變式類似題 ＝ 30 題（每題附專屬 SVG 圖解與選項迷思標籤）
// =========================================================================
(function () {
  var S = window.MATH_SVG;

  // -------------------- 題目與解析專屬 SVG 產生器 --------------------

  // Q2 / Q3 區間夾擠圖（兩邊差 < 第三邊 < 兩邊和；或周長範圍）
  function expRangeBar(title, leftVal, rightVal, validVal, badVals, unit, footer) {
    var body =
      '<line x1="45" y1="96" x2="495" y2="96" stroke="#1e293b" stroke-width="2.5"/>' +
      '<polygon points="495,90 508,96 495,102" fill="#1e293b"/>' +
      '<rect x="155" y="64" width="230" height="32" rx="6" fill="#bbf7d0" stroke="#059669" stroke-width="2.2"/>' +
      '<text x="270" y="85" text-anchor="middle" font-size="14" font-weight="900" fill="#065f46">✅ 合法範圍：' + validVal + unit + ' 落在這裡！</text>' +
      '<circle cx="155" cy="96" r="7" fill="#ffffff" stroke="#e11d48" stroke-width="3"/>' +
      '<text x="155" y="122" text-anchor="middle" font-size="14" font-weight="900" fill="#be123c">' + leftVal + unit + '</text>' +
      '<text x="155" y="138" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be123c">○ 不含（壓扁拉平）</text>' +
      '<circle cx="385" cy="96" r="7" fill="#ffffff" stroke="#e11d48" stroke-width="3"/>' +
      '<text x="385" y="122" text-anchor="middle" font-size="14" font-weight="900" fill="#be123c">' + rightVal + unit + '</text>' +
      '<text x="385" y="138" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be123c">○ 不含（拉成直線）</text>' +
      '<text x="270" y="50" text-anchor="middle" font-size="12.5" font-weight="800" fill="#64748b">出局選項：' + badVals + '</text>';
    return S.wrap(title, body, footer, 178);
  }

  // Q4 四邊形與對角線示意圖（v1-v2、v1-v4 很短，對角線 v1-v3 很長，讓 v1v2 + v1v4 < v1v3 視覺明確）
  function makeQuadDiagSVG(v1, v2, v3, v4, highlightWrong) {
    var p1 = [85, 102], p2 = [180, 40], p3 = [455, 102], p4 = [190, 164];
    var body =
      '<polygon points="' + p1[0] + ',' + p1[1] + ' ' + p2[0] + ',' + p2[1] + ' ' + p3[0] + ',' + p3[1] + ' ' + p4[0] + ',' + p4[1] + '" fill="#eff6ff" stroke="#1e293b" stroke-width="2.4"/>' +
      '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p3[0] + '" y2="' + p3[1] + '" stroke="' + (highlightWrong ? "#dc2626" : "#2563eb") + '" stroke-width="' + (highlightWrong ? 3.5 : 2.2) + '" stroke-dasharray="' + (highlightWrong ? "0" : "6 4") + '"/>';
    if (highlightWrong) {
      body +=
        '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p2[0] + '" y2="' + p2[1] + '" stroke="#d97706" stroke-width="4"/>' +
        '<line x1="' + p1[0] + '" y1="' + p1[1] + '" x2="' + p4[0] + '" y2="' + p4[1] + '" stroke="#d97706" stroke-width="4"/>' +
        '<text x="270" y="24" text-anchor="middle" font-size="13.5" font-weight="900" fill="#be123c">⚠️ ' + v1 + v2 + '、' + v1 + v4 + '、' + v1 + v3 + ' 全交會在 ' + v1 + ' 點，根本沒圍成三角形！</text>';
    }
    var pts = [[p1, v1, -18, 5], [p2, v2, 0, -10], [p3, v3, 18, 5], [p4, v4, 0, 20]];
    pts.forEach(function (item) {
      body +=
        '<circle cx="' + item[0][0] + '" cy="' + item[0][1] + '" r="4" fill="#0f172a"/>' +
        '<text x="' + (item[0][0] + item[2]) + '" y="' + (item[0][1] + item[3]) + '" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a">' + item[1] + '</text>';
    });
    if (highlightWrong) {
      return S.wrap("", body, "兩條短橘線合起來仍比長紅線短，且不構成同一三角形！", 214);
    }
    return (
      '<svg viewBox="0 0 540 202" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="202" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q5 最長邊拉直對比圖（河岸模型）
  function expPolygonReachSVG(title, longest, othersArr, badVal, footer) {
    var sumBad = othersArr.reduce(function (a, b) { return a + b; }, 0) + badVal;
    var maxW = 380;
    var scale = maxW / Math.max(longest, sumBad);
    var curX = 80;
    var segs = "";
    var cols = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b"];
    var allOthers = othersArr.concat([badVal]);
    allOthers.forEach(function (v, idx) {
      var w = Math.round(v * scale);
      var col = idx === allOthers.length - 1 ? "#e11d48" : cols[idx % cols.length];
      segs +=
        '<rect x="' + curX + '" y="50" width="' + w + '" height="28" rx="4" fill="' + col + '" fill-opacity="0.82" stroke="#0f172a" stroke-width="1.2"/>' +
        '<text x="' + (curX + w / 2) + '" y="69" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">' + v + '</text>';
      curX += w;
    });
    var longW = Math.round(longest * scale);
    var body =
      segs +
      '<text x="' + (curX + 8) + '" y="69" font-size="12.5" font-weight="900" fill="#be123c">共 ' + sumBad + '</text>' +
      '<rect x="80" y="96" width="' + longW + '" height="28" rx="4" fill="#cbd5e1" stroke="#334155" stroke-width="2"/>' +
      '<text x="' + (80 + longW / 2) + '" y="115" text-anchor="middle" font-size="14" font-weight="900" fill="#0f172a">最長邊 ＝ ' + longest + ' 公分</text>' +
      '<text x="270" y="146" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">其餘各邊全拉直只有 ' + sumBad + ' 公分（沒超過 ' + longest + '），圍不起來！</text>';
    return S.wrap(title, body, footer, 182);
  }

  // Q6 四個三角形量角記錄卡片（題目附圖）
  function makeMeasuredTrianglesSVG(items) {
    var body = "";
    items.forEach(function (it, i) {
      var x = 14 + i * 130;
      body +=
        '<rect x="' + x + '" y="18" width="122" height="122" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.8"/>' +
        '<text x="' + (x + 61) + '" y="38" text-anchor="middle" font-size="14" font-weight="900" fill="#1d4ed8">三角形 ' + it.name + '</text>' +
        '<polygon points="' + (x + 61) + ',48 ' + (x + 22) + ',108 ' + (x + 100) + ',108" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>' +
        '<text x="' + (x + 61) + '" y="73" text-anchor="middle" font-size="11.5" font-weight="800" fill="#be123c">' + it.a + '°</text>' +
        '<text x="' + (x + 39) + '" y="103" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">' + it.b + '°</text>' +
        '<text x="' + (x + 83) + '" y="103" text-anchor="middle" font-size="11" font-weight="800" fill="#1e3a8a">' + it.c + '°</text>' +
        '<text x="' + (x + 61) + '" y="129" text-anchor="middle" font-size="11.5" font-weight="700" fill="#475569">' + it.a + '°、' + it.b + '°、' + it.c + '°</text>';
    });
    return (
      '<svg viewBox="0 0 540 156" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:540px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="156" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q8 180° 平分天平比較圖
  function expAngleBalanceSVG(title, leftLabel, rightLabel, cmpSym, verdict, footer) {
    var body =
      '<rect x="35" y="48" width="185" height="62" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="2.2"/>' +
      '<text x="127" y="74" text-anchor="middle" font-size="15" font-weight="900" fill="#1e3a8a">' + leftLabel + '</text>' +
      '<text x="127" y="97" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1d4ed8">' + (cmpSym === "<" ? "不到一半（＜90°）" : (cmpSym === "=" ? "剛好一半（＝90°）" : "超過一半（＞90°）")) + '</text>' +
      '<text x="270" y="88" text-anchor="middle" font-size="28" font-weight="900" fill="#e11d48">' + cmpSym + '</text>' +
      '<rect x="320" y="48" width="185" height="62" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>' +
      '<text x="412" y="74" text-anchor="middle" font-size="15" font-weight="900" fill="#92400e">' + rightLabel + '</text>' +
      '<text x="412" y="97" text-anchor="middle" font-size="12.5" font-weight="700" fill="#b45309">' + (cmpSym === "<" ? "超過一半（＞90°）" : (cmpSym === "=" ? "剛好一半（＝90°）" : "不到一半（＜90°）")) + '</text>' +
      '<text x="270" y="138" text-anchor="middle" font-size="14" font-weight="900" fill="#059669">' + verdict + '</text>';
    return S.wrap(title, body, footer, 174);
  }

  // Q9 周角 360° 拼接模板圖（甲圖 n1 個角1、乙圖 n2 個角2）
  function makePinwheelSVG(n1, n2, showDeg) {
    function drawWheel(cx, cy, r, n, label, col, fillCol, angLabel) {
      var s = '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fillCol + '" stroke="' + col + '" stroke-width="2.2"/>';
      for (var i = 0; i < n; i++) {
        var a = -Math.PI / 2 + (2 * Math.PI * i) / n;
        var x2 = cx + r * Math.cos(a);
        var y2 = cy + r * Math.sin(a);
        s += '<line x1="' + cx + '" y1="' + cy + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" stroke="' + col + '" stroke-width="1.8"/>';
      }
      var midA = -Math.PI / 2 + Math.PI / n;
      var lx = cx + (r * 0.52) * Math.cos(midA);
      var ly = cy + (r * 0.52) * Math.sin(midA);
      s +=
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.5" fill="#0f172a"/>' +
        '<text x="' + lx.toFixed(1) + '" y="' + (ly + 4).toFixed(1) + '" text-anchor="middle" font-size="11.5" font-weight="900" fill="#be123c">' + angLabel + '</text>' +
        '<text x="' + cx + '" y="' + (cy + r + 22) + '" text-anchor="middle" font-size="13.5" font-weight="900" fill="#0f172a">' + label + '</text>';
      return s;
    }
    var d1 = Math.round(360 / n1);
    var d2 = Math.round(360 / n2);
    var d3 = 180 - d1 - d2;
    var body =
      drawWheel(145, 92, 54, n1, showDeg ? "甲圖：360° ÷ " + n1 + " ＝ " + d1 + "°" : "甲圖（" + n1 + " 個角 1 拼滿一圈）", "#2563eb", "#dbeafe", "角1") +
      drawWheel(395, 92, 54, n2, showDeg ? "乙圖：360° ÷ " + n2 + " ＝ " + d2 + "°" : "乙圖（" + n2 + " 個角 2 拼滿一圈）", "#059669", "#dcfce7", "角2");
    if (showDeg) {
      return S.wrap("先用周角 360° 算出角 1 和角 2，再用內角和 180° 求角 3", body, "角 3 ＝ 180° − " + d1 + "° − " + d2 + "° ＝ " + d3 + "°", 204);
    }
    return (
      '<svg viewBox="0 0 540 180" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:520px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="180" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // Q10 從內部一點 O 拼成 n 邊形示意圖
  function makeCenterSplitPolySVG(n, polyName, showDiff) {
    var cx = showDiff ? 175 : 270;
    var cy = 104;
    var r = 64;
    var pts = [];
    for (var i = 0; i < n; i++) {
      var ang = -Math.PI / 2 + (2 * Math.PI * i) / n;
      pts.push([cx + r * Math.cos(ang), cy + r * Math.sin(ang)]);
    }
    var polyPts = pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ");
    var spokes = "";
    var labels = ["甲", "乙", "丙", "丁", "戊", "己", "庚"];
    for (var j = 0; j < n; j++) {
      spokes += '<line x1="' + cx + '" y1="' + cy + '" x2="' + pts[j][0].toFixed(1) + '" y2="' + pts[j][1].toFixed(1) + '" stroke="#2563eb" stroke-width="2"/>';
      var next = pts[(j + 1) % n];
      var mx = (cx + pts[j][0] + next[0]) / 3;
      var my = (cy + pts[j][1] + next[1]) / 3;
      spokes += '<text x="' + mx.toFixed(1) + '" y="' + (my + 4).toFixed(1) + '" text-anchor="middle" font-size="12.5" font-weight="800" fill="#1e3a8a">' + labels[j] + '</text>';
    }
    var body =
      '<polygon points="' + polyPts + '" fill="#dbeafe" fill-opacity="0.55" stroke="#1d4ed8" stroke-width="2.6"/>' +
      spokes +
      (showDiff ? '<circle cx="' + cx + '" cy="' + cy + '" r="18" fill="#fecdd3" fill-opacity="0.85" stroke="#e11d48" stroke-width="2.5"/>' : '') +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4" fill="#0f172a"/>' +
      '<text x="' + (cx + (showDiff ? 0 : 12)) + '" y="' + (cy + (showDiff ? 4 : -8)) + '" text-anchor="middle" font-size="' + (showDiff ? 11 : 13) + '" font-weight="900" fill="' + (showDiff ? "#be123c" : "#0f172a") + '">' + (showDiff ? "360°" : "O") + '</text>';
    if (showDiff) {
      body +=
        '<rect x="275" y="48" width="242" height="106" rx="10" fill="#ffffff" stroke="#cbd5e1"/>' +
        '<text x="396" y="74" text-anchor="middle" font-size="14" font-weight="900" fill="#1e3a8a">' + n + ' 個三角形的全部內角 ＝</text>' +
        '<text x="396" y="100" text-anchor="middle" font-size="13.5" font-weight="800" fill="#2563eb">外圈：' + polyName + '內角和</text>' +
        '<text x="396" y="124" text-anchor="middle" font-size="13.5" font-weight="900" fill="#e11d48">＋ 中心紅圈：1 個周角 360°</text>' +
        '<text x="396" y="145" text-anchor="middle" font-size="12.5" font-weight="800" fill="#059669">兩者相差正好＝ 360°！</text>';
      return S.wrap("免背公式秒看圖：外圍角歸多邊形，多的就是中間那圈！", body, "不管拼成幾邊形，從中心 O 切開都會剛好差中間一圈 360°！", 196);
    }
    return (
      '<svg viewBox="0 0 540 190" xmlns="http://www.w3.org/2000/svg" style="width:100%;max-width:460px;height:auto;display:block;margin:0 auto;">' +
      '<rect width="540" height="190" rx="12" fill="#ffffff" stroke="#e2e8f0"/>' +
      body +
      '</svg>'
    );
  }

  // ==================== 單元題庫資料 ====================
  window.UNIT_DATA_REGISTRY["06"] = {
    unitId: "06",
    unitTitle: "第 5 單元(上)：三角形與多邊形邊角推理",
    roundLabel: "第 06 回",
    summaryFocus: "核心概念：三角形內角和極限、兩邊和大於第三邊、周長與多邊形邊長推理、內角分類與拼圖求角",
    questions: [
      // ==================== 第 1 題 ====================
      {
        num: 1,
        source: "學力架構仿寫-Q1",
        typeBadge: "🟢 純概念免算",
        concept: "三角形內角和極限（第三角＞0°）",
        guidingQuestion: "三個角加起來剛好 180°，如果前兩個角就已經合起來 180°，第三個角還剩幾度？",
        original: {
          stem: "三角形 DEF 中，∠D 的角度是 105 度，請問下列何者「不可能」是 ∠E 的角度？",
          options: [
            { text: "75 度", tag: null, feedback: "答對了！105°＋75°＝180°，會讓 ∠F 變成 0° 而消失，無法圍成三角形！" },
            { text: "74 度", tag: "誤認 1° 太小無法形成三角形", feedback: "只要第三角大於 0° 就能圍成三角形，∠F＝1° 是合法的喔！" },
            { text: "40 度", tag: "內角和概念混亂", feedback: "105°＋40°＝145°，∠F 還有 35°，完全可以圍成三角形！" },
            { text: "2 度", tag: "誤認極小角不可能存在", feedback: "105°＋2°＝107°，∠F＝73°，三個角都大於 0°，是合法的三角形！" }
          ],
          answer: 0,
          explanationSvg: S.triangleDiagram("三角形三個內角總和＝180°，每個角都必須大於 0°", { a: "∠D=105°", b: "∠E=75°?", c: "∠F=0°❌" }, "180° − 105° ＝ 75° 要分給兩個人，∠E 獨吞 75° 會讓 ∠F 消失！"),
          explanation: "一句話記住：三角形三個角合起來是 180°，兩角之和必須小於 180°，才能留度數給第三個角！"
        },
        similar: [
          {
            stem: "三角形 PQR 中，∠P 的角度是 68 度，請問下列何者「不可能」是 ∠Q 的角度？",
            options: [
              { text: "110 度", tag: "誤以為三角形不能有大鈍角", feedback: "68°＋110°＝178°，∠R 還有 2°，可以圍成三角形喔！" },
              { text: "112 度", tag: null, feedback: "完全正確！68°＋112°＝180°，∠R 只剩 0°，根本圍不成三角形！" },
              { text: "60 度", tag: "內角和概念混亂", feedback: "68°＋60°＝128°，∠R 還有 52°，是合法的銳角三角形！" },
              { text: "3 度", tag: "誤認極小角不可能存在", feedback: "68°＋3°＝71°，∠R＝109°，完全可以圍成三角形！" }
            ],
            answer: 1,
            explanationSvg: S.triangleDiagram("剩下的度數要分給 ∠Q 和 ∠R 兩個人", { a: "∠P=68°", b: "∠Q=112°?", c: "∠R=0°❌" }, "180° − 68° ＝ 112°，所以 ∠Q 必須小於 112°！"),
            explanation: "一句話記住：扣掉 ∠P 剩下的 112° 要分給 ∠Q 和 ∠R，所以 ∠Q 絕不能等於 112°！"
          },
          {
            stem: "三角形 XYZ 中，∠X 的角度是 124 度，請問下列何者「不可能」是 ∠Y 的角度？",
            options: [
              { text: "1 度", tag: "誤認 1° 太細不可能存在", feedback: "124°＋1°＝125°，∠Z＝55°，三個角都大於 0°，完全合法！" },
              { text: "30 度", tag: "內角和概念混亂", feedback: "124°＋30°＝154°，∠Z＝26°，可以圍成鈍角三角形！" },
              { text: "55 度", tag: "內角和計算失誤", feedback: "124°＋55°＝179°，∠Z 還有 1°，雖然很扁但仍然成立喔！" },
              { text: "56 度", tag: null, feedback: "太厲害了！124°＋56°＝180°，會讓 ∠Z 剩 0°，所以不可能！" }
            ],
            answer: 3,
            explanationSvg: S.triangleDiagram("兩角相加絕不能達到 180°", { a: "∠X=124°", b: "∠Y=56°?", c: "∠Z=0°❌" }, "124° ＋ 56° ＝ 180°，第三角變 0° 無法圍成三角形！"),
            explanation: "一句話記住：180° 減去 124° 剩 56°，∠Y 必須嚴格小於 56° 才留得出 ∠Z！"
          }
        ]
      },

      // ==================== 第 2 題 ====================
      {
        num: 2,
        source: "學力架構仿寫-Q2",
        typeBadge: "🟢 純概念免算",
        concept: "三角形兩邊和嚴格大於第三邊",
        guidingQuestion: "兩條短邊合起來如果「剛好等於」第三邊，會變成一條直線還是立起來的三角形？",
        original: {
          stem: "有一座三角形花圃，已知其中兩邊的長度分別為 400 公尺和 700 公尺，請問下面哪個選項「可能」是第三邊的長度？",
          options: [
            { text: "250 公尺", tag: "未檢查兩短邊和小於最長邊", feedback: "400＋250＝650，連 700 都接不到，圍不起來喔！" },
            { text: "300 公尺", tag: "誤以為兩邊和等於第三邊即可", feedback: "400＋300＝700，剛好壓扁成一條直線，無法圍成三角形！" },
            { text: "1000 公尺", tag: null, feedback: "精準命中！400＋700＝1100＞1000，夾在差 300 與和 1100 之間，圍得起來！" },
            { text: "1100 公尺", tag: "誤以為兩邊和等於第三邊即可", feedback: "400＋700＝1100，兩短邊拉直才剛好碰到，立不起來喔！" }
          ],
          answer: 2,
          explanationSvg: expRangeBar("第三邊必須嚴格夾在「兩邊差」與「兩邊和」之間", "300", "1100", "1000", "250(太短)、300(壓扁)、1100(拉平)", " 公尺", "兩邊差 700−400＝300，兩邊和 700＋400＝1100 → 只有 1000 合法！"),
          explanation: "一句話記住：第三邊要「大於兩邊差、小於兩邊和」，剛好等於會被壓扁成直線！"
        },
        similar: [
          {
            stem: "小智拿了兩根長度分別是 6 公分和 11 公分的木條，想再挑一根木條圍成三角形相框，第三根木條的長度「可能」是多少？",
            options: [
              { text: "4 公分", tag: "未檢查兩短邊和小於最長邊", feedback: "6＋4＝10＜11，兩根短木條連在一起還不夠長！" },
              { text: "5 公分", tag: "誤以為兩邊和等於第三邊即可", feedback: "6＋5＝11，剛好重疊成一條直線，立不起三角形！" },
              { text: "17 公分", tag: "誤以為兩邊和等於第三邊即可", feedback: "6＋11＝17，拉成直線才勉強碰到兩端，圍不成三角形！" },
              { text: "14 公分", tag: null, feedback: "答對了！6＋11＝17＞14，14 嚴格夾在差 5 和和 17 之間！" }
            ],
            answer: 3,
            explanationSvg: expRangeBar("6 公分與 11 公分組三角形的第三邊區間", "5", "17", "14", "4(太短)、5(壓扁)、17(拉平)", " 公分", "差 11−6＝5，和 11＋6＝17 → 只有 14 公分落在綠框裡！"),
            explanation: "一句話記住：第三邊必須大於 5 公分且小於 17 公分，所以只有 14 公分可以圍成三角形！"
          },
          {
            stem: "學校規劃一個三角形體能區，已知其中兩邊長為 300 公尺和 900 公尺，請問第三邊「可能」是多長？",
            options: [
              { text: "600 公尺", tag: "誤以為兩邊和等於第三邊即可", feedback: "300＋600＝900，剛好貼成一條直線，不能圍成三角形！" },
              { text: "850 公尺", tag: null, feedback: "太棒了！300＋850＝1150＞900，850 嚴格落在 600～1200 之間！" },
              { text: "1200 公尺", tag: "誤以為兩邊和等於第三邊即可", feedback: "300＋900＝1200，等於最長邊只會變直線喔！" },
              { text: "1350 公尺", tag: "未檢查兩短邊和小於最長邊", feedback: "300＋900＝1200＜1350，兩邊加起來比 1350 還短，圍不起來！" }
            ],
            answer: 1,
            explanationSvg: expRangeBar("300 公尺與 900 公尺組三角形的第三邊區間", "600", "1200", "850", "600(壓扁)、1200(拉平)、1350(太長)", " 公尺", "差 900−300＝600，和 900＋300＝1200 → 只有 850 公尺合法！"),
            explanation: "一句話記住：兩邊差是 600、兩邊和是 1200，第三邊必須嚴格夾在中間，選 850 公尺！"
          }
        ]
      },

      // ==================== 第 3 題 ====================
      {
        num: 3,
        source: "學力架構仿寫-Q3",
        typeBadge: "🔵 概念＋簡算",
        concept: "三邊關係推周長區間",
        guidingQuestion: "先把已知兩邊加起來，再加上第三邊的「最小極限」和「最大極限」，就能看出整圈周長範圍！",
        original: {
          stem: "已知一個三角形的兩邊長分別是 6 公分和 14 公分，請問下列何者「可能」是這個三角形的周長？",
          options: [
            { text: "28 公分", tag: "把周長下界當成合法值", feedback: "周長 28 代表第三邊＝28−20＝8，但 6＋8＝14 會壓扁成直線喔！" },
            { text: "34 公分", tag: null, feedback: "完美解題！第三邊＝34−20＝14，滿足 8＜14＜20，可以圍成等腰三角形！" },
            { text: "40 公分", tag: "把周長上界當成合法值", feedback: "周長 40 代表第三邊＝40−20＝20，但 6＋14＝20 會拉成直線！" },
            { text: "44 公分", tag: "忽略三角形任何一邊必小於周長一半", feedback: "周長 44 代表第三邊＝24，6＋14＝20＜24，根本接不到！" }
          ],
          answer: 1,
          explanationSvg: expRangeBar("先算兩邊和＝20，再加上第三邊範圍（8～20）", "28", "40", "34", "28(壓扁)、40(拉平)、44(超長)", " 公分", "周長必嚴格介於 20＋8＝28 與 20＋20＝40 之間 → 只有 34 合法！"),
          explanation: "一句話記住：第三邊在 8～20 之間，加上已知兩邊 20，所以周長必須嚴格落在 28～40 之間！"
        },
        similar: [
          {
            stem: "已知一個三角形的兩邊長分別是 7 公分和 18 公分，下列何者「可能」是這個三角形的周長？",
            options: [
              { text: "36 公分", tag: "把周長下界當成合法值", feedback: "周長 36 時第三邊是 11，但 7＋11＝18 剛好拉平，圍不起來！" },
              { text: "43 公分", tag: null, feedback: "答對了！第三邊＝43−25＝18，嚴格夾在 11 與 25 之間！" },
              { text: "50 公分", tag: "把周長上界當成合法值", feedback: "周長 50 時第三邊是 25，跟 7＋18 相等會被拉成直線！" },
              { text: "54 公分", tag: "未檢驗第三邊是否過長", feedback: "周長 54 時第三邊是 29，7＋18＝25＜29，圍不起來！" }
            ],
            answer: 1,
            explanationSvg: expRangeBar("兩邊和＝25，第三邊介於 11～25 之間", "36", "50", "43", "36(壓扁)、50(拉平)、54(太長)", " 公分", "周長必嚴格介於 25＋11＝36 與 25＋25＝50 之間 → 選 43！"),
            explanation: "一句話記住：已知兩邊合 25、差 11，周長必定嚴格夾在 36 與 50 之間，只有 43 合法！"
          },
          {
            stem: "一個三角形的兩條邊分別長 4 公分和 11 公分，請問它的周長「可能」是多少公分？",
            options: [
              { text: "20 公分", tag: "未檢驗第三邊是否太短", feedback: "周長 20 時第三邊只剩 5，4＋5＝9＜11，圍不起來喔！" },
              { text: "22 公分", tag: "把周長下界當成合法值", feedback: "周長 22 時第三邊是 7，但 4＋7＝11 剛好壓扁成一條線！" },
              { text: "27 公分", tag: null, feedback: "太棒了！第三邊＝27−15＝12，嚴格落在 7 與 15 之間！" },
              { text: "30 公分", tag: "把周長上界當成合法值", feedback: "周長 30 時第三邊是 15，剛好等於 4＋11，無法圍成三角形！" }
            ],
            answer: 2,
            explanationSvg: expRangeBar("兩邊和＝15，第三邊介於 7～15 之間", "22", "30", "27", "20(太短)、22(壓扁)、30(拉平)", " 公分", "周長必嚴格介於 15＋7＝22 與 15＋15＝30 之間 → 選 27！"),
            explanation: "一句話記住：先求第三邊範圍 7＜第三邊＜15，全部加 15 得周長必在 22～30 之間！"
          }
        ]
      },

      // ==================== 第 4 題 ====================
      {
        num: 4,
        source: "學力架構仿寫-Q4",
        typeBadge: "🟢 純概念免算",
        concept: "三邊關係必須在同一三角形內",
        guidingQuestion: "先用眼睛把選項提到的三條線段描出來，看看它們有沒有圍成「同一個三角形」？",
        original: {
          stem: "如圖，四邊形 PQRS 中畫有一條對角線 PR。關於圖中線段長度的比較，下列哪一個敘述是「錯誤」的？",
          svg: makeQuadDiagSVG("P", "Q", "R", "S", false),
          options: [
            { text: "線段 PQ ＋ 線段 QR ＞ 線段 PR", tag: "未看出三邊同屬 △PQR", feedback: "PQ、QR、PR 剛好圍成上面的三角形 PQR，所以任意兩邊和一定大於第三邊！" },
            { text: "線段 PS ＋ 線段 PR ＞ 線段 SR", tag: "未看出三邊同屬 △PSR", feedback: "PS、PR、SR 圍成下面的三角形 PSR，兩邊和一定大於第三邊喔！" },
            { text: "線段 PQ ＋ 線段 PS ＞ 線段 PR", tag: null, feedback: "火眼金睛！PQ、PS、PR 三條線都從 P 點出發，根本沒圍成三角形，且圖上兩短邊合起來明顯比 PR 短！" },
            { text: "線段 PR ＋ 線段 SR ＞ 線段 PS", tag: "未看出三邊同屬 △PSR", feedback: "PR、SR、PS 圍成三角形 PSR，這組一定符合兩邊和大於第三邊！" }
          ],
          answer: 2,
          explanationSvg: makeQuadDiagSVG("P", "Q", "R", "S", true),
          explanation: "一句話記住：「兩邊和大於第三邊」只能用在圍成同一個三角形的三條邊上！"
        },
        similar: [
          {
            stem: "如圖，四邊形 EFGH 中連出一條對角線 EG。關於圖中線段長度的比較，哪一個敘述是「錯誤」的？",
            svg: makeQuadDiagSVG("E", "F", "G", "H", false),
            options: [
              { text: "線段 EF ＋ 線段 EH ＞ 線段 EG", tag: null, feedback: "抓到陷阱了！EF、EH、EG 都交會在 E 點，沒有圍成三角形，兩短邊加起來也比對角線 EG 短！" },
              { text: "線段 EF ＋ 線段 FG ＞ 線段 EG", tag: "未看出三邊同屬 △EFG", feedback: "EF、FG、EG 圍成上方三角形 EFG，兩邊和必大於第三邊！" },
              { text: "線段 EH ＋ 線段 HG ＞ 線段 EG", tag: "未看出三邊同屬 △EHG", feedback: "EH、HG、EG 圍成下方三角形 EHG，兩邊和必大於第三邊！" },
              { text: "線段 EG ＋ 線段 FG ＞ 線段 EF", tag: "未看出三邊同屬 △EFG", feedback: "EG、FG、EF 都在三角形 EFG 裡，這個敘述一定是對的！" }
            ],
            answer: 0,
            explanationSvg: makeQuadDiagSVG("E", "F", "G", "H", true),
            explanation: "一句話記住：檢查三條線段能不能圍成同一個三角形，EF、EH、EG 沒圍成所以不成立！"
          },
          {
            stem: "如圖，四邊形 MNKL 中畫有對角線 MK。下列哪一個線段長度比較是「錯誤」的？",
            svg: makeQuadDiagSVG("M", "N", "K", "L", false),
            options: [
              { text: "線段 MN ＋ 線段 NK ＞ 線段 MK", tag: "未看出三邊同屬 △MNK", feedback: "MN、NK、MK 構成上方三角形 MNK，這個敘述一定正確！" },
              { text: "線段 ML ＋ 線段 LK ＞ 線段 MK", tag: "未看出三邊同屬 △MLK", feedback: "ML、LK、MK 構成下方三角形 MLK，兩邊和必大於第三邊！" },
              { text: "線段 MK ＋ 線段 LK ＞ 線段 ML", tag: "未看出三邊同屬 △MLK", feedback: "MK、LK、ML 都在三角形 MLK 裡，這個敘述一定是正確的！" },
              { text: "線段 MN ＋ 線段 ML ＞ 線段 MK", tag: null, feedback: "完全正確！MN、ML、MK 三條線共頂點 M，無法圍成三角形，不能套用三邊不等式！" }
            ],
            answer: 3,
            explanationSvg: makeQuadDiagSVG("M", "N", "K", "L", true),
            explanation: "一句話記住：看到多邊形切開圖，先確認三條線段是否同屬一個三角形，才套兩邊和大於第三邊！"
          }
        ]
      },

      // ==================== 第 5 題 ====================
      {
        num: 5,
        source: "學力架構仿寫-Q5",
        typeBadge: "🟢 純概念免算",
        concept: "多邊形最長邊必小於其餘各邊之和",
        guidingQuestion: "把最長邊當成直河岸，其餘各邊全部拉直加起來，如果還不到河岸的長度，圍得起來嗎？",
        original: {
          stem: "有一個四邊形，最長邊是 20 公分，另外兩邊都是 7 公分，請問下列何者「不可能」是第四邊的長度？",
          options: [
            { text: "5 公分", tag: null, feedback: "完全正確！7＋7＋5＝19＜20，另外三邊全拉直都比最長邊短，圍不成四邊形！" },
            { text: "8 公分", tag: "誤用三角形兩邊規則套用四邊形", feedback: "7＋7＋8＝22＞20，三條邊總和超過最長邊 20，可以圍成四邊形喔！" },
            { text: "12 公分", tag: "多邊形邊長概念不清", feedback: "7＋7＋12＝26＞20，而且 12 沒有超過最長邊 20，完全合法！" },
            { text: "18 公分", tag: "誤以為不能接近最長邊", feedback: "7＋7＋18＝32＞20，只要不超過最長邊 20 就沒問題！" }
          ],
          answer: 0,
          explanationSvg: expPolygonReachSVG("兩點間直線最短：其餘三邊總和必須「大於」最長邊 20", 20, [7, 7], 5, "7 ＋ 7 ＋ 5 ＝ 19 ＜ 20，所以 5 公分絕不可能！"),
          explanation: "一句話記住：任何多邊形中，「其餘各邊的總和」一定要大於「最長邊」才能圍起來！"
        },
        similar: [
          {
            stem: "有一個四邊形，最長邊是 25 公分，另外兩邊分別是 8 公分和 9 公分，請問下列何者「不可能」是第四邊的長度？",
            options: [
              { text: "10 公分", tag: "多邊形邊長概念不清", feedback: "8＋9＋10＝27＞25，可以圍成四邊形喔！" },
              { text: "8 公分", tag: null, feedback: "答對了！8＋9＋8＝25，剛好拉成一條直線貼在最長邊上，圍不成四邊形！" },
              { text: "14 公分", tag: "多邊形邊長概念不清", feedback: "8＋9＋14＝31＞25，完全可以圍成四邊形！" },
              { text: "21 公分", tag: "誤以為接近最長邊不合法", feedback: "8＋9＋21＝38＞25，且 21＜25，合法喔！" }
            ],
            answer: 1,
            explanationSvg: expPolygonReachSVG("其餘三邊總和必須「嚴格大於」最長邊 25", 25, [8, 9], 8, "8 ＋ 9 ＋ 8 ＝ 25（剛好拉平），必須大於 25 才圍得起來！"),
            explanation: "一句話記住：8＋9＋8 剛好等於 25 會壓成直線，第四邊一定要超過 8 公分！"
          },
          {
            stem: "有一個五邊形，最長邊是 30 公分，其中三邊都是 8 公分，請問下列何者「不可能」是第五邊的長度？",
            options: [
              { text: "9 公分", tag: "多邊形邊長概念不清", feedback: "8＋8＋8＋9＝33＞30，四條邊合起來大於最長邊，可以圍成五邊形！" },
              { text: "12 公分", tag: "多邊形邊長概念不清", feedback: "8＋8＋8＋12＝36＞30，完全可以圍成五邊形！" },
              { text: "6 公分", tag: null, feedback: "太棒了！8＋8＋8＋6＝30，剛好等於最長邊 30 只會壓扁成直線！" },
              { text: "18 公分", tag: "誤以為五邊形每邊要差不多長", feedback: "8＋8＋8＋18＝42＞30，只要不超過最長邊 30 就成立！" }
            ],
            answer: 2,
            explanationSvg: expPolygonReachSVG("五邊形也一樣：其餘四邊總和必須「大於」最長邊 30", 30, [8, 8, 8], 6, "8 ＋ 8 ＋ 8 ＋ 6 ＝ 30（剛好壓平），所以 6 公分不可能！"),
            explanation: "一句話記住：不管是幾邊形，其餘所有邊加起來都必須嚴格大於最長邊！"
          }
        ]
      },

      // ==================== 第 6 題 ====================
      {
        num: 6,
        source: "學力架構仿寫-Q6",
        typeBadge: "🟢 純概念免算",
        concept: "普遍性質與巧合特徵辨析",
        guidingQuestion: "所有三角形都一定要等腰或直角嗎？還是「內角和必為 180°」才是永遠不會錯的鐵律？",
        original: {
          stem: "小宇用量角器測量甲、乙、丙、丁四個三角形的每個內角（如圖）。檢查後，下列哪一個發現是「最有數學根據」的說法？",
          svg: makeMeasuredTrianglesSVG([
            { name: "甲", a: 40, b: 70, c: 70 },
            { name: "乙", a: 50, b: 65, c: 65 },
            { name: "丙", a: 70, b: 55, c: 55 },
            { name: "丁", a: 80, b: 60, c: 37 }
          ]),
          options: [
            { text: "三角形的內角和都是 180 度。", tag: "只背定義未指出異常資料", feedback: "這句話本身沒錯，但沒有根據這四筆資料指出「丁量錯了」的發現喔！" },
            { text: "甲、乙、丙的內角和都是 180 度，但丁只有 177 度，所以丁的角度量錯了。", tag: null, feedback: "邏輯滿分！所有三角形內角和必為 180°，丁卻只有 177°，這是最確鑿的證據！" },
            { text: "甲、乙、丙都有兩個一樣大的底角，所以丁的底角一定量錯了。", tag: "把巧合當成普遍規則（誤認必等腰）", feedback: "不是每個三角形都要等腰喔，不能因為三個角不一樣大就說丁錯！" },
            { text: "甲、乙、丙都是等腰三角形，所以丁也應該要量成等腰三角形。", tag: "把巧合當成普遍規則（誤認必等腰）", feedback: "等腰只是甲、乙、丙的巧合特徵，普通三角形三個角本來就可以不同！" }
          ],
          answer: 1,
          explanationSvg: S.table("逐一檢查四個三角形的內角和（鐵律＝180°）", ["三角形", "三個量測角", "內角總和", "檢驗結果"], [
            ["甲", "40°、70°、70°", "180°", "✅ 合理（剛好等腰）"],
            ["乙", "50°、65°、65°", "180°", "✅ 合理（剛好等腰）"],
            ["丙", "70°、55°、55°", "180°", "✅ 合理（剛好等腰）"],
            ["丁", "80°、60°、37°", "177°", "❌ 違反內角和 180°！"]
          ], 3, "「等腰」只是巧合，「內角和＝180°」才是所有三角形必守的鐵律！"),
          explanation: "一句話記住：不能拿「等腰」的巧合去抓錯，必須用「所有三角形內角和必為 180°」來抓錯！"
        },
        similar: [
          {
            stem: "小涵用量角器量了 A、B、C、D 四個三角形的內角（如圖）。哪一個說法是根據資料提出「最有數學根據」的判斷？",
            svg: makeMeasuredTrianglesSVG([
              { name: "A", a: 90, b: 45, c: 45 },
              { name: "B", a: 90, b: 60, c: 30 },
              { name: "C", a: 90, b: 50, c: 40 },
              { name: "D", a: 73, b: 50, c: 60 }
            ]),
            options: [
              { text: "A、B、C 都有 90 度直角，所以 D 沒有 90 度一定是量錯了。", tag: "把巧合當成普遍規則（誤認必有直角）", feedback: "不是所有三角形都有直角，銳角三角形也可以是正確的喔！" },
              { text: "三角形的內角和是 180 度。", tag: "只背定義未指出異常資料", feedback: "少了對 D 的檢驗結論，沒有說出資料中哪個三角形有問題喔！" },
              { text: "A、B、C 的內角和都是 180 度，D 的內角和卻是 183 度，所以 D 量錯了。", tag: null, feedback: "完全正確！抓住「內角和必須等於 180°」這條放諸四海皆準的鐵律！" },
              { text: "A、B、C 都是直角三角形，所以 D 應該也要改量成直角三角形。", tag: "把巧合當成普遍規則（誤認必有直角）", feedback: "A、B、C 只是剛好都是直角三角形，不能要求 D 也要有直角！" }
            ],
            answer: 2,
            explanationSvg: S.table("用「內角和＝180°」檢驗 A、B、C、D", ["三角形", "三個量測角", "內角總和", "檢驗結果"], [
              ["A", "90°、45°、45°", "180°", "✅ 合理（剛好直角）"],
              ["B", "90°、60°、30°", "180°", "✅ 合理（剛好直角）"],
              ["C", "90°、50°、40°", "180°", "✅ 合理（剛好直角）"],
              ["D", "73°、50°、60°", "183°", "❌ 超過 180°，必錯！"]
            ], 3, "「有沒有直角」不是標準，「內角和必為 180°」才是判斷依據！"),
            explanation: "一句話記住：三角形不一定要有 90° 直角，但內角和一定要剛好等於 180°！"
          },
          {
            stem: "阿凱測量了甲、乙、丙、丁四個三角形的三個內角（如圖）。下列哪一個發現是「最有根據」的數學說理？",
            svg: makeMeasuredTrianglesSVG([
              { name: "甲", a: 20, b: 80, c: 80 },
              { name: "乙", a: 30, b: 75, c: 75 },
              { name: "丙", a: 56, b: 62, c: 62 },
              { name: "丁", a: 100, b: 45, c: 32 }
            ]),
            options: [
              { text: "甲、乙、丙的內角和都是 180 度，丁合起來只有 177 度，所以丁一定有角度量錯。", tag: null, feedback: "太棒了！用內角和 180° 的普遍性質來抓丁的錯誤，最有說服力！" },
              { text: "甲、乙、丙都是銳角三角形，所以丁出現 100 度鈍角一定是量錯了。", tag: "把巧合當成普遍規則（誤認不能有鈍角）", feedback: "鈍角三角形本來就有大於 90° 的角，出現 100° 不是錯誤原因喔！" },
              { text: "甲、乙、丙都有兩個相等的角，所以丁三個角都不同一定量錯了。", tag: "把巧合當成普遍規則（誤認必等腰）", feedback: "三角形的三個角本來就可以都不一樣大，這不是錯誤原因！" },
              { text: "所有三角形的三個角加起來都是 180 度。", tag: "只背定義未指出異常資料", feedback: "還需要把這個規則拿去比對資料，明確指出丁有問題才完整喔！" }
            ],
            answer: 0,
            explanationSvg: S.table("區分「普遍鐵律」與「表面巧合」", ["三角形", "三個量測角", "內角總和", "檢驗結果"], [
              ["甲", "20°、80°、80°", "180°", "✅ 合理（巧合銳角等腰）"],
              ["乙", "30°、75°、75°", "180°", "✅ 合理（巧合銳角等腰）"],
              ["丙", "56°、62°、62°", "180°", "✅ 合理（巧合銳角等腰）"],
              ["丁", "100°、45°、32°", "177°", "❌ 少 3°，一定量錯！"]
            ], 3, "鈍角或不等腰都可以是真三角形，唯有內角和 ≠ 180° 才確定量錯！"),
            explanation: "一句話記住：抓測量錯誤只能用「內角和＝180°」鐵律，不能拿銳角或等腰的巧合來判斷！"
          }
        ]
      },

      // ==================== 第 7 題 ====================
      {
        num: 7,
        source: "學力架構仿寫-Q7",
        typeBadge: "🟢 純概念免算",
        concept: "極端邊界推理（鎖定最大角上限）",
        guidingQuestion: "題目說它是「最小角」，那另外兩個角一定比它大！前兩個角合起來就超過 90° 了，最大角還可能衝到 90° 嗎？",
        original: {
          stem: "三角形甲的三個角都不一樣大，且每個角度都是整數。已知「最小角」是 48 度，請問下列敘述何者正確？",
          options: [
            { text: "三角形甲一定是銳角三角形", tag: null, feedback: "推理高手！最小角 48°、第二角至少 49°，合起來至少 97°，最大角頂多 83°＜90°，必為銳角三角形！" },
            { text: "三角形甲一定是直角三角形", tag: "未推算最大角上限", feedback: "前兩角加起來至少 48°＋49°＝97°，剩給最大角連 90° 都湊不到，不可能是直角！" },
            { text: "三角形甲一定是鈍角三角形", tag: "方向推反", feedback: "最大角最多只有 180°−48°−49°＝83°，不可能超過 90° 變鈍角喔！" },
            { text: "無法判斷是銳角、直角或鈍角三角形", tag: "套用單一銳角口訣忽略「最小角」條件", feedback: "平常只給「一個銳角」確實不能判斷，但這題給的是「最小角 48°」，能鎖死最大角上限喔！" }
          ],
          answer: 0,
          explanationSvg: S.stepFlow("極端測試法：讓第二角盡量小，看最大角最高能到幾度？", [
            { title: "最小角（已知）", expr: "48°" },
            { title: "第二角（至少）", expr: "49°（皆整數）" },
            { title: "最大角（頂多）", expr: "180−48−49＝83°", highlight: true }
          ], "最大角頂多 83°（永遠 ＜ 90°），所以三個角全都是銳角 → 必為銳角三角形！"),
          explanation: "一句話記住：最小角 48°、第二角至少 49°，剩下最大角頂多 83°＜90°，必定是銳角三角形！"
        },
        similar: [
          {
            stem: "三角形乙的三個角都不一樣大，且都是整數。已知「最小角」是 46 度，請問下列敘述何者正確？",
            options: [
              { text: "三角形乙一定是鈍角三角形", tag: "方向推反", feedback: "最小角 46°、第二角至少 47°，最大角最多只有 87°，絕不會超過 90°！" },
              { text: "三角形乙一定是直角三角形", tag: "未推算最大角上限", feedback: "46°＋47°＝93°，剩下最大角最多 87°＜90°，湊不出 90° 直角喔！" },
              { text: "三角形乙一定是銳角三角形", tag: null, feedback: "完全正確！最大角最多 180°−46°−47°＝87°＜90°，所以一定是銳角三角形！" },
              { text: "無法判斷是哪一種三角形", tag: "套用單一銳角口訣忽略「最小角」條件", feedback: "因為 46° 是「最小角」，所以另外兩角都比 46° 大，就能鎖定最大角不到 90°！" }
            ],
            answer: 2,
            explanationSvg: S.stepFlow("抓「最小角」極限：算出最大角天花板", [
              { title: "最小角", expr: "46°" },
              { title: "第二角至少", expr: "47°" },
              { title: "最大角最多", expr: "180−93＝87°＜90°", highlight: true }
            ], "最大角天花板只有 87°，連 90° 都碰不到 → 必為銳角三角形！"),
            explanation: "一句話記住：46°＋47°＝93°，最大角頂多 87° 小於 90°，一定是銳角三角形！"
          },
          {
            stem: "三角形丙三個角都不一樣大且皆為整數，已知「最小角」是 52 度，下列何者正確？",
            options: [
              { text: "三角形丙一定是直角三角形", tag: "未推算最大角上限", feedback: "52°＋53°＝105°，剩餘角度最多 75°，不可能出現 90° 直角！" },
              { text: "三角形丙一定是銳角三角形", tag: null, feedback: "太厲害了！52°＋53°＝105°，最大角頂多 75°＜90°，必為銳角三角形！" },
              { text: "三角形丙一定是鈍角三角形", tag: "方向推反", feedback: "最大角連 76° 都到不了，絕對不可能是鈍角三角形！" },
              { text: "無法判斷是銳角、直角或鈍角三角形", tag: "套用單一銳角口訣忽略「最小角」條件", feedback: "別忘了題目說 52° 是「最小角」，前兩角合計已破百，最大角必小於 90°！" }
            ],
            answer: 1,
            explanationSvg: S.stepFlow("最小角 52° 時，最大角的上限計算", [
              { title: "最小角", expr: "52°" },
              { title: "第二角至少", expr: "53°" },
              { title: "最大角最多", expr: "180−105＝75°", highlight: true }
            ], "最大角 ≤ 75° ＜ 90°，三個角必定全是銳角！"),
            explanation: "一句話記住：最小角 52° 加上第二角至少 53° 已超過 100°，最大角必小於 90°！"
          }
        ]
      },

      // ==================== 第 8 題 ====================
      {
        num: 8,
        source: "學力架構仿寫-Q8",
        typeBadge: "🟢 純概念免算",
        concept: "180° 平分基準（90° 直角分界線）",
        guidingQuestion: "兩隊合分 180 分，如果平手就是各拿 90 分；現在其中一隊比較大，它一定超過幾分？",
        original: {
          stem: "在三角形 DEF 中，「∠D 和 ∠E 的角度和」比「∠F 的角度」小。請問三角形 DEF 是下列哪一種三角形？",
          options: [
            { text: "正三角形", tag: "未用 180° 平分概念", feedback: "正三角形每個角都是 60°，60°＋60°＝120°＞60°，跟題目相反喔！" },
            { text: "銳角三角形", tag: "看到文字寫「小」就誤選銳角", feedback: "∠D＋∠E 比較小，代表單獨一個 ∠F 拿超過 180° 的一半（＞90°），所以是鈍角喔！" },
            { text: "直角三角形", tag: "混淆平手與大於關係", feedback: "如果兩邊剛好「相等」才是各拿 90° 的直角三角形，現在 ∠F 更大！" },
            { text: "鈍角三角形", tag: null, feedback: "秒殺成功！∠F 一個人就超過 180° 的一半（＞90°），一定是鈍角三角形！" }
          ],
          answer: 3,
          explanationSvg: expAngleBalanceSVG("把 180° 分成兩隊對決：平手線＝90°", "∠D ＋ ∠E 隊", "∠F 隊", "<", "∠F 贏了 → ∠F ＞ 90°（鈍角！）", "只要有一個角大於 90°，就是鈍角三角形！"),
          explanation: "一句話記住：兩隊分 180°，贏的那隊（∠F）一定超過一半 90°，所以是鈍角三角形！"
        },
        similar: [
          {
            stem: "在三角形 PQR 中，「∠P 和 ∠Q 的角度和」剛好等於「∠R 的角度」。請問三角形 PQR 是哪一種三角形？",
            options: [
              { text: "銳角三角形", tag: "未用 180° 平分概念", feedback: "兩隊剛好平分 180°，每隊正好各拿 90°，所以 ∠R 是 90° 直角喔！" },
              { text: "鈍角三角形", tag: "混淆等於與大於關係", feedback: "兩邊相等是平手各拿 90°，沒有超過 90° 喔！" },
              { text: "直角三角形", tag: null, feedback: "完全正確！∠P＋∠Q＝∠R＝180°÷2＝90°，有一個直角就是直角三角形！" },
              { text: "正三角形", tag: "誤認相等即正三角形", feedback: "正三角形是三個角都 60°，兩角和 120° 不會等於第三角 60° 喔！" }
            ],
            answer: 2,
            explanationSvg: expAngleBalanceSVG("兩隊平手分 180°：各拿剛好 90°", "∠P ＋ ∠Q 隊", "∠R 隊", "=", "∠R ＝ 180° ÷ 2 ＝ 90°（直角！）", "有一個角剛好是 90°，就是直角三角形！"),
            explanation: "一句話記住：兩隊合起來 180° 又剛好平手，所以 ∠R 剛好是 90° 直角！"
          },
          {
            stem: "在三角形 XYZ 中，「∠X 的角度」大於「∠Y 和 ∠Z 的角度和」。請問三角形 XYZ 一定是哪一種三角形？",
            options: [
              { text: "銳角三角形", tag: "未用 180° 平分概念", feedback: "∠X 一個角就贏過另兩個角的總和，必定超過 90°，不可能是銳角三角形！" },
              { text: "鈍角三角形", tag: null, feedback: "答對了！∠X 拿走超過 180° 的一半（＞90°），必定是鈍角三角形！" },
              { text: "直角三角形", tag: "混淆大於與等於關係", feedback: "直角三角形是「剛好等於」另兩角之和，大於就會超過 90° 變鈍角！" },
              { text: "無法判斷", tag: "以為沒給確切度數就無法判斷", feedback: "不用確切度數，只要知道 ∠X ＞ 90° 就能百分之百確定是鈍角三角形！" }
            ],
            answer: 1,
            explanationSvg: expAngleBalanceSVG("把 180° 分兩隊：∠X 單挑 ∠Y＋∠Z", "∠X 隊", "∠Y ＋ ∠Z 隊", ">", "∠X 拿超過一半 → ∠X ＞ 90°（鈍角！）", "一個角大於 90° 即為鈍角三角形！"),
            explanation: "一句話記住：單獨一個角大於另外兩角的和，它一定超過 90°，必為鈍角三角形！"
          }
        ]
      },

      // ==================== 第 9 題 ====================
      {
        num: 9,
        source: "學力架構仿寫-Q9",
        typeBadge: "🔵 概念＋簡算",
        concept: "周角 360° 等分與內角和",
        guidingQuestion: "繞中心剛好拼滿一整圈是 360°，先除出角 1 和角 2，別忘了題目最後問的是角 3！",
        original: {
          stem: "林老師做了一種三個角都不一樣大的三角形模板。如圖，用 9 個角 1 剛好拼成一圈（甲圖），用 5 個角 2 剛好拼成一圈（乙圖）。請問這個三角形模板的「角 3」是多少度？",
          svg: makePinwheelSVG(9, 5, false),
          options: [
            { text: "40 度", tag: "算出角 1 就停手忘了求角 3", feedback: "40° 是角 1（360°÷9）喔！還要求角 2 再用 180° 減掉！" },
            { text: "68 度", tag: null, feedback: "滿分過關！角 1＝40°、角 2＝72°，角 3＝180°−40°−72°＝68°！" },
            { text: "72 度", tag: "算出角 2 就停手忘了求角 3", feedback: "72° 是角 2（360°÷5），題目問的是三角形的第三個角「角 3」喔！" },
            { text: "112 度", tag: "算出兩角之和未用 180° 去減", feedback: "40°＋72°＝112° 是角 1 加角 2，記得要用 180°−112° 才是角 3！" }
          ],
          answer: 1,
          explanationSvg: makePinwheelSVG(9, 5, true),
          explanation: "一句話記住：拼滿一圈是 360°，先除出角 1＝40°、角 2＝72°，再用 180° 扣掉得角 3＝68°！"
        },
        similar: [
          {
            stem: "美勞課用全等的三角形紙卡拼花紋。如圖，用 10 個角 1 拼成一圈（甲圖），用 4 個角 2 拼成一圈（乙圖）。請問紙卡的「角 3」是多少度？",
            svg: makePinwheelSVG(10, 4, false),
            options: [
              { text: "36 度", tag: "算出角 1 就停手忘了求角 3", feedback: "36° 是角 1（360°÷10），別忘了還要算角 3 喔！" },
              { text: "54 度", tag: null, feedback: "太棒了！角 1＝36°、角 2＝90°，角 3＝180°−36°−90°＝54°！" },
              { text: "64 度", tag: "減法退位計算失誤", feedback: "180°−90°＝90°，再減 36° 是 54°，再檢查一下借位喔！" },
              { text: "90 度", tag: "算出角 2 就停手忘了求角 3", feedback: "90° 是角 2（360°÷4），題目問的是角 3！" }
            ],
            answer: 1,
            explanationSvg: makePinwheelSVG(10, 4, true),
            explanation: "一句話記住：角 1＝360°÷10＝36°、角 2＝360°÷4＝90°，故角 3＝180°−36°−90°＝54°！"
          },
          {
            stem: "阿哲用相同的三角形積木拼圓盤。如圖，12 個角 1 拼滿一圈（甲圖），9 個角 2 拼滿一圈（乙圖）。請問這塊積木的「角 3」是多少度？",
            svg: makePinwheelSVG(12, 9, false),
            options: [
              { text: "30 度", tag: "算出角 1 就停手忘了求角 3", feedback: "30° 是角 1（360°÷12），還得求角 3 喔！" },
              { text: "40 度", tag: "算出角 2 就停手忘了求角 3", feedback: "40° 是角 2（360°÷9），題目問的是角 3！" },
              { text: "70 度", tag: "算出兩角之和未用 180° 去減", feedback: "30°＋40°＝70° 是前兩個角的和，再用 180° 減 70° 才是角 3！" },
              { text: "110 度", tag: null, feedback: "完全正確！角 1＝30°、角 2＝40°，角 3＝180°−30°−40°＝110°！" }
            ],
            answer: 3,
            explanationSvg: makePinwheelSVG(12, 9, true),
            explanation: "一句話記住：360°÷12＝30°、360°÷9＝40°，再用 180°−70°＝110° 求出角 3！"
          }
        ]
      },

      // ==================== 第 10 題 ====================
      {
        num: 10,
        source: "學力架構仿寫-Q10",
        typeBadge: "🟢 純概念免算",
        concept: "局部角重組與中心周角 360°",
        guidingQuestion: "把貼在外圍的角算給多邊形，中間擠在 O 點圍成一圈的角合起來剛好是幾度？",
        original: {
          stem: "如圖，從內部一點 O 連到各頂點，用甲、乙、丙、丁、戊、己共 6 個三角形剛好拼成一個六邊形。請問「這 6 個三角形的內角和總和」與「六邊形的內角和」相差多少度？",
          svg: makeCenterSplitPolySVG(6, "六邊形", false),
          options: [
            { text: "120 度", tag: "誤以為是正六邊形單一內角", feedback: "中間 6 個角合起來不是 120°，它們繞 O 點完整圍成一圈喔！" },
            { text: "180 度", tag: "誤把周角當成平角 180°", feedback: "繞中心 O 點整整一圈是周角 360°，不是半圈 180° 喔！" },
            { text: "360 度", tag: null, feedback: "免背公式神速秒殺！外圈就是六邊形內角和，多出來的正好是中間一圈周角 360°！" },
            { text: "720 度", tag: "算出六邊形內角和而非兩者之差", feedback: "720° 是六邊形的內角和本身，題目問的是兩者「相差」多少度！" }
          ],
          answer: 2,
          explanationSvg: makeCenterSplitPolySVG(6, "六邊形", true),
          explanation: "一句話記住：外圈角合起來就是多邊形內角和，多出來的剛好是中心那一圈 360°！"
        },
        similar: [
          {
            stem: "如圖，用甲、乙、丙、丁 4 個三角形在內部 O 點相會，剛好拼成一個四邊形。請問「這 4 個三角形的內角和總和」與「四邊形的內角和」相差多少度？",
            svg: makeCenterSplitPolySVG(4, "四邊形", false),
            options: [
              { text: "180 度", tag: "誤把周角當成平角 180°", feedback: "中間 4 個角繞 O 點轉了完整一圈，是 360° 不是 180° 喔！" },
              { text: "360 度", tag: null, feedback: "答對了！4 個三角形內角和＝720°，四邊形內角和＝360°，相差正好是中間那圈 360°！" },
              { text: "540 度", tag: "多邊形內角和計算混亂", feedback: "看看圖形中心 O 點，多出來的角剛好繞成一個完整的圓＝360°！" },
              { text: "720 度", tag: "把 4 個三角形總和當成答案", feedback: "720° 是 4 個三角形全部的內角和，還要扣掉外圍四邊形的 360°！" }
            ],
            answer: 1,
            explanationSvg: makeCenterSplitPolySVG(4, "四邊形", true),
            explanation: "一句話記住：4 個三角形全部內角扣掉外圍四邊形，剩下的正是中心 O 點的一圈 360°！"
          },
          {
            stem: "如圖，用 7 個三角形在內部 O 點交會，剛好拼成一個七邊形。請問「這 7 個三角形的內角和總和」與「七邊形的內角和」相差多少度？",
            svg: makeCenterSplitPolySVG(7, "七邊形", false),
            options: [
              { text: "180 度", tag: "誤把周角當成平角 180°", feedback: "中心 O 點繞一整圈是 360°，不是 180° 喔！" },
              { text: "270 度", tag: "周角概念不清", feedback: "完整繞一圈是 360° 周角，270° 只有四分之三圈喔！" },
              { text: "540 度", tag: "多邊形內角和公式混淆", feedback: "不用背七邊形公式！看圖就知道多出來的只有中心那圈 360°！" },
              { text: "360 度", tag: null, feedback: "完全掌握精髓！不管拼成幾邊形，從內部一點切開永遠只差中心一圈 360°！" }
            ],
            answer: 3,
            explanationSvg: makeCenterSplitPolySVG(7, "七邊形", true),
            explanation: "一句話記住：不管有幾個三角形，從中心 O 拼成多邊形，兩者永遠只差中心一圈 360°！"
          }
        ]
      }
    ]
  };
})();
