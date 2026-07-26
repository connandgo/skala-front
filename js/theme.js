// =========================================================
// theme.js  —  서브 페이지 공용 : 다크모드 (상단바 토글 버튼 사용)
//  * 메인(index)에서 켠 다크모드를 localStorage 로 이어받음
// =========================================================

// 저장된 테마 즉시 적용
(function () {
    if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
})();

function toggleTheme() {
    document.body.classList.toggle("dark");
    var dark = document.body.classList.contains("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
    var b = document.getElementById("theme-toggle");
    if (b) b.textContent = dark ? "☀️" : "🌙";
}

// 로드 시 상단바 토글 아이콘 맞추기
window.addEventListener("DOMContentLoaded", function () {
    var b = document.getElementById("theme-toggle");
    if (b) b.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});
