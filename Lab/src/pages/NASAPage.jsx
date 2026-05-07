import { useState, useEffect } from 'preact/hooks'

export function NASAPage() {
  const [fotos, setFotos] = useState([])
  const [seleccionado, setSeleccionado] = useState(null)
  const [nota, setNota] = useState('')
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const fetchFotos = async () => {
    try {
      setCargando(true)
      setError(null)
      const url = 'https://api.nasa.gov/mars-photos/api/v1/rovers/curiosity/photos?sol=1000&api_key=DEMO_KEY&page=1'
      const res = await fetch(url)
      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`)
      const { photos } = await res.json()
      setFotos(photos)
    } catch (err) {
      setError(err.message)
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => { fetchFotos() }, [])

  if (cargando) {
    return (
      <div class="loading-state">
        <div class="spinner-track"><div class="spinner-fill" /></div>
        <p>Cargando fotos de Marte...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div class="error-banner" style="margin: 0">
        <span>⚠ {error}</span>
        <button onClick={fetchFotos} class="btn-retry">Reintentar</button>
      </div>
    )
  }

  return (
    <div class="layout">
      <section class="panel-listado">
        <div class="listado">
          <div class="listado-header">
            <span class="listado-titulo">Curiosity · Sol 1000</span>
            <span class="listado-count">{fotos.length}</span>
          </div>
          <ul class="listado-items">
            {fotos.map(foto => {
              const esActivo = seleccionado?.id === foto.id
              return (
                <li key={foto.id} class={`item-usuario ${esActivo ? 'item-activo' : ''}`}>
                  <div class="item-avatar-wrap">
                    <img
                      src={foto.img_src}
                      alt={foto.camera.name}
                      class="item-avatar"
                    />
                    {esActivo && <div class="avatar-ring" />}
                  </div>
                  <div class="item-info">
                    <span class="item-nombre">{foto.camera.name}</span>
                    <span class="item-meta">{foto.earth_date} · Sol {foto.sol}</span>
                  </div>
                  <button
                    class={`btn-seleccionar ${esActivo ? 'btn-activo' : ''}`}
                    onClick={() => setSeleccionado(foto)}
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
      </section>

      <section class="panel-detalle">
        {!seleccionado ? (
          <div class="detalle detalle-vacio">
            <div class="detalle-placeholder">
              <div class="placeholder-circle">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <polyline points="21 15 16 10 5 21"/>
                </svg>
              </div>
              <p>Seleccioná una foto<br/>para verla en detalle</p>
            </div>
          </div>
        ) : (
          <div class="detalle">
            <div class="foto-full">
              <img src={seleccionado.img_src} alt={seleccionado.camera.full_name} class="foto-full-img" />
            </div>
            <div class="detalle-hero" style="border-top: none">
              <div class="hero-bg" />
              <div class="hero-content">
                <div class="hero-info">
                  <p class="hero-title-label">NASA · MARS ROVER</p>
                  <h2 class="detalle-nombre">{seleccionado.camera.full_name}</h2>
                  <p class="hero-edad">{seleccionado.earth_date} · {seleccionado.rover.name}</p>
                </div>
              </div>
            </div>
            <div class="detalle-body">
              <div class="campos-grid">
                <CampoSimple label="Cámara" valor={seleccionado.camera.full_name} />
                <CampoSimple label="Rover" valor={seleccionado.rover.name} />
                <CampoSimple label="Estado del rover" valor={seleccionado.rover.status} />
                <CampoSimple label="Fecha en Tierra" valor={seleccionado.earth_date} />
                <CampoSimple label="Sol marciano" valor={String(seleccionado.sol)} />
              </div>
              <div class="nota-seccion">
                <label for="notaFoto" class="nota-seccion-label">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                  </svg>
                  COMENTARIO
                </label>
                <input
                  id="notaFoto"
                  type="text"
                  class="nota-input-detalle"
                  placeholder="Escribí una etiqueta o comentario..."
                  value={nota}
                  onInput={e => setNota(e.target.value)}
                />
                {nota && <p class="nota-texto">"{nota}"</p>}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

function CampoSimple({ label, valor }) {
  return (
    <div class="campo">
      <div class="campo-texto">
        <span class="campo-label">{label}</span>
        <span class="campo-valor">{valor}</span>
      </div>
    </div>
  )
}
