import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App'
import AuthProvider from './components/AuthProvider'

// Old links used hash routes (/#/learn); move them to real paths
const fromHash = window.location.hash.startsWith('#/')
if (fromHash) {
  window.history.replaceState(null, '', window.location.hash.slice(1))
}
window.addEventListener('hashchange', () => {
  if (window.location.hash.startsWith('#/')) window.location.replace(window.location.hash.slice(1))
})

// GitHub Pages adds a trailing slash (/learn/); use the app's own paths (/learn)
const { pathname, search, hash } = window.location
if (pathname.length > 1 && pathname.endsWith('/')) {
  window.history.replaceState(null, '', pathname.replace(/\/+$/, '') + search + hash)
}

const container = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
)

// Most pages arrive pre-rendered (scripts/prerender.js): bring that HTML to life
// rather than drawing it again. An old hash link shows a different page, so redraw.
if (container.hasChildNodes() && !fromHash) {
  hydrateRoot(container, app)
} else {
  createRoot(container).render(app)
}
