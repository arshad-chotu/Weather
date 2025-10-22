import React from 'react'
import { getIconUrl } from '../utils/weatherIconMap'

export default function WeatherCard({ data, units }) {
  const { name, sys, main, weather, wind } = data
  const iconUrl = getIconUrl(weather[0].icon)
  const tempUnit = units === 'metric' ? '°C' : '°F'
  return (
    <div className="weather-card">
      <div className="loc">
        <h2>{name}, {sys?.country}</h2>
        <p className="desc">{weather[0].description}</p>
      </div>

      <div className="main-info">
        <img src={iconUrl} alt={weather[0].description} />
        <div className="temps">
          <h1>{Math.round(main.temp)}{tempUnit}</h1>
          <p>Feels like: {Math.round(main.feels_like)}{tempUnit}</p>
        </div>
      </div>

      <div className="extras">
        <p>Humidity: {main.humidity}%</p>
        <p>Wind: {Math.round(wind.speed)} {units === 'metric' ? 'm/s' : 'mph'}</p>
      </div>
    </div>
  )
}
