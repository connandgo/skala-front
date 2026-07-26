// ==========================================================================
// 예쁜 커스텀 모달 (native alert/prompt 대체)
//  - showAlert(message)            → Promise<true>            (확인만)
//  - showPrompt(message, 기본값)    → Promise<string | null>   (취소 시 null)
//  * async 함수 안에서 await 로 순서대로 호출해서 씁니다.
//  * 필요한 HTML(#modal-overlay ...)은 index.html 에 들어있습니다.
// ==========================================================================

function showAlert(message) {
    return openModal(message, false, "");
}

function showPrompt(message, defaultValue) {
    return openModal(message, true, defaultValue || "");
}

function openModal(message, isPrompt, defaultValue) {
    return new Promise(function (resolve) {
        var overlay   = document.getElementById("modal-overlay");
        var msgEl     = document.getElementById("modal-message");
        var input     = document.getElementById("modal-input");
        var okBtn     = document.getElementById("modal-ok");
        var cancelBtn = document.getElementById("modal-cancel");

        msgEl.textContent = message;   // \n 은 CSS white-space: pre-line 으로 줄바꿈됨

        if (isPrompt) {
            input.style.display = "block";
            input.value = defaultValue;
            cancelBtn.style.display = "inline-block";
        } else {
            input.style.display = "none";
            cancelBtn.style.display = "none";
        }

        overlay.style.display = "flex";   // 팝업 열기
        if (isPrompt) { input.focus(); }

        function close(result) {
            overlay.style.display = "none";
            okBtn.onclick = null;
            cancelBtn.onclick = null;
            input.onkeydown = null;
            resolve(result);
        }

        okBtn.onclick = function () {
            close(isPrompt ? input.value : true);
        };
        cancelBtn.onclick = function () {
            close(null);
        };
        // Enter = 확인, Esc = 취소
        input.onkeydown = function (e) {
            if (e.key === "Enter") { okBtn.onclick(); }
            else if (e.key === "Escape") { cancelBtn.onclick(); }
        };
    });
}
