export function Detalle({ usuario, nota }) {
  if (!usuario) {
    return (
      <div class="detalle detalle-vacio">
        <div class="detalle-placeholder">
          <div class="placeholder-circle">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <circle cx="12" cy="8" r="4"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
            </svg>
          </div>
          <p>Seleccioná un usuario<br/>para ver sus detalles</p>
        </div>
      </div>
    )
  }

  const { name, email, phone, location, picture, dob, registered, nat } = usuario
  const edad = dob.age
  const fechaNac = new Date(dob.date).toLocaleDateString('es-AR', {
    day: '2-digit', month: 'long', year: 'numeric'
  })
  const fechaReg = new Date(registered.date).toLocaleDateString('es-AR', {
    day: '2-digit', month: 'short', year: 'numeric'
  })

  return (
    <div class="detalle">
      <div class="detalle-hero">
        <div class="hero-bg" />
        <div class="hero-content">
          <div class="detalle-avatar-wrap">
            <img src={picture.large} alt={name.first} class="detalle-avatar" />
            <span class="nat-badge">{nat}</span>
          </div>
          <div class="hero-info">
            <p class="hero-title-label">PERFIL DE USUARIO</p>
            <h2 class="detalle-nombre">{name.title}. {name.first} {name.last}</h2>
            <p class="hero-edad">{edad} años · {location.country}</p>
          </div>
        </div>
      </div>

      <div class="detalle-body">
        <div class="campos-grid">
          <Campo icono="mail" label="Email" valor={email} />
          <Campo icono="phone" label="Teléfono" valor={phone} />
          <Campo
            icono="map"
            label="Dirección"
            valor={`${location.street.number} ${location.street.name}, ${location.city}`}
          />
          <Campo icono="calendar" label="Fecha de nacimiento" valor={fechaNac} />
          <Campo icono="clock" label="Registrado el" valor={fechaReg} />
        </div>

        {nota && (
          <div class="nota-seccion">
            <span class="nota-seccion-label">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
              </svg>
              COMENTARIO
            </span>
            <p class="nota-texto">"{nota}"</p>
          </div>
        )}
      </div>
    </div>
  )
}

function Campo({ icono, label, valor }) {
  const icons = {
    mail: <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.62 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>,
    map: <><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></>,
    calendar: <><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></>,
    clock: <><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></>,
  }

  return (
    <div class="campo">
      <span class="campo-icono">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
          {icons[icono]}
        </svg>
      </span>
      <div class="campo-texto">
        <span class="campo-label">{label}</span>
        <span class="campo-valor">{valor}</span>
      </div>
    </div>
  )
}
