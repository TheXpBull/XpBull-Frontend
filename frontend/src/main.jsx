import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from 'react-router'
import App from './App.jsx'
import './CSS/button.css'
import './CSS/app.css'
import './CSS/Home.css'
import './CSS/navbar.css'
// import './index.html'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter><App />
    </BrowserRouter>
  </StrictMode>,
)
