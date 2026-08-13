"use strict";


/* =========================================
   CONFIGURATION
========================================= */

/*
 * IMPORTANT:
 *
 * Get your API key from OpenWeather
 * and replace the value below.
 *
 * Example:
 *
 * const API_KEY = "your_actual_api_key";
 */



/* =========================================
   ELEMENTS
========================================= */

const cityInput =
    document.getElementById("cityInput");

const searchButton =
    document.getElementById("searchButton");

const locationButton =
    document.getElementById("locationButton");

const themeButton =
    document.getElementById("themeButton");

const loading =
    document.getElementById("loading");

const weatherContent =
    document.getElementById("weatherContent");

const errorMessage =
    document.getElementById("errorMessage");

const forecastGrid =
    document.getElementById("forecastGrid");

const cityName =
    document.getElementById("cityName");

const currentDate =
    document.getElementById("currentDate");

const weatherIcon =
    document.getElementById("weatherIcon");

const temperature =
    document.getElementById("temperature");

const feelsLike =
    document.getElementById("feelsLike");

const weatherDescription =
    document.getElementById("weatherDescription");

const humidity =
    document.getElementById("humidity");

const wind =
    document.getElementById("wind");

const pressure =
    document.getElementById("pressure");

const visibility =
    document.getElementById("visibility");

const sunrise =
    document.getElementById("sunrise");

const sunset =
    document.getElementById("sunset");

const rainChance =
    document.getElementById("rainChance");

const humidityDetail =
    document.getElementById("humidityDetail");

const rainProgress =
    document.getElementById("rainProgress");

const humidityProgress =
    document.getElementById("humidityProgress");

const year =
    document.getElementById("year");


/* =========================================
   INITIALIZATION
========================================= */

year.textContent =
    new Date().getFullYear();


/*
 * Show Nairobi initially.
 *
 * You can change this to any city.
 */

window.addEventListener(
    "DOMContentLoaded",
    () => {

        cityInput.value = "Nairobi";

        loadWeather("Nairobi");

    }
);


/* =========================================
   SEARCH
========================================= */

searchButton.addEventListener(
    "click",
    () => {

        searchWeather();

    }
);


cityInput.addEventListener(
    "keydown",
    event => {

        if (event.key === "Enter") {

            searchWeather();

        }

    }
);


function searchWeather() {

    const city =
        cityInput.value.trim();


    if (!city) {

        showError(
            "Please enter a city name."
        );

        return;
    }


    loadWeather(city);

}


/* =========================================
   LOAD WEATHER
========================================= */

async function loadWeather(city) {

    showLoading();
    hideError();

    try {

        const response =
            await fetch(
                `/api/weather?city=${encodeURIComponent(city)}`
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.error ||
                "Unable to get weather information."
            );

        }


        updateCurrentWeather(
            data.current
        );


        updateForecast(
            data.forecast
        );


        updateExtraInformation(
            data.current,
            data.forecast
        );


        weatherContent.classList.remove(
            "hidden"
        );

    } catch (error) {

        weatherContent.classList.add(
            "hidden"
        );


        showError(
            error.message ||
            "Unable to get weather information."
        );

    } finally {

        hideLoading();

    }

}

/* =========================================
   CURRENT WEATHER
========================================= */

function updateCurrentWeather(data) {

    cityName.textContent =
        `${data.name}, ${data.sys.country}`;


    currentDate.textContent =
        formatDate(
            new Date()
        );


    temperature.textContent =
        `${Math.round(data.main.temp)}°`;


    feelsLike.textContent =
        `${Math.round(data.main.feels_like)}°`;


    weatherDescription.textContent =
        data.weather[0].description;


    weatherIcon.textContent =
        getWeatherEmoji(
            data.weather[0].id
        );


    humidity.textContent =
        `${data.main.humidity}%`;


    humidityDetail.textContent =
        `${data.main.humidity}%`;


    humidityProgress.style.width =
        `${data.main.humidity}%`;


    wind.textContent =
        `${Math.round(data.wind.speed * 3.6)} km/h`;


    pressure.textContent =
        `${data.main.pressure} hPa`;


    visibility.textContent =
        `${(data.visibility / 1000).toFixed(1)} km`;


    sunrise.textContent =
        formatTime(
            data.sys.sunrise
        );


    sunset.textContent =
        formatTime(
            data.sys.sunset
        );

}


/* =========================================
   FORECAST
========================================= */

function updateForecast(data) {

    forecastGrid.innerHTML = "";


    const dailyForecast =
        getDailyForecast(
            data.list
        );


    dailyForecast
        .slice(0, 5)
        .forEach(day => {

            const card =
                createForecastCard(
                    day
                );

            forecastGrid.appendChild(
                card
            );

        });


    /*
     * Calculate approximate rain probability
     * from forecast entries.
     */

    const firstDay =
        data.list.slice(0, 8);


    let highestRainChance = 0;


    firstDay.forEach(item => {

        const chance =
            Math.round(
                (item.pop || 0) * 100
            );


        if (
            chance >
            highestRainChance
        ) {

            highestRainChance =
                chance;

        }

    });


    rainChance.textContent =
        `${highestRainChance}%`;


    rainProgress.style.width =
        `${highestRainChance}%`;

}


