# 🌤️ SkyCast Weather App

A modern weather web application built with **HTML, CSS, JavaScript, Node.js, and Express**. SkyCast provides live weather information and forecasts using the OpenWeather API while keeping the API key securely on the server.

## ✨ Features

- 🌤️ Current weather information
- 🔎 Search weather by city
- 📍 Weather based on your current location
- 📅 Weather forecast
- 🌡️ Temperature displayed in Celsius
- 💨 Wind information
- 💧 Humidity information
- 👁️ Weather visibility
- 🔐 Secure API key storage with environment variables
- 📱 Responsive design
- ⚡ Fast client/server communication
- 🚫 `.env` and `node_modules` excluded from Git

## 🛠️ Technologies

- **HTML5** — page structure
- **CSS3** — styling and responsive layout
- **JavaScript** — frontend functionality
- **Node.js** — backend runtime
- **Express.js** — server and API routes
- **OpenWeather API** — weather data
- **Git / GitHub** — version control and project hosting

## 📁 Project Structure

```text
weatherapp/
├── public/
│   ├── index.html
│   ├── script.js
│   └── style.css
│
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── .env                 # Local only — never commit this file
```

## 🔐 API Key Security

The OpenWeather API key is **not stored in the frontend**.

Instead, it is stored in a local `.env` file:

```env
OPENWEATHER_API_KEY=your_api_key_here
PORT=3000
```

The `.env` file is excluded from Git using `.gitignore`:

```gitignore
node_modules/
.env
```

**Never publish your real API key on GitHub.**

The browser communicates with the SkyCast backend, and the backend communicates with OpenWeather:

```text
Browser
   ↓
SkyCast Express Server
   ↓
OpenWeather API
   ↓
SkyCast Express Server
   ↓
Browser
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/MansourMursal/weatherapp.git
cd weatherapp
```

### 2. Install dependencies

```bash
npm install
```

### 3. Create the `.env` file

Create a file named `.env` in the project root:

```env
OPENWEATHER_API_KEY=your_actual_api_key
PORT=3000
```

Replace `your_actual_api_key` with your OpenWeather API key.

Do **not** add the `.env` file to GitHub.

### 4. Start the server

```bash
npm start
```

You should see:

```text
SkyCast running at http://localhost:3000
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

## 🌐 API Routes

The Express backend provides the following routes:

### Search by city

```text
GET /api/weather?city=London
```

### Search by coordinates

```text
GET /api/weather/location?lat=51.5072&lon=-0.1276
```

The backend uses these routes to communicate with OpenWeather without exposing the API key to the browser.

## 📸 Screenshots

Add screenshots of your finished application here:

```markdown
![SkyCast Weather App](screenshots/weather-app.png)
```

You can create a `screenshots` folder and place your screenshots inside it.

## 🔒 Git Security

Before pushing the project to GitHub, make sure `.gitignore` contains:

```gitignore
node_modules/
.env
```

Check Git status with:

```bash
git status
```

Your `.env` file should not appear as a file ready to be committed.

## 🧪 Local Development

Start the application with:

```bash
npm start
```

After changing backend code, stop the server with:

```text
Ctrl + C
```

Then restart:

```bash
npm start
```

## 🚀 Future Improvements

Possible improvements for future versions:

- 🌙 Dark/light theme
- 🌍 More detailed multi-day forecasts
- 🌡️ Celsius/Fahrenheit switch
- ⭐ Favorite cities
- 🕒 Recent searches
- 🌅 Sunrise and sunset information
- 🌧️ Weather alerts
- 🗺️ Interactive weather map
- 📊 Weather charts
- ⚡ API rate limiting
- 🛡️ Additional security headers
- ☁️ Production deployment

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository.
2. Create a new branch:

```bash
git checkout -b feature/my-feature
```

3. Make your changes.
4. Commit your changes:

```bash
git add .
git commit -m "Add my feature"
```

5. Push your branch:

```bash
git push origin feature/my-feature
```

6. Open a Pull Request.

## 📄 License

This project is available for learning and personal development.

If you want to add a formal open-source license, consider adding an MIT `LICENSE` file to the repository.

## 👨‍💻 Author

**Mansour Mursal**

GitHub: [@MansourMursal](https://github.com/MansourMursal)

---

⭐ If you found this project useful, consider giving the repository a star!

Built with ❤️ and JavaScript.
