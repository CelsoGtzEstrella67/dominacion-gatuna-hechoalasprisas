import { useState } from 'react'
import './App.css'

const senalesData = [
  {
    id: 1,
    nivel: 'alto',
    titulo: '#1 No está conforme con la comida que le das',
    detalle: 'Siempre pedirá lo más caro como prueba de sumisión financiera.'
  },
  {
    id: 2,
    nivel: 'critico',
    titulo: '#2 Te observa cuando duermes',
    detalle: 'Está al tanto de que no escuches sus planes malévolos durante la madrugada.'
  },
  {
    id: 3,
    nivel: 'critico',
    titulo: '#3 Te entrega aves o ratones muertos',
    detalle: 'Quiere envenenarte o dejarte una advertencia directa del sindicato felino.'
  },
  {
    id: 4,
    nivel: 'alto',
    titulo: '#4 Desaparece por horas o días',
    detalle: 'Asiste a reuniones gatunas secretas para coordinar la siguiente fase.'
  }
]

function App() {
  const [filtro, setFiltro] = useState('todos')

  const senalesFiltradas = filtro === 'todos'
    ? senalesData
    : senalesData.filter((item) => item.nivel === filtro)

  return (
    <div className="layout">
      <header className="hero">
        <span className="badge">GUÍA DE CAMPO • EXPEDIENTE 2026</span>
        <h1>Gatos y su plan de dominación mundial</h1>
        <p className="meta">11 de noviembre del 2026 | Hecho por: Celso Alberto Gutiérrez Estrella</p>
        <nav className="nav-guia">
          <a href="#introduccion">01. El Patrón</a>
          <a href="#conflicto">02. Geopolítica Felina</a>
          <a href="#senales">03. Diagnóstico</a>
          <a href="#protocolo">04. Protocolo Final</a>
        </nav>
      </header>

      <main className="contenido">
        <section id="introduccion" className="bloque">
          <h2>01. El patrón de comportamiento</h2>
          <p>
            A lo largo de mi vida he observado un patrón de comportamiento, en donde puedo identificar
            que los gatos tienen una tendencia a dominar a sus dueños y verlos como sus asistentes personales.
            Bajo este argumento, he atado algunos cabos y puedo llegar a la conclusión de que los gatos
            dominan el mundo y tienen una batalla sobre este control junto a las palomas.
          </p>
        </section>

        <section id="conflicto" className="bloque">
          <h2>02. El conflicto con las palomas</h2>
          <p>
            Es evidente el control que han tenido los gatos sobre los humanos, al punto de llegar a cargos
            políticos y a ser venerados como deidades. A pesar de ello, ¿por qué prevalece cierta rivalidad
            con las palomas? Bueno, las palomas representan una amenaza constante, ya que son agentes de
            Rusia que buscan robar sus planes malévolos para dominar el mundo; es por ello que los gatos
            han colaborado con los peruanos para que estos las cacen y se las coman.
          </p>

          <div className="tabla-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Facción</th>
                  <th>Rol en el conflicto</th>
                  <th>Nivel de influencia</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Gatos</td>
                  <td>Mentes maestras detrás del control global</td>
                  <td>Supremo</td>
                </tr>
                <tr>
                  <td>Palomas</td>
                  <td>Agentes de espionaje ruso</td>
                  <td>Alto</td>
                </tr>
                <tr>
                  <td>Humanos</td>
                  <td>Asistentes personales y aliados tácticos</td>
                  <td>Subordinado</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section id="senales" className="bloque">
          <div className="encabezado-seccion">
            <h2>03. ¿Cómo saber si tu gato tiene control sobre ti?</h2>
            <div className="filtros">
              <button
                className={filtro === 'todos' ? 'activo' : ''}
                onClick={() => setFiltro('todos')}
              >
                Todas (4)
              </button>
              <button
                className={filtro === 'alto' ? 'activo' : ''}
                onClick={() => setFiltro('alto')}
              >
                Riesgo Alto
              </button>
              <button
                className={filtro === 'critico' ? 'activo' : ''}
                onClick={() => setFiltro('critico')}
              >
                Riesgo Crítico
              </button>
            </div>
          </div>

          <div className="grid-senales">
            {senalesFiltradas.map((senal) => (
              <article key={senal.id} className={`tarjeta ${senal.nivel}`}>
                <span className="etiqueta-nivel">{senal.nivel.toUpperCase()}</span>
                <h3>{senal.titulo}</h3>
                <p>{senal.detalle}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="protocolo" className="bloque alerta-final">
          <h2>04. ¿Qué puedo hacer al respecto?</h2>
          <p>
            Nada, es inevitable. La invasión ya ha comenzado, solo queda aceptarlos como amos superiores y,
            tal vez y solo tal vez, ellos al estar al mando del mundo puedan arreglar los problemas sociales
            y ambientales que nosotros hemos hecho como humanidad.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>Manual de Supervivencia Humana • Celso Alberto Gutiérrez Estrella • 2026</p>
      </footer>
    </div>
  )
}

export default App