/* =========================================
   GROUP DAILY FORECAST
========================================= */

function getDailyForecast(list) {

    const days = {};


    list.forEach(item => {

        const date =
            new Date(
                item.dt * 1000
            );


        const key =
            date.toISOString()
                .split("T")[0];


        if (!days[key]) {

            days[key] = [];

        }


        days[key].push(item);

    });


    return Object.values(days)
        .map(items => {

            const midday =
                items.find(item => {

                    const hour =
                        new Date(
                            item.dt * 1000
                        ).getHours();

                    return hour >= 11 &&
                        hour <= 14;

                }) ||
                items[0];


            const temperatures =
                items.map(
                    item => item.main.temp
                );


            return {

                date:
                    new Date(
                        midday.dt * 1000
                    ),

                high:
                    Math.max(
                        ...temperatures
                    ),

                low:
                    Math.min(
                        ...temperatures
                    ),

                weather:
                    midday.weather[0]

            };

        });

}


/* =========================================
   FORECAST CARD
========================================= */

function createForecastCard(day) {

    const card =
        document.createElement(
            "article"
        );


    card.className =
        "forecast-card";


    const dayName =
        day.date.toLocaleDateString(
            undefined,
            {
                weekday: "short"
            }
        );


    card.innerHTML = `

        <div class="forecast-day">
            ${dayName}
        </div>

        <div class="forecast-icon">
            ${getWeatherEmoji(day.weather.id)}
        </div>

        <div class="forecast-temperature">

            <span class="forecast-high">
                ${Math.round(day.high)}°
            </span>

            <span class="forecast-low">
                ${Math.round(day.low)}°
            </span>

        </div>

        <div class="forecast-description">
            ${day.weather.description}
        </div>

    `;


    return card;

}


/* =========================================
   EXTRA INFORMATION
========================================= */

function updateExtraInformation(
    currentData,
    forecastData
) {

    const rain =
        forecastData.list[0].pop || 0;


    const rainPercentage =
        Math.round(
            rain * 100
        );


    rainChance.textContent =
        `${rainPercentage}%`;


    rainProgress.style.width =
        `${rainPercentage}%`;

}


/* =========================================
   WEATHER EMOJIS
========================================= */

function getWeatherEmoji(id) {

    if (id >= 200 && id < 300) {

        return "⛈️";

    }


    if (id >= 300 && id < 400) {

        return "🌦️";

    }


    if (id >= 500 && id < 600) {

        return "🌧️";

    }


    if (id >= 600 && id < 700) {

        return "❄️";

    }


    if (id >= 700 && id < 800) {

        return "🌫️";

    }


    if (id === 800) {

        return "☀️";

    }


    if (id > 800 && id < 900) {

        return "☁️";

    }


    return "🌤️";

}


/* =========================================
   LOCATION
========================================= */

async function loadWeatherByCoordinates(
    latitude,
    longitude
) {

    showLoading();
    hideError();

    try {

        const response =
            await fetch(
                `/api/weather/location?lat=${encodeURIComponent(latitude)}&lon=${encodeURIComponent(longitude)}`
            );


        const data =
            await response.json();


        if (!response.ok) {

            throw new Error(
                data.error ||
                "Unable to find your location."
            );

        }


        cityInput.value =
            data.current.name;


        updateCurrentWeather(
            data.current
        );


        updateForecast(
            data.forecast
        );


        updateExtraInformation(
            data.current,
            data.forecast
        );


        weatherContent.classList.remove(
            "hidden"
        );

    } catch (error) {

        weatherContent.classList.add(
            "hidden"
        );


        showError(
            error.message ||
            "Unable to get weather information."
        );

    } finally {

        hideLoading();

    }

}


/* =========================================
   DATE
========================================= */

function formatDate(date) {

    return date.toLocaleDateString(
        undefined,
        {
            weekday: "long",
            month: "long",
            day: "numeric",
            year: "numeric"
        }
    );

}


/* =========================================
   TIME
========================================= */

function formatTime(timestamp) {

    return new Date(
        timestamp * 1000
    ).toLocaleTimeString(
        undefined,
        {
            hour: "numeric",
            minute: "2-digit"
        }
    );

}


/* =========================================
   LOADING
========================================= */

function showLoading() {

    loading.classList.add(
        "active"
    );

}


function hideLoading() {

    loading.classList.remove(
        "active"
    );

}


/* =========================================
   ERROR
========================================= */

function showError(message) {

    errorMessage.textContent =
        `⚠️ ${message}`;

    errorMessage.classList.add(
        "show"
    );

}


function hideError() {

    errorMessage.classList.remove(
        "show"
    );

}


/* =========================================
   DARK MODE
========================================= */

const savedTheme =
    localStorage.getItem(
        "skycast-theme"
    );


if (savedTheme === "dark") {

    document.body.classList.add(
        "dark"
    );

    themeButton.textContent =
        "☀️";

}


themeButton.addEventListener(
    "click",
    () => {

        document.body.classList.toggle(
            "dark"
        );


        const darkMode =
            document.body.classList.contains(
                "dark"
            );


        localStorage.setItem(
            "skycast-theme",
            darkMode
                ? "dark"
                : "light"
        );


        themeButton.textContent =
            darkMode
                ? "☀️"
                : "🌙";

    }
);