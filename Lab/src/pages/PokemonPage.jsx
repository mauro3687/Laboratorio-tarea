import { useReducer, useEffect } from 'preact/hooks'

const TYPE_COLORS = {
  normal: '#9099a1', fire: '#ff4422', water: '#3399ff',
  electric: '#f8d030', grass: '#33bb00', ice: '#66ccff',
  fighting: '#cc3322', poison: '#aa55aa', ground: '#ddaa44',
  flying: '#7799ff', psychic: '#ff4488', bug: '#99bb11',
  rock: '#bbaa44', ghost: '#5544aa', dragon: '#6633ee',
  dark: '#775544', steel: '#9999bb', fairy: '#ff88cc',
}

const STAT_LABELS = {
  hp: 'HP', attack: 'ATQ', defense: 'DEF',
  'special-attack': 'SP.A', 'special-defense': 'SP.D', speed: 'VEL',
}

const C = {
  bg:       '#080b10',
  panel:    '#0d1117',
  card:     '#111620',
  cardAlt:  '#181f2c',
  border:   '#1c2638',
  accent:   '#22d3ee',
  accentBg: 'rgba(34,211,238,0.07)',
  accentBorder: 'rgba(34,211,238,0.28)',
  text:     '#7a8fa8',
  textH:    '#d8e4f0',
}

const estadoInicial = {
  lista: [],
  detalle: null,
  nota: '',
  notas: (() => {
    try { return JSON.parse(localStorage.getItem('pokedex-notas') || '{}') }
    catch { return {} }
  })(),
  cargando: true,
  cargandoDetalle: false,
}

function reducer(estado, accion) {
  switch (accion.tipo) {
    case 'SET_LISTA':
      return { ...estado, cargando: false, lista: accion.datos }
    case 'FETCH_DETALLE':
      return { ...estado, cargandoDetalle: true }
    case 'SET_DETALLE': {
      const nota = estado.notas[accion.datos.id] || ''
      return { ...estado, cargandoDetalle: false, detalle: accion.datos, nota }
    }
    case 'SET_NOTA': {
      const notas = { ...estado.notas, [accion.id]: accion.valor }
      localStorage.setItem('pokedex-notas', JSON.stringify(notas))
      return { ...estado, nota: accion.valor, notas }
    }
    case 'CONFIRMAR_NOTA':
      return { ...estado, nota: '' }
    default:
      return estado
  }
}

