export function Listado({ usuarios, seleccionado, onSeleccionar }) {
  return (
    <div class="listado">
      <div class="listado-header">
        <span class="listado-titulo">Usuarios</span>
        <span class="listado-count">{usuarios.length}</span>
      </div>

      <ul class="listado-items">
        {usuarios.map((usuario) => {
          const esActivo = seleccionado?.login.uuid === usuario.login.uuid

          return (
            <li
              key={usuario.login.uuid}
              class={`item-usuario ${esActivo ? 'item-activo' : ''}`}
            >
              <div class="item-avatar-wrap">
                <img
                  src={usuario.picture.thumbnail}
                  alt={`${usuario.name.first} ${usuario.name.last}`}
                  class="item-avatar"
                />
                {esActivo && <div class="avatar-ring" />}
              </div>

              <div class="item-info">
                <span class="item-nombre">
                  {usuario.name.first} {usuario.name.last}
                </span>
                <span class="item-meta">
                  {usuario.location.city} · {usuario.nat}
                </span>
              </div>

              <button
                class={`btn-seleccionar ${esActivo ? 'btn-activo' : ''}`}
                onClick={() => onSeleccionar(usuario)}
              >
                {esActivo ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                ) : (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                    <polyline points="9 18 15 12 9 6"/>
                  </svg>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
