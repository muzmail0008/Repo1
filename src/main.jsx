import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './global.scss'
import { Store } from './pages/Store'
import { BrowserRouter } from 'react-router-dom'
import App from './App'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
      <Store>

      <App />

    </Store>

  </BrowserRouter>
)
