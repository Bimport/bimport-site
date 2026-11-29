/* Opt-in for classic-car drafts. Preserve the common form's initialization and transport. */
(function () {
  "use strict";
  var select = document.getElementById("f-year");
  if (!select) return;
  Array.prototype.forEach.call(select.options, function (option) {
    var match = /^(\d{4})年（）$/.exec(option.value);
    if (!match) return;
    var year = Number(match[1]);
    var era = year >= 1926 ? "昭和" + (year === 1926 ? "元" : year - 1925) + "年"
      : year >= 1912 ? "大正" + (year === 1912 ? "元" : year - 1911) + "年" : "";
    var label = year + "年" + (era ? "（" + era + "）" : "");
    option.value = label;
    option.textContent = label;
  });
})();
