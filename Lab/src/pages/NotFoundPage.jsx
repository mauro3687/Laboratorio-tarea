import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div class="loading-state">
      <div class="placeholder-circle" style="width:80px;height:80px;font-size:32px;display:flex;align-items:center;justify-content:center;opacity:1">
        404
      </div>
      <p>Página no encontrada</p>
      <Link to="/randomuser" class="btn-retry" style="text-decoration:none;padding:8px 20px">
        Volver al inicio
      </Link>
    </div>
  )
}
