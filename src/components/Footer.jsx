import { profile } from '../data/profile.js'

export default function Footer() {
  return (
    <footer id="contact" className="page-width footer">
      <div className="surface footer__box">
        <h2>Let’s talk</h2>
        <p>{profile.contactPitch}</p>
        <div className="actions">
          <a className="btn" href={`mailto:${profile.email}`}>{profile.email}</a>
          <a className="btn btn--ghost" href={profile.phoneLink}>{profile.phone}</a>
          <a className="btn btn--ghost" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="btn btn--ghost" href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
        </div>
      </div>
    </footer>
  )
}
