import React, { useState, useEffect } from 'react';
import Listado from './componets/Listado';
import Detalle from './componets/Detalle';

const App = () => {
  const [usuarios, setUsuarios] = useState([]); 
  const [seleccionado, setSeleccionado] = useState(null); 
  const [comentario, setComentario] = useState(""); 

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(response => response.json())
      .then(data => setUsuarios(data))
      .catch(error => console.error("Error:", error));
  }, []);

  const manejarSeleccion = (usuario) => {
    setSeleccionado({
      ...usuario,
      notaFija: comentario 
    });
  };

  const appStyle = {
    backgroundColor: '#f4f7f6',
    minHeight: '100vh',
    padding: '40px',
    fontFamily: 'Segoe UI, sans-serif'
  };

  const cardStyle = {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
    maxWidth: '1000px',
    margin: '0 auto'
  };

  return (
    <div style={appStyle}>
      <div style={cardStyle}>
        <h1 style={{ textAlign: 'center', color: '#2c3e50' }}>Directorio de Usuarios</h1>
        
        <div style={{ marginBottom: '30px' }}>
          <label style={{ fontWeight: 'bold' }}>Escribí una nota antes de seleccionar:</label>
          <input 
            style={{ width: '100%', padding: '12px', marginTop: '8px', borderRadius: '8px', border: '1px solid #ddd' }}
            type="text" 
            value={comentario} 
            onChange={(e) => setComentario(e.target.value)} 
            placeholder="Ej: Contacto de oficina, Favorito, etc."
          />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <Listado items={usuarios} onSeleccionar={manejarSeleccion} />
          <Detalle seleccionado={seleccionado} />
        </div>
      </div>
    </div>
  );
};

export default App;