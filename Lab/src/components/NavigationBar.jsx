import { Link, useLocation } from 'react-router-dom'

const rutas = [
  { path: '/randomuser', label: 'Random User' },
  { path: '/jsonplaceholder', label: 'JSONPlaceholder' },
  { path: '/pokemon', label: 'PokéAPI' },
  { path: '/digimon', label: 'DigiAPI' },
]

export function NavigationBar() {
  const { pathname } = useLocation()

  const esActivo = (path) =>
    pathname === path || (pathname === '/' && path === '/randomuser')

  return (
    <nav class="navbar">
      {rutas.map(r => (
        <Link
          key={r.path}
          to={r.path}
          class={`nav-btn ${esActivo(r.path) ? 'nav-activo' : ''}`}
        >
          {r.label}
        </Link>
      ))}
    </nav>
  )
}
