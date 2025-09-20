import { FilmContextProvider } from './context/FilmContext'
import Footer from './components/Footer.tsx'
import './i18n/index'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FilmContextProvider>
      <App />
      <Footer/>
    </FilmContextProvider>
  </StrictMode>,
)
