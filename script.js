// 🔑 Your WeatherAPI key
const API_KEY = "26fc4e5e78a348489a773830262803";

// 🌍 Get weather by city
async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();

    if (!city) {
        showError('Please enter a city name');
        return;
    }

    fetchWeatherData(city);
}

// 📍 Get weather by current location
function getCurrentLocationWeather() {
    if (!navigator.geolocation) {
        showError('Geolocation not supported');
        return;
    }

    showLoading();

    navigator.geolocation.getCurrentPosition(
        (pos) => {
            const { latitude, longitude } = pos.coords;
            fetchWeatherData(`${latitude},${longitude}`);
        },
        () => showError('Location access denied')
    );
}

// 🔄 Fetch weather data
async function fetchWeatherData(query) {
    showLoading();

    try {
        const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${query}`;
        const res = await fetch(url);
        const data = await res.json();

        if (data.error) {
            throw new Error(data.error.message);
        }

        displayWeather(data);

    } catch (err) {
        showError(err.message);
    }
}

// 📊 Display weather
function displayWeather(data) {
    document.getElementById('location').textContent =
        `${data.location.name}, ${data.location.country}`;

    document.getElementById('temperature').textContent =
        `${Math.round(data.current.temp_c)}°C`;

    document.getElementById('weather').textContent =
        data.current.condition.text;

    document.getElementById('humidity').textContent =
        `Humidity: ${data.current.humidity}%`;

    document.getElementById('wind').textContent =
        `Wind: ${data.current.wind_kph} km/h`;

    // 🌤️ Icon
    document.getElementById('weatherIcon').src =
        "https:" + data.current.condition.icon;
}

// ⏳ Loading (FIXED - no innerHTML issue)
function showLoading() {
    document.getElementById('location').textContent = "Loading...";
    document.getElementById('temperature').textContent = "--°C";
    document.getElementById('weather').textContent = "Please wait...";
    document.getElementById('humidity').textContent = "";
    document.getElementById('wind').textContent = "";
}

// ❌ Error handling (FIXED)
function showError(msg) {
    document.getElementById('location').textContent = "Error";
    document.getElementById('temperature').textContent = "--";
    document.getElementById('weather').textContent = msg;
    document.getElementById('humidity').textContent = "";
    document.getElementById('wind').textContent = "";
}