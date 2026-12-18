import { useCountUp } from '../hooks/useCountUp.js'

export default function Stat({ value, label }) {
  const shown = useCountUp(value)
  return (
    <div className="stat">
      <span className="stat__value" aria-label={String(value)}>{shown}</span>
      <span className="stat__label">{label}</span>
    </div>
  )
}
