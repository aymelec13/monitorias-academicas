import { useState } from 'react'
import './App.css'
//components
import SelectorMonitoria from './Components/SelectorMonitoria/SelectorMonitoria'
import RegistroAsistencia from './Components/RegistroAsistencia/RegistroAsistencia'

function App() {
  // materia que se elige en el selector (se comparte entre los dos componentes)
  const [materiaSeleccionada, setMateriaSeleccionada] = useState(null)

  return (
    <>
      <header className="header">
        <p className="header__etiqueta">Programación Web · Grupo 3</p>
        <h1 className="header__titulo">Control de Asistencia a Monitorías</h1>
        <p className="header__sub">Elige la monitoría del día y registra tu asistencia a la sesión de refuerzo.</p>
      </header>

      <main className="contenido">
        <SelectorMonitoria
          materiaSeleccionada={materiaSeleccionada}
          onSeleccionar={setMateriaSeleccionada}
        />

        <RegistroAsistencia materia={materiaSeleccionada} />
      </main>
    </>
  )
}

export default App
