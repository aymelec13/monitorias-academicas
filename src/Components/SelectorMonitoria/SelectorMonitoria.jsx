import React from 'react'
import { useState, useEffect } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from '../../firebase/config'
import './SelectorMonitoria.css'

const SelectorMonitoria = (props) => {
  const [materias, setMaterias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // leemos los documentos de la Colección 1: materias
    getDocs(collection(db, 'materias'))
      .then((snapshot) => {
        const lista = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setMaterias(lista);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error al cargar las materias:", error);
        setError('No se pudieron cargar las monitorías.');
        setLoading(false);
      });
  }, []);

  return (
    <section className="selector">
      <h2 className="selector__titulo">Monitorías de hoy</h2>
      <p className="selector__ayuda">Selecciona la asignatura a la que asististe.</p>

      {loading && <p className="selector__mensaje">Cargando monitorías...</p>}
      {error && <p className="selector__mensaje selector__mensaje--error">{error}</p>}
      {!loading && !error && materias.length === 0 && (
        <p className="selector__mensaje">No hay monitorías programadas.</p>
      )}

      <div className="selector__lista">
        {materias.map((materia) => {
          const elegida = props.materiaSeleccionada?.id === materia.id;
          return (
            <button
              key={materia.id}
              className={`materiaCard ${elegida ? 'activo' : ''}`}
              onClick={() => props.onSeleccionar(materia)}
            >
              <span className="materiaCard__asignatura">{materia.asignatura || "Sin nombre"}</span>
              <span className="materiaCard__dato"><span className="subti">Monitor:</span> {materia.monitor || "No disponible"}</span>
              <span className="materiaCard__dato"><span className="subti">Salón:</span> {materia.salon || "No disponible"}</span>
              {elegida && <span className="materiaCard__check">Seleccionada ✓</span>}
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default SelectorMonitoria
