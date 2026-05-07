import { Routes, Route } from 'react-router-dom'
import { RandomUserPage } from './pages/RandomUserPage.jsx'
import { JSONPlaceholderPage } from './pages/JSONPlaceholderPage.jsx'
import { PokemonPage } from './pages/PokemonPage.jsx'
import { DigimonPage } from './pages/DigimonPage.jsx'
import { NotFoundPage } from './pages/NotFoundPage.jsx'
import './app.css'

// App solo tiene rutas — sin lógica, sin fetch, sin estado
export function App() {
  return (
    <Routes>
      <Route path="/" element={<RandomUserPage />} />
      <Route path="/randomuser" element={<RandomUserPage />} />
      <Route path="/jsonplaceholder" element={<JSONPlaceholderPage />} />
      <Route path="/pokemon" element={<PokemonPage />} />
      <Route path="/digimon" element={<DigimonPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}
