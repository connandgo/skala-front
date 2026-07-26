// =========================================================
// bento.js
//  - 다크모드 토글
//  - 탭 필터: 관련 카드 맨 위로 정렬 + 나머지 반투명 (FLIP)
//  - Toggle Lockdown: 포인터 기반 드래그 (커서 따라다니는 clone + 원본은 자리 이동)
// =========================================================

if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");

// ---- 다크모드 ----
function toggleTheme() {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
    updateThemeIcon();
}
function updateThemeIcon() {
    var btn = document.getElementById("theme-toggle");
    if (btn) btn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
}

// ---- FLIP: 순서 변경 전후 위치를 재서 부드럽게 미끄러뜨림 ----
function flipReorder(mutate, dur) {
    dur = dur || 400;
    var cards = Array.prototype.slice.call(document.querySelectorAll(".bento-card:not(.drag-clone)"));
    var first = new Map();
    cards.forEach(function (c) { first.set(c, c.getBoundingClientRect()); });

    mutate();

    cards.forEach(function (c) {
        var f = first.get(c); if (!f) return;
        var l = c.getBoundingClientRect();
        var dx = f.left - l.left, dy = f.top - l.top;
        if (!dx && !dy) return;
        c.getAnimations().forEach(function (a) { if (a.isFlip) a.cancel(); });
        var anim = c.animate(
            [{ transform: "translate(" + dx + "px," + dy + "px)" }, { transform: "translate(0,0)" }],
            { duration: dur, easing: "cubic-bezier(.22,.61,.36,1)" }
        );
        anim.isFlip = true;
    });
}

// ---- 탭 필터 ----
function filterCards(cat) {
    flipReorder(function () {
        var grid = document.querySelector(".bento");
        var cards = Array.prototype.slice.call(grid.querySelectorAll(".bento-card"));
        var matching = [], others = [];
        cards.forEach(function (c) {
            c.classList.remove("dimmed", "focused");
            if (cat === "all") { matching.push(c); return; }
            if (c.dataset.cat === cat) { c.classList.add("focused"); matching.push(c); }
            else { c.classList.add("dimmed"); others.push(c); }
        });
        matching.concat(others).forEach(function (c) { grid.appendChild(c); });
    }, 520);
}
function setupTabs() {
    var tabs = document.querySelectorAll(".tab");
    tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
            tabs.forEach(function (t) { t.classList.remove("active"); });
            tab.classList.add("active");
            filterCards(tab.dataset.cat);
        });
    });
}

// ---- Toggle Lockdown (포인터 기반 드래그) ----
function toggleLock() {
    var on = document.body.classList.toggle("unlocked");
    var btn = document.getElementById("lockdown-btn");
    if (btn) { btn.textContent = on ? "🔒 위치 잠그기" : "🔓 위치 변경"; btn.classList.toggle("on", on); }
}

var dragEl = null, clone = null, offX = 0, offY = 0, lastReorder = 0;

function onPointerDown(e) {
    if (!document.body.classList.contains("unlocked")) return;
    if (e.target.closest("input, select, textarea")) return;   // 검색창/드롭다운은 드래그 안 함
    var card = e.target.closest(".bento-card");
    var grid = document.querySelector(".bento");
    if (!card || !grid.contains(card)) return;
    e.preventDefault();

    dragEl = card;
    var r = card.getBoundingClientRect();
    offX = e.clientX - r.left;
    offY = e.clientY - r.top;

    // 커서를 따라다니는 복제본
    clone = card.cloneNode(true);
    clone.classList.add("drag-clone");
    clone.style.width = r.width + "px";
    clone.style.height = r.height + "px";
    clone.style.left = r.left + "px";
    clone.style.top = r.top + "px";
    document.body.appendChild(clone);

    card.classList.add("placeholder");     // 원본은 자리 표시(흐리게)
    document.body.classList.add("dragging-active");

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
}

function onPointerMove(e) {
    if (!dragEl) return;
    // 복제본은 커서를 그대로 따라감 (원하는 곳까지 자유롭게)
    clone.style.left = (e.clientX - offX) + "px";
    clone.style.top = (e.clientY - offY) + "px";

    var now = Date.now();
    if (now - lastReorder < 60) return;   // 가벼운 스로틀

    // 커서 바로 아래의 카드 (clone 은 pointer-events:none 이라 통과됨)
    var el = document.elementFromPoint(e.clientX, e.clientY);
    var target = el ? el.closest(".bento-card") : null;
    if (!target || target === dragEl || target.classList.contains("drag-clone")) return;

    var grid = target.parentNode;
    var r = target.getBoundingClientRect();
    // 세로로 긴 카드는 위/아래, 아니면 좌/우 기준. 가운데 40~60%는 데드존
    var vertical = r.height >= r.width;
    var rel = vertical ? (e.clientY - r.top) / r.height : (e.clientX - r.left) / r.width;
    if (rel > 0.4 && rel < 0.6) return;
    var before = rel < 0.5;

    var ref = before ? target : target.nextSibling;
    if (ref === dragEl || ref === dragEl.nextSibling) return;   // 이미 제자리

    lastReorder = now;
    flipReorder(function () { grid.insertBefore(dragEl, ref); }, 360);
}

function onPointerUp() {
    if (!dragEl) return;
    dragEl.classList.remove("placeholder");
    document.body.classList.remove("dragging-active");
    if (clone) { clone.remove(); clone = null; }
    window.removeEventListener("pointermove", onPointerMove);
    window.removeEventListener("pointerup", onPointerUp);
    dragEl = null;
}

function setupDrag() {
    var grid = document.querySelector(".bento");
    // 네이티브 드래그(이미지 끌기 등) 방지
    grid.querySelectorAll(".bento-card").forEach(function (c) { c.setAttribute("draggable", "false"); });
    grid.addEventListener("pointerdown", onPointerDown);
}

window.addEventListener("DOMContentLoaded", function () {
    updateThemeIcon();
    setupTabs();
    setupDrag();

    // 서브 페이지에서 '기능/소개' 링크로 올 때 해당 필터 자동 적용 (index.html#tool 등)
    var h = location.hash.replace("#", "");
    if (h === "about" || h === "tool") {
        var t = document.querySelector('.tab[data-cat="' + h + '"]');
        if (t) t.click();
    }
});
