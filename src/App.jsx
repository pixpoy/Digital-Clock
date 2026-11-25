import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [time, setTime] = useState(() => new Date())
  const [is24Hour, setIs24Hour] = useState(() => {
    return localStorage.getItem('clock-format') !== '12'
  })

  useEffect(() => {
    const updateTime = () => setTime(new Date())
    const intervalId = window.setInterval(updateTime, 1000)
    updateTime()

    return () => window.clearInterval(intervalId)
  }, [])

  useEffect(() => {
    localStorage.setItem('clock-format', is24Hour ? '24' : '12')
  }, [is24Hour])

  const pad = (value) => String(value).padStart(2, '0')
  const rawHours = time.getHours()
  const displayHours = is24Hour ? rawHours : rawHours % 12 || 12
  const meridiem = rawHours >= 12 ? 'PM' : 'AM'
  const timeParts = [pad(displayHours), pad(time.getMinutes()), pad(time.getSeconds())]
  const dateText = new Intl.DateTimeFormat(undefined, {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(time)
  const timeZoneText = Intl.DateTimeFormat().resolvedOptions().timeZone.replaceAll('_', ' ')
  const kyrgyzstanTimeText = new Intl.DateTimeFormat('ru-KG', {
    timeZone: 'Asia/Bishkek',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).format(time)
  const kyrgyzstanDateText = new Intl.DateTimeFormat('ru-KG', {
    timeZone: 'Asia/Bishkek',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(time)

  const toggleFormat = () => setIs24Hour((current) => !current)

  return (
    <main className="clock-page">
      <section className="clock-card" aria-label="Digital clock">
        <div className="clock-card__topbar">
          <div>
            <p className="eyebrow">Live local time</p>
            <h1>Digital Clock</h1>
          </div>
          <button
            className="format-button"
            type="button"
            onClick={toggleFormat}
            aria-pressed={!is24Hour}
            aria-label={`Switch to ${is24Hour ? '12' : '24'} hour format`}
          >
            {is24Hour ? '24H' : '12H'}
          </button>
        </div>

        <time className="clock" dateTime={time.toISOString()}>
          <span>{timeParts[0]}</span>
          <b aria-hidden="true">:</b>
          <span>{timeParts[1]}</span>
          <b aria-hidden="true">:</b>
          <span>{timeParts[2]}</span>
          {!is24Hour && <small>{meridiem}</small>}
        </time>

        <div className="clock-card__footer">
          <p>{dateText}</p>
          <div className="timezone-block">
            <p className="timezone">{timeZoneText}</p>
            <p className="kyrgyzstan-time">
              <span>Кыргызстан</span>
              <time dateTime={kyrgyzstanTimeText}>{kyrgyzstanTimeText}</time>
              <small>{kyrgyzstanDateText}</small>
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
