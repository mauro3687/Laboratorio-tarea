import React from 'react';

const Listado = ({ items, onSeleccionar }) => {
  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    marginBottom: '8px',
    backgroundColor: '#fff',
    border: '1px solid #eee',
    borderRadius: '8px'
  };

  return (
    <div style={{ flex: 1 }}>
      <h2 style={{ color: '#34495e', borderBottom: '2px solid #3498db' }}>Usuarios</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(user => (
          <li key={user.id} style={itemStyle}>
            <span>{user.name}</span>
            <button 
              onClick={() => onSeleccionar(user)}
              style={{ backgroundColor: '#3498db', color: 'white', border: 'none', padding: '8px 15px', borderRadius: '6px', cursor: 'pointer' }}
            >
              Ver Perfil
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Listado;