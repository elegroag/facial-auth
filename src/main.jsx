import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Camp from './pages/Camp.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Camp />
  </StrictMode>,
)
