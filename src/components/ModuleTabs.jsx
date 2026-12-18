import { useState } from 'react'
import { modules } from '../data/project.js'

export default function ModuleTabs() {
  const [active, setActive] = useState(modules[0])

  return (
    <>
      <h3>What each part does</h3>
      <div className="tabs">
        {modules.map((m) => (
          <button key={m.title} type="button" aria-pressed={m === active} onClick={() => setActive(m)}>
            {m.title}
          </button>
        ))}
      </div>
      {/* key remounts the card so the entrance animation replays on each tab change */}
      <div className="card surface" key={active.title}>
        <h3>{active.title}</h3>
        <p>{active.text}</p>
      </div>
    </>
  )
}
