# 🌤️ WeatherNow

A simple React + Vite weather app that shows current weather and a 5-day forecast using the OpenWeatherMap API.

## Features
- Search current weather by city
- 5-day forecast (midday snapshots)
- Toggle between °C and °F
- Weather icons (OpenWeather)
- Error handling & last-searched city saved in localStorage

## Quick start
1. Clone or extract folder
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a file `.env.local` in the project root with:
   ```
   VITE_OPENWEATHER_KEY=your_api_key_here
   ```
   Get a free API key from https://openweathermap.org/api
4. Run dev server:
   ```bash
   npm run dev
   ```
5. Open the URL shown by Vite (usually http://localhost:5173)

## Files to check
- `src/App.jsx` — main app logic
- `src/services/weatherAPI.js` — API calls
- `src/components` — UI components
- `src/App.css` — styling

## Deployment
Deploy on Vercel / Netlify. Set the environment variable `VITE_OPENWEATHER_KEY` in the hosting dashboard.

## Author
Naomi — WeatherNow demo app for project review
