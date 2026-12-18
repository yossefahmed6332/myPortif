import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer id="contact" className="page-width footer">
      <h2>Let’s talk</h2>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <a href={profile.github}>GitHub</a>
    </footer>
  )
}
