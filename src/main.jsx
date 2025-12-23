import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import App from './components/layout/sidebar.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)