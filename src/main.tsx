import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './assets/kaiadmin/css/bootstrap.min.css';
import './assets/kaiadmin/css/kaiadmin.min.css';
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
