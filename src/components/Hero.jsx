import { profile } from '../data/profile.js'
import Pipeline from './Pipeline.jsx'

export default function Hero() {
  return (
    <header className="page-width hero">
      <div>
        <h1>{profile.name}</h1>
        <p>{profile.intro}</p>
        <a className="btn" href={`mailto:${profile.email}`}>Get in touch</a>
      </div>
      <Pipeline />
    </header>
  )
}
