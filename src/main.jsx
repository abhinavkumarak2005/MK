import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

/**
 * main.jsx — React 18 application entry point
 *
 * StrictMode helps catch potential issues during development.
 * Remove StrictMode wrapper for production if needed to prevent
 * double-invocation of effects.
 */
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
