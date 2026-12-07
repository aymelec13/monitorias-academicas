import React from 'react'
import { useState } from 'react'
import { collection, addDoc } from 'firebase/firestore'
import { db } from '../../firebase/config'
import './RegistroAsistencia.css'

const RegistroAsistencia = (props) => {
  const [estudiante, setEstudiante] = useState('');
  const [semestre, setSemestre] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [mensaje, setMensaje] = useState('');

  const registrarAsistencia = (e) => {
    e.preventDefault();

    if (!props.materia) return setMensaje('Primero selecciona una monitoría.');
    if (estudiante.trim() === '') return setMensaje('Escribe tu nombre completo.');
    if (semestre === '') return setMensaje('Selecciona tu semestre.');

    setGuardando(true);
    setMensaje('');

    // guardamos el documento en la Colección 2: asistencias
    addDoc(collection(db, 'asistencias'), {
      asignatura: props.materia.asignatura,
      monitor: props.materia.monitor,
      estudiante: estudiante.trim(),
      semestre: Number(semestre),
      fechaRegistro: new Date().toLocaleString('es-CO'),
    })
      .then(() => {
        setMensaje(`✓ Asistencia registrada en ${props.materia.asignatura}.`);
        // limpiamos el formulario
        setEstudiante('');
        setSemestre('');
        setGuardando(false);
      })
      .catch((error) => {
        console.error("Error al registrar la asistencia:", error);
        setMensaje('No se pudo registrar la asistencia. Intenta de nuevo.');
        setGuardando(false);
      });
  };

  const semestres = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

  return (
    <section className="registro">
      <h2 className="registro__titulo">Registro de asistencia</h2>

      <div className="registro__materia">
        {props.materia ? (
          <>
            <span className="registro__asignatura">{props.materia.asignatura}</span>
            <span>Monitor: {props.materia.monitor}</span>
            <span>Salón: {props.materia.salon}</span>
          </>
        ) : (
          <span className="registro__vacio">Aún no has seleccionado una monitoría.</span>
        )}
      </div>

      <form className="registro__form" onSubmit={registrarAsistencia}>
        <label>
          Nombre completo
          <input
            type="text"
            placeholder="Ej: Aymelec Lara Echeverry"
            value={estudiante}
            onChange={(e) => setEstudiante(e.target.value)}
          />
        </label>

        <label>
          Semestre
          <select value={semestre} onChange={(e) => setSemestre(e.target.value)}>
            <option value="">Selecciona...</option>
            {semestres.map((n) => (
              <option key={n} value={n}>{n}° semestre</option>
            ))}
          </select>
        </label>

        <button className="registro__btn" type="submit" disabled={!props.materia || guardando}>
          {guardando ? 'Guardando...' : 'Registrar Asistencia'}
        </button>
      </form>

      {mensaje && <p className="registro__mensaje">{mensaje}</p>}
    </section>
  )
}

export default RegistroAsistencia
