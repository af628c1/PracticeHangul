import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { pageMeta } from '../data/seo'
import { track } from '../lib/track'

export default function Layout() {
  const location = useLocation()
  const { pathname } = location
  // False on the page the visitor arrived on, which must show without a fade (see index.css)
  const [arrivedAt] = useState(location)
  const navigated = location !== arrivedAt

  useEffect(() => {
    const meta = pageMeta(pathname)
    document.title = meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description)
    track('page_view', {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
    })
  }, [pathname])

  return (
    <main
      data-navigated={navigated || undefined}
      className="min-h-screen flex flex-col bg-paper-warm"
    >
      <Outlet />
    </main>
  )
}
