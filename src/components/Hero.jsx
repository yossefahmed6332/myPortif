import { profile } from '../data/profile.js'
import { project } from '../data/project.js'
import Pipeline from './Pipeline.jsx'
import Stat from './Stat.jsx'

export default function Hero() {
  return (
    <header id="top" className="page-width hero">
      <div>
        <h1>{profile.name}</h1>
        <p className="hero__lead">{profile.lead}</p>
        <p className="hero__sub">{profile.sub}</p>
        <div className="stats">
          {project.stats.map((s) => <Stat key={s.label} {...s} />)}
        </div>
        <div className="actions">
          <a className="btn" href={`mailto:${profile.email}`}>Get in touch</a>
          <a className="btn btn--ghost" href={project.repoUrl} target="_blank" rel="noreferrer">View the code on GitHub</a>
        </div>
      </div>
      <Pipeline />
    </header>
  )
}
