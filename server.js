"use strict";

require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENWEATHER_API_KEY;

const WEATHER_API =
    "https://api.openweathermap.org/data/2.5/weather";

const FORECAST_API =
    "https://api.openweathermap.org/data/2.5/forecast";


if (!API_KEY) {
    console.error("❌ OPENWEATHER_API_KEY is missing from .env");
    process.exit(1);
}


console.log("✅ API key loaded:", API_KEY.slice(0, 4) + "********");


app.use(express.json());

app.use(
    express.static(
        path.join(__dirname, "public")
    )
);


app.get("/api/weather", async (req, res) => {

    try {

        const city =
            String(req.query.city || "").trim();


        if (!city) {
            return res.status(400).json({
                error: "City name is required."
            });
        }


        const currentURL =
            `${WEATHER_API}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;


        const forecastURL =
            `${FORECAST_API}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;


        console.log("🌤️ Requesting weather for:", city);


        const currentResponse =
            await fetch(currentURL);


        const currentData =
            await currentResponse.json();


        console.log(
            "Current weather:",
            currentResponse.status,
            currentData
        );


        if (!currentResponse.ok) {

            return res.status(currentResponse.status).json({
                error:
                    currentData.message ||
                    "Current weather request failed."
            });

        }


        const forecastResponse =
            await fetch(forecastURL);


        const forecastData =
            await forecastResponse.json();


        console.log(
            "Forecast:",
            forecastResponse.status,
            forecastData
        );


        if (!forecastResponse.ok) {

            return res.status(forecastResponse.status).json({
                error:
                    forecastData.message ||
                    "Forecast request failed."
            });

        }


        res.json({
            current: currentData,
            forecast: forecastData
        });


    } catch (error) {

        console.error(
            "❌ Server error:",
            error
        );


        res.status(500).json({
            error: error.message
        });

    }

});


app.get("/api/weather/location", async (req, res) => {

    try {

        const lat =
            Number(req.query.lat);

        const lon =
            Number(req.query.lon);


        if (
            !Number.isFinite(lat) ||
            !Number.isFinite(lon)
        ) {

            return res.status(400).json({
                error: "Invalid coordinates."
            });

        }


        const currentURL =
            `${WEATHER_API}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;


        const forecastURL =
            `${FORECAST_API}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`;


        const currentResponse =
            await fetch(currentURL);


        const currentData =
            await currentResponse.json();


        if (!currentResponse.ok) {

            return res.status(currentResponse.status).json({
                error:
                    currentData.message ||
                    "Location weather request failed."
            });

        }


        const forecastResponse =
            await fetch(forecastURL);


        const forecastData =
            await forecastResponse.json();


        if (!forecastResponse.ok) {

            return res.status(forecastResponse.status).json({
                error:
                    forecastData.message ||
                    "Location forecast request failed."
            });

        }


        res.json({
            current: currentData,
            forecast: forecastData
        });


    } catch (error) {

        console.error(
            "❌ Location error:",
            error
        );


        res.status(500).json({
            error: error.message
        });

    }

});


app.listen(PORT, () => {

    console.log("");
    console.log("================================");
    console.log("🌤️ SkyCast Weather Server");
    console.log("================================");
    console.log(`🚀 http://localhost:${PORT}`);
    console.log("🔐 API key loaded securely");
    console.log("================================");
    console.log("");

});