import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

console.log(
  '%c[SYSTEM WIZARD]%c Architect Initialization Protocol Engaged. Void Weaver Deployment Sequence Initiated.',
  'color: #e056fd; font-weight: bold; font-size: 14px;',
  'color: #39ff14; font-size: 12px;'
);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
