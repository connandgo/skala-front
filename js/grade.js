// ==========================================================================
// 성적 계산기 (강화 + 예쁜 커스텀 모달 버전)
//  - 과목 확장 / 0~100 검증 / 학점(A~F) / 최고·최저 과목
//  - native prompt·alert 대신 showPrompt·showAlert (async/await) 사용
// ==========================================================================

async function checkGrade() {
    // 1. 과목 데이터 (여기 배열만 수정하면 과목이 바뀜)
    var subjects = ["HTML", "CSS", "JavaScript", "Java", "SpringBoot"];

    var scores = [];   // 입력받은 점수 저장
    var total = 0;

    // 2. 과목 수만큼 점수 입력받기
    for (var i = 0; i < subjects.length; i++) {
        var raw = await showPrompt(subjects[i] + " 점수를 입력해 주세요. (0 ~ 100)");
        if (raw === null) { await showAlert("계산을 취소했습니다."); return; }

        var score = Number(raw);
        if (isNaN(score) || score < 0 || score > 100) {
            await showAlert("0 ~ 100 사이의 숫자를 입력해 주세요. 계산을 취소합니다.");
            return;
        }

        scores.push(score);
        total = total + score;
    }

    // 3. 평균과 학점
    var average = total / subjects.length;
    var grade = toGrade(average);

    // 4. 최고/최저 과목 찾기
    var maxIdx = 0;
    var minIdx = 0;
    for (var j = 1; j < scores.length; j++) {
        if (scores[j] > scores[maxIdx]) maxIdx = j;
        if (scores[j] < scores[minIdx]) minIdx = j;
    }

    // 5. 과목별 점수 줄 만들기
    var lines = "";
    for (var k = 0; k < subjects.length; k++) {
        lines = lines + "• " + subjects[k] + ": " + scores[k] + "점\n";
    }

    // 6. 최종 성적표 출력
    await showAlert(
        "📊 성적 결과표\n" +
        lines +
        "-------------------\n" +
        "• 총점: " + total + "점\n" +
        "• 평균: " + average.toFixed(1) + "점 (" + grade + "학점)\n" +
        "• 최고 과목: " + subjects[maxIdx] + " (" + scores[maxIdx] + "점)\n" +
        "• 최저 과목: " + subjects[minIdx] + " (" + scores[minIdx] + "점)\n" +
        "-------------------\n" +
        "• 결과: " + (average >= 60 ? "🎉 합격입니다!" : "❌ 불합격입니다. 다음 기회에!")
    );
}

// 평균 점수를 학점(A~F)으로 변환
function toGrade(avg) {
    if (avg >= 90) return "A";
    if (avg >= 80) return "B";
    if (avg >= 70) return "C";
    if (avg >= 60) return "D";
    return "F";
}
