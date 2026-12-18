import { skills } from '../data/profile.js'

export default function Skills() {
  return (
    <section id="skills">
      <h2>My .NET toolbox</h2>
      <ul className="chips">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}
