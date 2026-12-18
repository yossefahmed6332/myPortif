import { highlights } from '../data/profile.js'

export default function About() {
  return (
    <section id="about">
      <h2>About</h2>
      <ul className="grid grid--wide">
        {highlights.map(({ value, title, text }) => (
          <li key={title} className="surface surface--tile highlight">
            <span className="highlight__value">{value}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
