

async function getWeather() {
    const city = document.getElementById("city").value.trim();
    const apiKey = "5a76f4bf2a3995d802d5c186f1ba88e1";
    const weatherBox = document.getElementById("weatherBox");
    const error = document.getElementById("error");

    weatherBox.style.display = "none";
    error.innerHTML = "";

    if (!city) {
        error.innerHTML = "Please enter a city name.";
        return;
    }

    if (!apiKey || apiKey === "YOUR_API_KEY") {
        error.innerHTML = "API key missing. Replace YOUR_API_KEY with your OpenWeatherMap key.";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    try {
        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            if (String(data.cod) === "404") {
                error.innerHTML = "City not found.";
            } else if (String(data.cod) === "401") {
                error.innerHTML = "Invalid API key. Check your OpenWeatherMap API key.";
            } else {
                error.innerHTML = data.message || "Unable to fetch weather data.";
            }
            return;
        }

        document.getElementById("cityName").innerHTML = data.name;
        document.getElementById("temperature").innerHTML = Math.round(data.main.temp) + "°C";
        document.getElementById("condition").innerHTML = data.weather[0].main;
        document.getElementById("humidity").innerHTML = data.main.humidity;
        document.getElementById("wind").innerHTML = data.wind.speed;

        weatherBox.style.display = "block";
    } catch (err) {
        error.innerHTML = "Something went wrong. Check your network and API key.";
        console.error(err);
    }
}

