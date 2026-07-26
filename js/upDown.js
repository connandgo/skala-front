// ==========================================================================
// 업다운 숫자 맞추기 게임 (강화 + 예쁜 커스텀 모달 버전)
//  - 난이도 선택 / 기회 제한 / 범위 힌트 / localStorage 최고기록
//  - native prompt·alert 대신 showPrompt·showAlert (async/await) 사용
// ==========================================================================

async function startGame() {

    // 1. 난이도 데이터 (이 객체만 바꾸면 난이도 조정 가능)
    var levels = {
        "1": { name: "쉬움",   max: 30,  tries: 6 },
        "2": { name: "보통",   max: 50,  tries: 7 },
        "3": { name: "어려움", max: 100, tries: 8 }
    };

    // 2. 난이도 선택
    var pick = await showPrompt("난이도를 선택하세요.\n1: 쉬움 (1~30)\n2: 보통 (1~50)\n3: 어려움 (1~100)", "2");
    if (pick === null) { await showAlert("게임이 취소되었습니다."); return; }

    var level = levels[pick];
    if (!level) { await showAlert("1, 2, 3 중에서 선택해 주세요."); return; }

    // 3. 비밀 숫자 + 남은 범위 초기화
    var computerNum = Math.floor(Math.random() * level.max) + 1;
    var count = 0;
    var low = 1;
    var high = level.max;

    console.log("[치트] 이번 판 비밀 숫자: " + computerNum);

    // 4. 정해진 기회(level.tries) 만큼만 반복
    while (count < level.tries) {
        var remain = level.tries - count;
        var raw = await showPrompt(
            "[" + level.name + "] " + low + " ~ " + high + " 사이의 숫자를 맞혀보세요!\n" +
            "(남은 기회: " + remain + "번)"
        );

        if (raw === null) { await showAlert("게임이 취소되었습니다."); return; }

        var userGuess = Number(raw);
        if (isNaN(userGuess) || userGuess < 1) {
            await showAlert("올바른 숫자를 입력해 주세요.");
            continue;   // 잘못 입력 → 기회 소진 없이 다시
        }

        count = count + 1;

        if (userGuess === computerNum) {
            await showAlert("🎉 정답! " + count + "번 만에 맞혔어요!");
            await saveRecord(level.name, count);   // 최고기록 저장/표시
            return;

        } else if (userGuess > computerNum) {
            high = Math.min(high, userGuess - 1);          // 위쪽 범위 좁히기
            await showAlert("🔽 Down! 더 작은 숫자예요.\n남은 범위: " + low + " ~ " + high);

        } else {
            low = Math.max(low, userGuess + 1);            // 아래쪽 범위 좁히기
            await showAlert("🔼 Up! 더 큰 숫자예요.\n남은 범위: " + low + " ~ " + high);
        }
    }

    // 5. 기회를 다 쓰면 게임 오버
    await showAlert("💥 게임 오버! 기회를 모두 사용했어요.\n정답은 " + computerNum + " 였습니다.");
}

// 난이도별 최소 도전 횟수를 localStorage 에 저장하고, 최고기록을 알려줌
async function saveRecord(levelName, count) {
    var key = "updown_best_" + levelName;
    var best = localStorage.getItem(key);   // 없으면 null

    if (best === null || count < Number(best)) {
        localStorage.setItem(key, count);
        await showAlert("🏆 새로운 최고기록 달성! [" + levelName + "] " + count + "번");
    } else {
        await showAlert("이번 기록: " + count + "번 / 최고기록 [" + levelName + "]: " + best + "번");
    }
}
