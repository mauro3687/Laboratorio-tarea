import { useState, useEffect } from 'preact/hooks'
import './digimon.css'

export function DigimonPage() {
  const [digimones, setDigimones] = useState([])
  const [seleccionado, setSeleccionado] = useState(null)
  const [comentarios, setComentarios] = useState(() => {
    try { return JSON.parse(localStorage.getItem('mis-digi-comentarios') || '{}') }
    catch { return {} }
  })
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    localStorage.setItem('mis-digi-comentarios', JSON.stringify(comentarios))
  }, [comentarios])

  useEffect(() => {
    fetch('https://digimon-api.vercel.app/api/digimon')
      .then(res => {
        if (!res.ok) throw new Error(`Error HTTP: ${res.status}`)
        return res.json()
      })
      .then(data => {
        setDigimones(data.slice(0, 52))
        setCargando(false)
      })
      .catch(err => {
        setError(err.message)
        setCargando(false)
      })
  }, [])

  const manejarComentario = (texto) => {
    if (seleccionado) {
      setComentarios(prev => ({ ...prev, [seleccionado.name]: texto }))
    }
  }

  if (cargando) {
    return (
      <div class="loading-state">
        <div class="spinner-track"><div class="spinner-fill" /></div>
        <p>Cargando DigiBase...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div class="error-banner">
        <span>⚠ {error}</span>
      </div>
    )
  }

  return (
    <div class="digi-page">
      <div class="digi-toolbar">
        <span class="digi-toolbar-label">COMENTARIO</span>
        <input
          class="digi-comment-input"
          value={seleccionado ? (comentarios[seleccionado.name] || '') : ''}
          onInput={e => manejarComentario(e.target.value)}
          disabled={!seleccionado}
          placeholder={seleccionado ? `Comentario para ${seleccionado.name}...` : 'Seleccioná un Digimon primero'}
        />
      </div>

      <div class="digi-main-layout">
        <DigiListado
          datos={digimones}
          seleccionado={seleccionado}
          onElegir={setSeleccionado}
          comentarios={comentarios}
        />
        <DigiDetalle
          digimon={seleccionado}
          comentario={seleccionado ? (comentarios[seleccionado.name] || '') : ''}
        />
      </div>
    </div>
  )
}

// ─── Listado ────────────────────────────────────────────────────────────────
function DigiListado({ datos, seleccionado, onElegir, comentarios }) {
  return (
    <div class="digi-list">
      {datos.map((digi, i) => {
        const esActivo = seleccionado?.name === digi.name
        return (
          <div
            key={i}
            class={`digi-card ${esActivo ? 'digi-card-activo' : ''}`}
            onClick={() => onElegir(digi)}
          >
            <img src={digi.img} alt={digi.name} class="digi-card-img" />
            <h4 class="digi-card-nombre">{digi.name}</h4>
            {comentarios[digi.name] && <span class="digi-nota-dot" />}
            <button class="digi-card-btn">{esActivo ? '✓ Activo' : 'Ver info'}</button>
          </div>
        )
      })}
    </div>
  )
}

// ─── Detalle ─────────────────────────────────────────────────────────────────
function DigiDetalle({ digimon, comentario }) {
  if (!digimon) {
    return (
      <div class="digi-detail-panel digi-detail-vacio">
        <div class="digi-radar" />
        <p class="digi-sin-seleccion">ESCÁNER INACTIVO<br />Seleccioná un Digimon</p>
      </div>
    )
  }

  const getPowerLevel = (level) => {
    if (level.includes('Mega')) return '95%'
    if (level.includes('Ultimate')) return '80%'
    if (level.includes('Champion')) return '60%'
    return '30%'
  }

  return (
    <div class="digi-detail-panel">
      <div class="digi-detail-header">
        <span class="digi-status-badge">ONLINE</span>
        <img src={digimon.img} alt={digimon.name} class="digi-detail-img" />
      </div>

      <h2 class="digi-detail-title">{digimon.name}</h2>

      <div class="digi-info-grid">
        <div class="digi-info-item">
          <span class="digi-info-label">NIVEL</span>
          <span class="digi-info-value">{digimon.level}</span>
        </div>
        <div class="digi-info-item">
          <span class="digi-info-label">TIPO</span>
          <span class="digi-info-value">Digital Lifeform</span>
        </div>
      </div>

      <div class="digi-stats">
        <div class="digi-stat-bar">
          <div class="digi-stat-label">PODER DE ATAQUE</div>
          <div class="digi-bar-bg">
            <div class="digi-bar-fill" style={`width:${getPowerLevel(digimon.level)}`} />
          </div>
        </div>
        <div class="digi-stat-bar">
          <div class="digi-stat-label">SINCRONIZACIÓN</div>
          <div class="digi-bar-bg">
            <div class="digi-bar-fill" style="width:75%;background:#00f2ff" />
          </div>
        </div>
      </div>

      <div class="digi-tag-box">
        <h4 class="digi-tag-title">MEMORIA DE DATOS:</h4>
        <p class="digi-tag-text">
          {comentario || 'Sin registros en la base de datos...'}
        </p>
      </div>

      <div class="digi-footer-code">
        ID-DATA: {digimon.name.replace(/\s/g, '').toUpperCase().substring(0, 9)}
      </div>
    </div>
  )
}
