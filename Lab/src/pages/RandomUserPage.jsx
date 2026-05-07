import { useReducer, useEffect } from 'preact/hooks'
import { Listado } from '../components/Listado.jsx'
import { Detalle } from '../components/Detalle.jsx'

const LS_KEY = 'randomuser-notas'

const estadoInicial = {
  usuarios: [],
  seleccionado: null,
  nota: '',
  notas: (() => {
    try { return JSON.parse(localStorage.getItem(LS_KEY) || '{}') }
    catch { return {} }
  })(),
  cargando: true,
  error: null,
}

function reducer(estado, accion) {
  switch (accion.tipo) {
    case 'FETCH_INICIO':
      return { ...estado, cargando: true, error: null }
    case 'FETCH_EXITO':
      return { ...estado, cargando: false, usuarios: accion.datos }
    case 'FETCH_ERROR':
      return { ...estado, cargando: false, error: accion.mensaje }
    case 'SELECCIONAR': {
      const nota = estado.notas[accion.usuario.login.uuid] || ''
      return { ...estado, seleccionado: accion.usuario, nota }
    }
    case 'SET_NOTA': {
      const notas = { ...estado.notas, [accion.uuid]: accion.valor }
      localStorage.setItem(LS_KEY, JSON.stringify(notas))
      return { ...estado, nota: accion.valor, notas }
    }
    case 'CONFIRMAR_NOTA':
      return { ...estado, nota: '' }
    default:
      return estado
  }
}

export function RandomUserPage() {
  const [estado, despachar] = useReducer(reducer, estadoInicial)

  const fetchUsuarios = async () => {
    despachar({ tipo: 'FETCH_INICIO' })
    try {
      const res = await fetch('https://randomuser.me/api/?results=15&seed=parcial2025')
      if (!res.ok) throw new Error(`Error HTTP: ${res.status}`)
      const { results } = await res.json()
      despachar({ tipo: 'FETCH_EXITO', datos: results })
    } catch (err) {
      despachar({ tipo: 'FETCH_ERROR', mensaje: err.message })
    }
  }

  useEffect(() => { fetchUsuarios() }, [])

  if (estado.cargando) {
    return (
      <div class="loading-state">
        <div class="spinner-track"><div class="spinner-fill" /></div>
        <p>Cargando usuarios...</p>
      </div>
    )
  }

  const manejarNota = (valor) => {
    if (estado.seleccionado) {
      despachar({ tipo: 'SET_NOTA', uuid: estado.seleccionado.login.uuid, valor })
    }
  }

  return (
    <>
      {estado.error && (
        <div class="error-banner">
          <span>⚠ {estado.error}</span>
          <button onClick={fetchUsuarios} class="btn-retry">Reintentar</button>
        </div>
      )}

      {/* Input controlado en el componente principal */}
      <div class="listado-footer-input" style="border:none; border-bottom: 1px solid var(--border); margin-bottom: 0; padding: 10px 0 14px;">
        <label class="nota-seccion-label" style="margin-bottom:6px">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
          </svg>
          {estado.seleccionado
            ? `Nota para ${estado.seleccionado.name.first} ${estado.seleccionado.name.last}`
            : 'Seleccioná un usuario para agregar una nota'}
        </label>
        <input
          type="text"
          class="nota-input-detalle"
          placeholder={estado.seleccionado ? 'Escribí y presioná Enter para guardar...' : 'Primero seleccioná un usuario...'}
          value={estado.nota}
          disabled={!estado.seleccionado}
          onInput={(e) => manejarNota(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && estado.nota.trim()) despachar({ tipo: 'CONFIRMAR_NOTA' })
          }}
        />
        {estado.seleccionado && estado.notas[estado.seleccionado.login.uuid] && (
          <p class="nota-texto" style="margin-top:6px">
            "{estado.notas[estado.seleccionado.login.uuid]}"
          </p>
        )}
      </div>

      <div class="layout" style="margin-top: 16px">
        <section class="panel-listado">
          <Listado
            usuarios={estado.usuarios}
            seleccionado={estado.seleccionado}
            onSeleccionar={(usuario) => despachar({ tipo: 'SELECCIONAR', usuario })}
          />
        </section>
        <section class="panel-detalle">
          {/* Se pasa el item seleccionado y la nota guardada como props a Detalle */}
          <Detalle
            usuario={estado.seleccionado}
            nota={estado.seleccionado ? (estado.notas[estado.seleccionado.login.uuid] || '') : ''}
          />
        </section>
      </div>
    </>
  )
}
