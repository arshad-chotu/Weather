const API_KEY = import.meta.env.VITE_OPENWEATHER_KEY
const BASE = 'https://api.openweathermap.org/data/2.5'

export async function fetchCurrentWeather(city, units = 'metric') {
  const url = `${BASE}/weather?q=${encodeURIComponent(city)}&units=${units}&appid=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    const message = body.message ? body.message : `Error: ${res.status}`
    throw new Error(message.charAt(0).toUpperCase() + message.slice(1))
  }
  return await res.json()
}

export async function fetchForecast(city, units = 'metric') {
  const url = `${BASE}/forecast?q=${encodeURIComponent(city)}&units=${units}&appid=${API_KEY}`
  const res = await fetch(url)
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    const message = body.message ? body.message : `Error: ${res.status}`
    throw new Error(message.charAt(0).toUpperCase() + message.slice(1))
  }
  const data = await res.json()
  return data.list
}
