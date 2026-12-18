import { useEffect, useState } from 'react'

const atPageBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4

/**
 * Returns the id of the section the person is currently in.
 * - Normally the section crossing the middle of the viewport.
 * - At the very bottom of the page, the last section (it is too short to reach the middle).
 * - Right after clicking an in-page link, that link's section.
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    const onScroll = () => atPageBottom() && setActive(ids[ids.length - 1])
    const onHash = () => ids.includes(location.hash.slice(1)) && setActive(location.hash.slice(1))

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onHash)
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHash)
    }
  }, [ids])

  return active
}
