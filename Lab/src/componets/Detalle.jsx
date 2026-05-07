import React from 'react';

const Detalle = ({ seleccionado }) => {
  if (!seleccionado) {
    return (
      <div style={{ flex: 1, border: '1px solid #ccc', padding: '20px', borderRadius: '12px', textAlign: 'center' }}>
        <p>Seleccioná un usuario para ver su detalle.</p>
      </div>
    );
  }

  return (
    <div style={{ flex: 1, border: '2px solid #3498db', borderRadius: '12px', padding: '20px', backgroundColor: '#fff' }}>
      <h3 style={{ marginTop: 0, color: '#2c3e50' }}>{seleccionado.name}</h3>
      <p>📧 <strong>Email:</strong> {seleccionado.email}</p>
      <p>📍 <strong>Ciudad:</strong> {seleccionado.address.city}</p>
      <p>🏢 <strong>Empresa:</strong> {seleccionado.company.name}</p>
      
      <div style={{ backgroundColor: '#e8f4fd', color: '#2980b9', padding: '15px', borderRadius: '8px', marginTop: '20px', borderLeft: '4px solid #3498db' }}>
        <strong>Nota guardada:</strong>
        <p style={{ margin: '5px 0 0', fontStyle: 'italic', color: '#333' }}>
          "{seleccionado.notaFija || "Sin comentarios"}"
        </p>
      </div>
    </div>
  );
};

export default Detalle;