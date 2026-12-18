import { profile } from '../data/profile.js'

export default function About() {
  return (
    <section id="about">
      <h2>About</h2>
      {profile.about.map((line) => (
        <p key={line}>{line}</p>
      ))}
    </section>
  )
}
