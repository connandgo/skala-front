// ==========================================================================
// 내 가방 보기
//  - 데이터 확장 (카테고리 · 무게 속성 추가)
//  - 개수 많은 순으로 정렬
//  - 총 종류 / 총 개수 / 총 무게 합계 계산
// ==========================================================================

async function showMyBag() {
    // 1. 물품 데이터 (name, count 에 category · weight(개당 g) 추가)
    var myBag = [
        { name: "여권 ✈️",    count: 1, category: "필수",     weight: 50 },
        { name: "스마트폰 📱", count: 2, category: "전자기기", weight: 200 },
        { name: "지갑 💳",     count: 1, category: "필수",     weight: 150 },
        { name: "충전기 🔌",   count: 3, category: "전자기기", weight: 100 },
        { name: "옷 👕",       count: 5, category: "의류",     weight: 300 }
    ];

    // 2. 개수 많은 순(내림차순)으로 정렬
    myBag.sort(function (a, b) {
        return b.count - a.count;
    });

    // 3. 목록 만들면서 총 개수 · 총 무게 누적
    var totalCount = 0;
    var totalWeight = 0;
    var resultText = "🎒 [내 가방 속 물품 목록]\n";
    resultText = resultText + "-----------------------------\n";

    for (var i = 0; i < myBag.length; i++) {
        var item = myBag[i];
        var itemWeight = item.weight * item.count;   // 물건별 총 무게

        resultText = resultText + "- " + item.name + " (" + item.category + ") : "
                   + item.count + "개, " + itemWeight + "g\n";

        totalCount = totalCount + item.count;
        totalWeight = totalWeight + itemWeight;
    }

    // 4. 합계 출력
    resultText = resultText + "-----------------------------\n";
    resultText = resultText + "총 종류: " + myBag.length + "가지\n";
    resultText = resultText + "총 개수: " + totalCount + "개\n";
    resultText = resultText + "총 무게: " + totalWeight + "g (" + (totalWeight / 1000).toFixed(2) + "kg)";

    await showAlert(resultText);
}
