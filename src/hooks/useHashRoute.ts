import { useEffect, useState } from 'react'

export type Route = 'gallery' | number

function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '').trim()
  if (!clean || clean === 'gallery') return 'gallery'
  const id = Number(clean)
  if (Number.isInteger(id) && id >= 1 && id <= 10) return id
  return 'gallery'
}

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash))

  useEffect(() => {
    if (!window.location.hash || window.location.hash === '#') {
      window.location.hash = '#/gallery'
    }
    const onHash = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const go = (next: Route) => {
    window.location.hash = next === 'gallery' ? '#/gallery' : `#/${next}`
  }

  return { route, go }
}
