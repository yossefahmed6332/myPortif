import { navLinks, profile } from '../data/profile.js'
import { useActiveSection } from '../hooks/useActiveSection.js'

const sectionIds = navLinks.map((l) => l.href.slice(1))

export default function Nav() {
  const active = useActiveSection(sectionIds)

  return (
    <nav className="nav" aria-label="Primary">
      <div className="page-width nav__inner">
        <a className="nav__brand" href="#top">{profile.name}</a>
        <ul className="nav__links">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <a className="nav__link" href={href} aria-current={active === href.slice(1) ? 'true' : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
