import React from 'react'
import { getIconUrl } from '../utils/weatherIconMap'

export default function ForecastCard({ forecast, units }) {
  // forecast is the list array from OpenWeather (3-hour steps)
  // take items at 12:00:00 each day
  const daily = forecast.filter(item => item.dt_txt.includes('12:00:00')).slice(0, 5)
  const tempUnit = units === 'metric' ? '°C' : '°F'
  return (
    <div className="forecast">
      <h3>5-Day Forecast</h3>
      <div className="forecast-grid">
        {daily.map((item) => (
          <div key={item.dt} className="forecast-day">
            <p>{new Date(item.dt_txt).toLocaleDateString(undefined, { weekday: 'short' })}</p>
            <img src={getIconUrl(item.weather[0].icon)} alt={item.weather[0].description} />
            <p>{Math.round(item.main.temp)}{tempUnit}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
