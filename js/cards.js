// =========================================================
// cards.js  —  서브 페이지 콘텐츠를 카드로 자동 래핑 (메인처럼 세련되게)
//  * 컨테이너 안 요소들을 섹션 단위(<h2>/<details>/<form>)로 묶어 .card 로 감쌈
//  * <h1> 은 히어로(카드 밖), <hr> 은 제거
// =========================================================

window.addEventListener("DOMContentLoaded", function () {
    var container = document.querySelector(".container");
    if (!container || container.dataset.carded) return;
    container.dataset.carded = "1";

    var children = Array.prototype.slice.call(container.children);
    var card = null;

    children.forEach(function (el) {
        var tag = el.tagName;

        if (tag === "HR") { el.remove(); return; }      // 구분선 제거
        if (tag === "H1") { card = null; return; }       // 히어로는 카드 밖 그대로

        // 새 카드를 여는 요소들
        var startsNew = (tag === "H2" || tag === "DETAILS" || tag === "FORM" || tag === "SECTION");

        if (startsNew || !card) {
            card = document.createElement("section");
            card.className = "card";
            container.insertBefore(card, el);
        }
        card.appendChild(el);
    });
});
