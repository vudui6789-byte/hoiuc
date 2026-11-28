import { useEffect, useState } from 'react'
import { showClock } from '../audio/ShowClock'

export function useShowTime(intervalMs = 100) {
  const [time, setTime] = useState(showClock.time)
  useEffect(() => {
    const timer = window.setInterval(() => setTime(showClock.time), intervalMs)
    return () => window.clearInterval(timer)
  }, [intervalMs])
  return time
}