export function PokemonPage() {
  const [estado, despachar] = useReducer(reducer, estadoInicial)

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=20')
      .then(r => r.json())
      .then(({ results }) => {
        const datos = results.map(p => {
          const id = Number(p.url.split('/').filter(Boolean).pop())
          return { id, name: p.name }
        })
        despachar({ tipo: 'SET_LISTA', datos })
      })
      .catch(() => despachar({ tipo: 'SET_LISTA', datos: [] }))
  }, [])

  const seleccionar = async (pokemon) => {
    if (estado.detalle?.id === pokemon.id) return
    despachar({ tipo: 'FETCH_DETALLE' })
    try {
      const datos = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.id}`).then(r => r.json())
      despachar({ tipo: 'SET_DETALLE', datos })
    } catch {
      despachar({ tipo: 'SET_DETALLE', datos: estado.detalle })
    }
  }

  const manejarNota = (valor) => {
    if (estado.detalle) {
      despachar({ tipo: 'SET_NOTA', id: estado.detalle.id, valor })
    }
  }

  if (estado.cargando) {
    return (
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', background: C.bg, color: C.text, fontSize: '14px', fontFamily: 'var(--mono)' }}>
        Cargando Pokédex...
      </div>
    )
  }

  return (
    <div style={{ flex: 1, minHeight: 0, display: 'flex', background: C.bg, overflow: 'hidden' }}>

      {/* Listado — recibe items y función de selección como props */}
      <aside style={{
        width: '210px', flexShrink: 0, display: 'flex', flexDirection: 'column',
        borderRight: `1px solid ${C.border}`, background: C.panel, overflow: 'hidden'
      }}>
        <div style={{
          padding: '13px 16px', borderBottom: `1px solid ${C.border}`,
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0
        }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 700, letterSpacing: '2.5px', color: C.accent }}>
            POKÉDEX
          </span>
          <span style={{
            fontFamily: 'var(--mono)', fontSize: '10px', fontWeight: 700, color: C.accent,
            background: C.accentBg, border: `1px solid ${C.accentBorder}`,
            padding: '1px 8px', borderRadius: '8px'
          }}>{estado.lista.length}</span>
        </div>

        <ul style={{ listStyle: 'none', padding: 0, margin: 0, overflowY: 'auto', flex: 1, scrollbarWidth: 'thin', scrollbarColor: `${C.border} transparent` }}>
          {estado.lista.map(pokemon => {
            const esActivo = estado.detalle?.id === pokemon.id
            return (
              <li
                key={pokemon.id}
                onClick={() => seleccionar(pokemon)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '10px',
                  padding: '9px 14px', borderBottom: `1px solid ${C.border}`,
                  borderLeft: esActivo ? `3px solid ${C.accent}` : '3px solid transparent',
                  background: esActivo ? C.accentBg : 'transparent',
                  cursor: 'pointer', transition: 'all 0.1s', position: 'relative'
                }}
              >
                <span style={{ fontFamily: 'var(--mono)', fontSize: '9px', fontWeight: 700, color: C.accent, minWidth: '30px', flexShrink: 0 }}>
                  #{String(pokemon.id).padStart(3, '0')}
                </span>
                <span style={{
                  fontSize: '12px', fontWeight: 500,
                  color: esActivo ? C.textH : C.text,
                  textTransform: 'capitalize', flex: 1,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'
                }}>
                  {pokemon.name}
                </span>
                {estado.notas[pokemon.id] && (
                  <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: C.accent, flexShrink: 0 }} />
                )}
              </li>
            )
          })}
        </ul>
      </aside>

      {/* Área principal */}
      <div style={{ flex: 1, minWidth: 0, overflowY: 'auto', display: 'flex', flexDirection: 'column', scrollbarWidth: 'thin', scrollbarColor: `${C.border} transparent` }}>

        {estado.cargandoDetalle && (
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: C.text, fontSize: '13px', fontFamily: 'var(--mono)' }}>
            Cargando...
          </div>
        )}

        {!estado.cargandoDetalle && !estado.detalle && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '14px' }}>
            <svg width="52" height="52" viewBox="0 0 100 100" fill="none" stroke={C.border} strokeWidth="5">
              <circle cx="50" cy="50" r="44"/>
              <line x1="6" y1="50" x2="94" y2="50"/>
              <circle cx="50" cy="50" r="10" fill={C.border} stroke="none"/>
            </svg>
            <p style={{ color: C.text, fontSize: '12px', fontFamily: 'var(--mono)', letterSpacing: '1px' }}>
              SELECCIONÁ UN POKÉMON
            </p>
          </div>
        )}

        {!estado.cargandoDetalle && estado.detalle && (
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

            {/* Input controlado en el componente principal */}
            <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: '10px', padding: '14px 16px' }}>
              <label style={{ display: 'block', fontFamily: 'var(--mono)', fontSize: '10px', fontWeight: 700, color: C.accent, letterSpacing: '2px', marginBottom: '8px' }}>
                NOTA PARA {estado.detalle.name.toUpperCase()}
              </label>
              <input
                type="text"
                value={estado.nota}
                onInput={(e) => manejarNota(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && estado.nota.trim()) despachar({ tipo: 'CONFIRMAR_NOTA' })
                }}
                placeholder="Escribí y presioná Enter para guardar..."
                style={{
                  width: '100%', padding: '8px 12px', boxSizing: 'border-box',
                  background: C.cardAlt, border: `1px solid ${C.border}`,
                  borderRadius: '8px', color: C.textH,
                  fontSize: '13px', fontFamily: 'var(--sans)', outline: 'none'
                }}
              />
              {estado.notas[estado.detalle.id] && (
                <p style={{ margin: '6px 0 0', fontSize: '12px', color: C.accent, fontStyle: 'italic', fontFamily: 'var(--mono)' }}>
                  "{estado.notas[estado.detalle.id]}"
                </p>
              )}
            </div>

            {/* Detalle recibe el pokemon seleccionado y la nota como props */}
            <TarjetaPokemon
              pokemon={estado.detalle}
              nota={estado.notas[estado.detalle.id] || ''}
            />
          </div>
        )}
      </div>
    </div>
  )
}

function TarjetaPokemon({ pokemon, nota }) {
  const tipo1 = pokemon.types[0].type.name
  const typeColor = TYPE_COLORS[tipo1] || '#22d3ee'
  const artwork = pokemon.sprites?.other?.['official-artwork']?.front_default || pokemon.sprites?.front_default

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

      {/* Hero */}
      <div style={{
        borderRadius: '12px', background: C.card,
        border: `1px solid ${C.border}`, borderTop: `3px solid ${typeColor}`,
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '28px 24px 20px'
      }}>
        <img src={artwork} alt={pokemon.name} style={{ width: '150px', height: '150px', objectFit: 'contain' }} />

        <div style={{ textAlign: 'center', marginTop: '12px' }}>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '10px', color: C.text, letterSpacing: '2px', margin: '0 0 4px', fontWeight: 600 }}>
            #{String(pokemon.id).padStart(3, '0')}
          </p>
          <h2 style={{ fontSize: '22px', fontWeight: 700, color: C.textH, margin: '0 0 10px', textTransform: 'capitalize', lineHeight: 1.2 }}>
            {pokemon.name}
          </h2>
          <div style={{ display: 'flex', gap: '6px', justifyContent: 'center' }}>
            {pokemon.types.map(t => (
              <span key={t.type.name} style={{
                padding: '2px 10px', borderRadius: '4px',
                fontSize: '10px', fontWeight: 700, color: 'white',
                textTransform: 'uppercase', letterSpacing: '0.8px',
                fontFamily: 'var(--mono)', background: TYPE_COLORS[t.type.name] || typeColor,
              }}>
                {t.type.name}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
          {[
            { label: 'ALTURA', value: `${(pokemon.height / 10).toFixed(1)} m` },
            { label: 'PESO',   value: `${(pokemon.weight / 10).toFixed(1)} kg` },
            { label: 'EXP',    value: pokemon.base_experience ?? '—' },
          ].map(item => (
            <div key={item.label} style={{
              textAlign: 'center', padding: '7px 16px',
              background: C.cardAlt, borderRadius: '6px', border: `1px solid ${C.border}`
            }}>
              <p style={{ fontFamily: 'var(--mono)', fontSize: '8px', color: C.text, letterSpacing: '1px', margin: '0 0 2px', fontWeight: 600 }}>{item.label}</p>
              <p style={{ fontFamily: 'var(--mono)', fontSize: '13px', color: C.textH, margin: 0, fontWeight: 600 }}>{item.value}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Cuerpo — 2 columnas */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>

        {/* Estadísticas */}
        <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '18px' }}>
          <p style={{ fontFamily: 'var(--mono)', fontSize: '10px', fontWeight: 700, color: C.accent, letterSpacing: '2px', margin: '0 0 14px' }}>
            ESTADÍSTICAS
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
            {pokemon.stats.map(s => (
              <div key={s.stat.name} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '9px', fontWeight: 700, color: C.text, width: '34px', textTransform: 'uppercase', flexShrink: 0 }}>
                  {STAT_LABELS[s.stat.name] || s.stat.name}
                </span>
                <span style={{ fontFamily: 'var(--mono)', fontSize: '11px', fontWeight: 700, color: C.textH, width: '26px', textAlign: 'right', flexShrink: 0 }}>
                  {s.base_stat}
                </span>
                <div style={{ flex: 1, height: '5px', background: C.border, borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{
                    width: `${Math.min((s.base_stat / 160) * 100, 100)}%`,
                    height: '100%', borderRadius: '4px', background: typeColor, transition: 'width 0.4s ease'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Habilidades + nota recibida como prop */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '18px' }}>
            <p style={{ fontFamily: 'var(--mono)', fontSize: '10px', fontWeight: 700, color: C.accent, letterSpacing: '2px', margin: '0 0 10px' }}>
              HABILIDADES
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {pokemon.abilities.map(a => (
                <span key={a.ability.name} style={{
                  padding: '4px 11px', borderRadius: '6px', fontSize: '11px', fontWeight: 500,
                  color: C.textH, background: C.cardAlt, border: `1px solid ${C.border}`,
                  textTransform: 'capitalize', fontFamily: 'var(--mono)'
                }}>
                  {a.ability.name}
                </span>
              ))}
            </div>
          </div>

          {/* Muestra el texto del input recibido como prop */}
          {nota && (
            <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: '12px', padding: '18px' }}>
              <p style={{ fontFamily: 'var(--mono)', fontSize: '10px', fontWeight: 700, color: C.accent, letterSpacing: '2px', margin: '0 0 8px' }}>
                COMENTARIO GUARDADO
              </p>
              <p style={{ margin: 0, fontSize: '13px', color: C.textH, fontStyle: 'italic', lineHeight: 1.5 }}>
                "{nota}"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
