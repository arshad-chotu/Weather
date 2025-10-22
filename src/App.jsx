import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import ForecastCard from "./components/ForecastCard";
import Loader from "./components/Loader";
import ErrorMessage from "./components/ErrorMessage";
import { fetchCurrentWeather, fetchForecast } from "./services/weatherAPI";

export default function App() {
  const [units, setUnits] = useState("metric");
  const [weatherData, setWeatherData] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load last city from localStorage on start
  useEffect(() => {
    const last = localStorage.getItem("weathernow_lastcity");
    if (last) handleSearch(last);
  }, []);

  const handleSearch = async (city) => {
    if (!city) {
      setError("Please enter a city name.");
      return;
    }
    setError(null);
    setLoading(true);
    setWeatherData(null);
    setForecast(null);
    try {
      const [current, forecastData] = await Promise.all([
        fetchCurrentWeather(city, units),
        fetchForecast(city, units),
      ]);
      setWeatherData(current);
      setForecast(forecastData);
      localStorage.setItem("weathernow_lastcity", current.name);
    } catch (err) {
      setError(err.message || "Failed to fetch data.");
    } finally {
      setLoading(false);
    }
  };

  const handleUnitsChange = (newUnits) => {
    if (newUnits === units) return;
    setUnits(newUnits);
    if (weatherData) {
      // refetch for same city in new units
      handleSearch(weatherData.name);
    }
  };

  return (
    <div className="app">
      <header>
        <h1>WeatherNow</h1>
      </header>

      <main>
        <SearchBar
          onSearch={handleSearch}
          units={units}
          onUnitsChange={handleUnitsChange}
        />

        {loading && <Loader />}

        {error && <ErrorMessage message={error} />}

        {weatherData && !loading && (
          <WeatherCard data={weatherData} units={units} />
        )}

        {forecast && !loading && (
          <ForecastCard forecast={forecast} units={units} />
        )}
      </main>

      <footer className="footer">
        <small>WeatherNow</small>
      </footer>
    </div>
  );
}
