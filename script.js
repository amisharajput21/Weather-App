let inputBox = document.getElementById("ipt");
let addBtn = document.getElementById("btn");
let result = document.getElementById("result");

async function getWeather() {
    let city = inputBox.value.trim();

    if (city === "") {
        result.innerHTML = "Please enter a city name!";
        return;
    } // ← your error was here

    try {
        let response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`
        );
        let geoData = await response.json();

        if (!geoData.results || geoData.results.length === 0) {
            result.innerHTML = "City not found!";
            return;
        }

        let { latitude, longitude, name } = geoData.results[0];

        let response1 = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
        );
        let weatherData = await response1.json();

        let temp = weatherData.current_weather.temperature;

        result.innerHTML = `
            City: <b>${name}</b><br>
            Temperature: <b>${temp}°C</b>
        `;
    } catch (error) {
        result.innerHTML = "Error fetching weather data!";
        console.error(error);
    }
}
addBtn.addEventListener("click", getWeather);
