import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer id="contact" className="page-width footer">
      <div className="surface footer__box">
        <h2>Let’s talk</h2>
        <p>{profile.contactPitch}</p>
        <div className="actions">
          <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="btn btn--ghost" href={profile.github}>GitHub</a>
        </div>
      </div>
    </footer>
  )
}
