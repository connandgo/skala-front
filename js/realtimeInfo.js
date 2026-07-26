// =========================================================
// realtimeInfo.js  —  화면 담당 (DOM 조작 / 이벤트)
// [과제] 실시간 날씨 - DOM/이벤트 + 비동기 호출 + 모듈분리
//  * weatherAPI.js 에서 getWeather 를 import 하여 처리
// =========================================================

import { getWeather } from "./weatherAPI.js";

const select = document.getElementById("city-select");
const box = document.getElementById("weather-box");

if (select && box) {
    // 도시를 바꿀 때마다(change 이벤트) 실행
    select.addEventListener("change", async () => {
        const val = select.value;
        if (!val) { box.innerHTML = "도시를 선택하세요."; return; }

        const name = select.options[select.selectedIndex].text;
        const [lat, lon] = val.split(",");

        // 1) DOM/이벤트 : 도시 이름 + 좌표를 즉시 화면에 표시 + 로딩 메시지
        box.innerHTML = `
            <div class="w-city">${name}</div>
            <div class="w-coord">위도 ${lat} · 경도 ${lon}</div>
            <div class="w-loading">로딩 중… ⏳</div>
        `;

        // 2) 비동기 호출 : 실제 날씨 데이터를 받아와 온도/습도 표시
        try {
            const w = await getWeather(lat, lon);
            box.innerHTML = `
                <div class="w-city">${name}</div>
                <div class="w-coord">위도 ${lat} · 경도 ${lon}</div>
                <div class="w-temp">🌡️ ${w.temperature_2m}°C</div>
                <div class="w-humid">💧 습도 ${w.relative_humidity_2m}%</div>
            `;
        } catch (e) {
            box.innerHTML = `
                <div class="w-city">${name}</div>
                <div class="w-err">날씨를 가져오지 못했어요 😢</div>
            `;
        }
    });
}
