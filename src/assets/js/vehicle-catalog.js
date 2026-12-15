(function () {
  "use strict";
  var tools = document.querySelector(".catalog-search"), query = document.getElementById("catalog-query"), maker = document.getElementById("catalog-maker"), reset = document.getElementById("catalog-reset"), count = document.getElementById("catalog-count"), empty = document.getElementById("catalog-empty");
  var groups = Array.from(document.querySelectorAll(".catalog-group"));
  if (!tools || !query || !maker || !reset || !count || !empty || !groups.length) return;
  function normalize(value) {
    return value.normalize("NFKC").replace(/[\u3041-\u3096]/g, function (letter) { return String.fromCharCode(letter.charCodeAt(0) + 0x60); })
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[\s\-_.・／/]/g, "");
  }
  var source = groups.map(function (group) {
    return { element: group, key: group.getAttribute("data-maker"), count: group.querySelector(".catalog-group-count"), rows: Array.from(group.querySelectorAll("[data-catalog-row]")).map(function (row) {
      var raw = row.getAttribute("data-search") || "";
      return { element: row, text: normalize(raw), words: raw.normalize("NFKC").split(/\s+/).map(normalize).filter(Boolean) };
    }) };
  });
  var beforeFilter = null;
  function update() {
    var raw = query.value.normalize("NFKC"), word = normalize(raw), terms = raw.split(/\s+/).map(normalize).filter(Boolean);
    var selected = maker.value, active = Boolean(word || selected), total = 0;
    function everyWord(row) { return terms.every(function (term) { return row.words.indexOf(term) !== -1; }); }
    function anyRow(predicate) { return source.some(function (group) { return (!selected || selected === group.key) && group.rows.some(predicate); }); }
    // Whole words avoid matching "SA MG" inside "MERCEDES-AMG" after separators are removed.
    // Concatenated names and partial terms remain fallbacks when whole words do not match.
    var wholeWords = terms.length > 1 && anyRow(everyWord);
    var contiguous = !wholeWords && Boolean(word) && anyRow(function (row) { return row.text.indexOf(word) !== -1; });
    if (active && beforeFilter === null) beforeFilter = groups.map(function (group) { return group.open; });
    source.forEach(function (group, index) {
      var matches = 0;
      group.rows.forEach(function (row) {
        var matchesQuery = !word || (wholeWords ? everyWord(row) : contiguous ? row.text.indexOf(word) !== -1
          : terms.every(function (term) { return row.text.indexOf(term) !== -1; }));
        var show = (!selected || selected === group.key) && matchesQuery;
        row.element.hidden = !show; if (show) matches++;
      });
      group.element.hidden = matches === 0;
      group.count.textContent = matches + "車種";
      if (active && matches > 0) group.element.open = true;
      else if (!active && beforeFilter !== null) group.element.open = beforeFilter[index];
      total += matches;
    });
    if (!active) beforeFilter = null;
    count.textContent = active ? "条件に一致するページ：" + total + "件" : "公開中の" + total + "ページ";
    empty.hidden = total !== 0;
  }
  query.addEventListener("input", update); maker.addEventListener("change", update);
  reset.addEventListener("click", function () { query.value = ""; maker.value = ""; update(); query.focus(); });
  // Search text stays in this DOM only: no URL parameters, storage, analytics event or request.
  tools.hidden = false;
})();
