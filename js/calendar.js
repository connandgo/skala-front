// =========================================================
// calendar.js  —  월간 달력 월별 페이지 넘김 (◀ 이전 달 / 다음 달 ▶)
// =========================================================

window.addEventListener("DOMContentLoaded", function () {
    var blocks = Array.prototype.slice.call(document.querySelectorAll(".month-block"));
    if (!blocks.length) return;

    var idx = 0;
    var prev = document.getElementById("prevM");
    var next = document.getElementById("nextM");
    var label = document.getElementById("monthLabel");

    // data-m="2026-07" → "2026년 7월"
    function labelOf(block) {
        var parts = (block.dataset.m || "").split("-");
        if (parts.length === 2) return parts[0] + "년 " + parseInt(parts[1], 10) + "월";
        return "";
    }

    function show(i) {
        blocks.forEach(function (b, k) { b.classList.toggle("active", k === i); });
        if (label) label.textContent = labelOf(blocks[i]);
        if (prev) prev.disabled = (i === 0);
        if (next) next.disabled = (i === blocks.length - 1);
    }

    if (prev) prev.addEventListener("click", function () { if (idx > 0) { idx--; show(idx); } });
    if (next) next.addEventListener("click", function () { if (idx < blocks.length - 1) { idx++; show(idx); } });

    show(0);   // 첫 달(7월)부터
});
