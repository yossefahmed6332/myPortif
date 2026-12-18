import { skillGroups } from '../data/profile.js'

export default function Skills() {
  return (
    <section id="skills">
      <h2>My .NET toolbox</h2>
      <div className="skill-groups">
        {skillGroups.map(({ title, items }) => (
          <div key={title} className="skill-group">
            <h3>{title}</h3>
            <ul className="chips">
              {items.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
