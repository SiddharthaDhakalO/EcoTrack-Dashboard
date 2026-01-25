import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { EcoProvider } from './context/EcoContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <EcoProvider>
    <App />
    </EcoProvider>
  </StrictMode>,
)
