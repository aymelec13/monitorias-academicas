# Control de Asistencia a Monitorías Académicas

Programación Web - Grupo 3. React + Vite + Firebase (Firestore).

Los monitores de programación registran qué estudiantes asisten a sus sesiones
de refuerzo según la materia programada para ese día.

## Cómo correrlo

```bash
npm install
npm run dev
```

## Estructura

```
src/
  firebase/config.js                              -> conexión a Firebase, exporta db (getFirestore)
  App.jsx                                         -> guarda la materia elegida y renderiza los 2 componentes
  Components/
    SelectorMonitoria/SelectorMonitoria.jsx       -> lee materias con getDocs en un useEffect
    RegistroAsistencia/RegistroAsistencia.jsx     -> guarda en asistencias con addDoc y limpia el formulario
```

## Estructura en Firestore

**materias** (precargada con 3 o 4 asignaturas): `asignatura` (string), `monitor` (string), `salon` (string)

**asistencias** (se llena desde React): `asignatura` (string), `monitor` (string),
`estudiante` (string), `semestre` (number), `fechaRegistro` (string)
