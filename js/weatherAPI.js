// =========================================================
// weatherAPI.js  —  데이터 담당 (Open-Meteo API 호출)
// [과제] 실시간 날씨 - 비동기 호출 / 모듈분리
//  * export async function 으로 분리
// =========================================================

export async function getWeather(lat, lon) {
    // Open-Meteo 무료 API (현재 온도 + 습도)
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m`;

    const res = await fetch(url);              // fetch + async/await
    if (!res.ok) throw new Error("날씨 요청 실패: " + res.status);

    const data = await res.json();
    return data.current;   // { temperature_2m, relative_humidity_2m, time, ... }
}
