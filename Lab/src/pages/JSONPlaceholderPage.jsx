import { useReducer, useEffect } from 'preact/hooks'

const estadoInicial = {
  usuarios: [],
  seleccionado: null,
  nota: '',
  notas: (() => {
    try { return JSON.parse(localStorage.getItem('jsonph-notas') || '{}') }
    catch { return {} }
  })(),
}

function reducer(estado, accion) {
  switch (accion.tipo) {
    case 'SET_USUARIOS':
      return { ...estado, usuarios: accion.datos }
    case 'SELECCIONAR': {
      const nota = estado.notas[accion.usuario.id] || ''
      return { ...estado, seleccionado: accion.usuario, nota }
    }
    case 'SET_NOTA': {
      const notas = { ...estado.notas, [accion.id]: accion.valor }
      localStorage.setItem('jsonph-notas', JSON.stringify(notas))
      return { ...estado, nota: accion.valor, notas }
    }
    case 'CONFIRMAR_NOTA':
      return { ...estado, nota: '' }
    default:
      return estado
  }
}

export function JSONPlaceholderPage() {
  const [estado, despachar] = useReducer(reducer, estadoInicial)

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(r => r.json())
      .then(datos => despachar({ tipo: 'SET_USUARIOS', datos }))
      .catch(err => console.error('Error:', err))
  }, [])

  const manejarSeleccion = (usuario) => {
    despachar({ tipo: 'SELECCIONAR', usuario })
  }

  const manejarNota = (valor) => {
    if (estado.seleccionado) {
      despachar({ tipo: 'SET_NOTA', id: estado.seleccionado.id, valor })
    }
  }

  return (
    <div style={{
      flex: 1, minHeight: 0, overflowY: 'auto',
      backgroundColor: '#0f1117', padding: '24px',
      boxSizing: 'border-box', fontFamily: 'Segoe UI, sans-serif'
    }}>
      <div style={{
        backgroundColor: '#1c1f2b', borderRadius: '12px', padding: '28px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.5)', maxWidth: '960px',
        margin: '0 auto', border: '1px solid #2a2f3e'
      }}>
        <h1 style={{ textAlign: 'center', color: '#e2e8f0', fontSize: '24px', fontWeight: 700, marginBottom: '24px', marginTop: 0 }}>
          Directorio de Usuarios
        </h1>

        {/* Input controlado en el componente principal */}
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontWeight: 600, color: '#94a3b8', marginBottom: '8px', fontSize: '13px' }}>
            {estado.seleccionado
              ? `Nota para ${estado.seleccionado.name} — presioná Enter para guardar:`
              : 'Seleccioná un usuario para agregarle una nota:'}
          </label>
          <input
            type="text"
            value={estado.nota}
            onInput={(e) => manejarNota(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && estado.nota.trim()) despachar({ tipo: 'CONFIRMAR_NOTA' })
            }}
            disabled={!estado.seleccionado}
            placeholder={estado.seleccionado ? 'Escribí y presioná Enter para guardar...' : 'Primero seleccioná un usuario...'}
            style={{
              width: '100%', padding: '10px 14px', borderRadius: '8px',
              border: '1px solid #3a4055', backgroundColor: '#252836',
              color: '#e2e8f0', boxSizing: 'border-box',
              fontFamily: 'Segoe UI, sans-serif', fontSize: '14px', outline: 'none',
              opacity: estado.seleccionado ? 1 : 0.5
            }}
          />
          {estado.seleccionado && estado.notas[estado.seleccionado.id] && (
            <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#7dd3fc', fontStyle: 'italic' }}>
              "{estado.notas[estado.seleccionado.id]}"
            </p>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', alignItems: 'start' }}>
          {/* Listado recibe items y función de selección como props */}
          <ListadoJP
            items={estado.usuarios}
            onSeleccionar={manejarSeleccion}
            seleccionado={estado.seleccionado}
          />
          {/* Detalle recibe el item seleccionado y la nota como props */}
          <DetalleJP
            seleccionado={estado.seleccionado}
            nota={estado.seleccionado ? (estado.notas[estado.seleccionado.id] || '') : ''}
          />
        </div>
      </div>
    </div>
  )
}

function ListadoJP({ items, onSeleccionar, seleccionado }) {
  return (
    <div>
      <h2 style={{ color: '#7dd3fc', fontSize: '17px', fontWeight: 700, borderBottom: '2px solid #2563eb', paddingBottom: '8px', marginTop: 0, marginBottom: '12px' }}>
        Usuarios
      </h2>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxHeight: '400px', overflowY: 'auto' }}>
        {items.map(user => {
          const esActivo = seleccionado?.id === user.id
          return (
            <li
              key={user.id}
              style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                padding: '10px 12px', marginBottom: '6px',
                backgroundColor: esActivo ? '#1e3a5f' : '#252836',
                border: esActivo ? '1px solid #2563eb' : '1px solid #2a2f3e',
                borderRadius: '8px', transition: 'background 0.15s'
              }}
            >
              <span style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '14px' }}>{user.name}</span>
              <button
                onClick={() => onSeleccionar(user)}
                style={{
                  backgroundColor: esActivo ? '#1d4ed8' : '#2563eb',
                  color: 'white', border: 'none', padding: '6px 14px',
                  borderRadius: '6px', cursor: 'pointer',
                  fontFamily: 'Segoe UI, sans-serif', fontSize: '13px', fontWeight: 500
                }}
              >
                {esActivo ? '✓ Seleccionado' : 'Ver Perfil'}
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

function DetalleJP({ seleccionado, nota }) {
  if (!seleccionado) {
    return (
      <div style={{
        border: '1px dashed #3a4055', padding: '40px 20px',
        borderRadius: '12px', textAlign: 'center',
        color: '#64748b', fontSize: '14px'
      }}>
        <p style={{ margin: 0 }}>Seleccioná un usuario para ver su detalle.</p>
      </div>
    )
  }

  return (
    <div style={{ border: '2px solid #2563eb', borderRadius: '12px', padding: '20px', backgroundColor: '#252836' }}>
      <h3 style={{ marginTop: 0, color: '#e2e8f0', fontSize: '18px', marginBottom: '16px' }}>
        {seleccionado.name}
      </h3>
      <p style={{ marginBottom: '8px', fontSize: '14px', color: '#cbd5e1' }}>
        📧 <strong>Email:</strong> {seleccionado.email}
      </p>
      <p style={{ marginBottom: '8px', fontSize: '14px', color: '#cbd5e1' }}>
        📍 <strong>Ciudad:</strong> {seleccionado.address.city}
      </p>
      <p style={{ marginBottom: '8px', fontSize: '14px', color: '#cbd5e1' }}>
        🏢 <strong>Empresa:</strong> {seleccionado.company.name}
      </p>
      <p style={{ marginBottom: '16px', fontSize: '14px', color: '#cbd5e1' }}>
        📞 <strong>Teléfono:</strong> {seleccionado.phone}
      </p>

      {/* Muestra el texto del input recibido como prop */}
      <div style={{
        backgroundColor: '#1e2d45', padding: '14px 16px',
        borderRadius: '8px', borderLeft: '4px solid #2563eb'
      }}>
        <strong style={{ color: '#7dd3fc', fontSize: '13px' }}>Nota guardada:</strong>
        <p style={{ margin: '4px 0 0', fontStyle: 'italic', color: '#94a3b8', fontSize: '14px' }}>
          "{nota || 'Sin comentarios'}"
        </p>
      </div>
    </div>
  )
}
