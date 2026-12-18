import { navLinks } from '../data/profile.js'

export default function Nav() {
  return (
    <nav className="page-width nav" aria-label="Primary">
      {navLinks.map(({ href, label }) => (
        <a key={href} href={href}>{label}</a>
      ))}
    </nav>
  )
}
