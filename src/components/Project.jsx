import { designPoints, project } from '../data/project.js'
import ModuleTabs from './ModuleTabs.jsx'

export default function Project() {
  return (
    <section id="work">
      <h2>{project.title}</h2>
      <p>{project.summary}</p>
      <ul className="grid">
        {designPoints.map(({ title, text }) => (
          <li key={title} className="surface surface--tile">
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <ModuleTabs />
      <a className="btn" href={project.repoUrl} target="_blank" rel="noreferrer">View the code on GitHub</a>
    </section>
  )
}
