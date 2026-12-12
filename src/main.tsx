import React from 'react'
import ReactDOM from 'react-dom/client'
import App from "./app/App"
import './styles/index.css'

document.title = 'Portfolio'
if (!document.querySelector('link[rel="icon"]')) {
  const iconLink = document.createElement('link')
  iconLink.rel = 'icon'
  iconLink.type = 'image/svg+xml'
  iconLink.href = '/favicon.svg'
  document.head.appendChild(iconLink)
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
