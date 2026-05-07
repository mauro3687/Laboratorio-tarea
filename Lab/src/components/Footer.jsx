// para agregar más integrantes solo sumá un nombre al array
const integrantes = [
  'Carballo Juan',
  'Gorosito Ezequiel',
  'Cunningham Luciano',
  'Lopez Matias',
]

export function Footer() {
  return (
    <footer class="footer">
      <div class="footer-inner">
        <span class="footer-label">Integrantes</span>
        <ul class="footer-lista">
          {integrantes.map((nombre) => (
            <li key={nombre} class="footer-nombre">{nombre}</li>
          ))}
        </ul>
        <span class="footer-materia">Laboratorio · 5to Semestre</span>
      </div>
    </footer>
  )
}
