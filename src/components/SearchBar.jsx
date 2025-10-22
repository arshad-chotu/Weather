import React, { useState } from 'react'

export default function SearchBar({ onSearch, units, onUnitsChange }) {
  const [input, setInput] = useState('')

  const submit = (e) => {
    e.preventDefault()
    onSearch(input.trim())
    setInput('')
  }

  return (
    <form className="searchbar" onSubmit={submit}>
      <input
        type="text"
        value={input}
        placeholder="Enter city (e.g., Mumbai)"
        onChange={(e) => setInput(e.target.value)}
        aria-label="City name"
      />
      <button type="submit">Search</button>

      <div className="units-toggle" role="radiogroup" aria-label="Units">
        <label>
          <input
            type="radio"
            name="units"
            checked={units === 'metric'}
            onChange={() => onUnitsChange('metric')}
          />
          °C
        </label>
        <label>
          <input
            type="radio"
            name="units"
            checked={units === 'imperial'}
            onChange={() => onUnitsChange('imperial')}
          />
          °F
        </label>
      </div>
    </form>
  )
}
