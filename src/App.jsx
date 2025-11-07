import { useState, useEffect } from 'react'
import preguntasData from './preguntas.json'
import './App.css'

function App() {
  const [juegoIniciado, setJuegoIniciado] = useState(false)
  const [preguntaActual, setPreguntaActual] = useState(0)
  const [respuestas, setRespuestas] = useState([])
  const [respuestaSeleccionada, setRespuestaSeleccionada] = useState(null)
  const [juegoTerminado, setJuegoTerminado] = useState(false)
  const [puntaje, setPuntaje] = useState(0)
  const [resultadoPrevio, setResultadoPrevio] = useState(null)
  const [mostrandoPreguntas, setMostrandoPreguntas] = useState(false)

  // Verificar si hay resultados previos al cargar la aplicación
  useEffect(() => {
    const resultadoGuardado = localStorage.getItem('resultadoJuego')
    if (resultadoGuardado) {
      setResultadoPrevio(JSON.parse(resultadoGuardado))
    }
  }, [])

  // Función para iniciar el juego
  const iniciarJuego = () => {
    setJuegoIniciado(true)
    setResultadoPrevio(null)
    setPreguntaActual(0)
    setRespuestas([])
    setRespuestaSeleccionada(null)
    setJuegoTerminado(false)
    setPuntaje(0)
    setMostrandoPreguntas(false)
  }

  // Función para mostrar todas las preguntas
  const mostrarTodasLasPreguntas = () => {
    setMostrandoPreguntas(true)
  }

  // Función para volver al inicio desde el visor de preguntas
  const volverAlInicio = () => {
    setMostrandoPreguntas(false)
  }

  // Función para manejar la selección de respuesta
  const manejarSeleccionRespuesta = (indiceRespuesta) => {
    setRespuestaSeleccionada(indiceRespuesta)
  }

  // Función para retroceder a la pregunta anterior
  const preguntaAnterior = () => {
    if (preguntaActual > 0) {
      // Volver a la pregunta anterior
      setPreguntaActual(preguntaActual - 1)
      
      // Eliminar la última respuesta del array
      const nuevasRespuestas = respuestas.slice(0, -1)
      setRespuestas(nuevasRespuestas)
      
      // Restaurar la respuesta que estaba seleccionada en esa pregunta
      setRespuestaSeleccionada(nuevasRespuestas[preguntaActual - 1] || null)
    }
  }

  // Función para avanzar a la siguiente pregunta
  const siguientePregunta = () => {
    if (respuestaSeleccionada === null) {
      alert('Por favor selecciona una respuesta antes de continuar.')
      return
    }

    const nuevasRespuestas = [...respuestas, respuestaSeleccionada]
    setRespuestas(nuevasRespuestas)

    // Verificar si es la última pregunta
    if (preguntaActual + 1 >= preguntasData.preguntas.length) {
      // Calcular puntaje final
      const puntajeFinal = calcularPuntaje(nuevasRespuestas)
      setPuntaje(puntajeFinal)
      setJuegoTerminado(true)
      
      // Guardar resultado en localStorage
      const resultado = {
        puntaje: puntajeFinal,
        totalPreguntas: preguntasData.preguntas.length,
        porcentaje: Math.round((puntajeFinal / preguntasData.preguntas.length) * 100),
        fecha: new Date().toLocaleDateString('es-ES')
      }
      localStorage.setItem('resultadoJuego', JSON.stringify(resultado))
    } else {
      // Avanzar a la siguiente pregunta
      setPreguntaActual(preguntaActual + 1)
      setRespuestaSeleccionada(null)
    }
  }

  // Función para calcular el puntaje
  const calcularPuntaje = (respuestasUsuario) => {
    let aciertos = 0
    respuestasUsuario.forEach((respuesta, indice) => {
      if (respuesta === preguntasData.preguntas[indice].respuestaCorrecta) {
        aciertos++
      }
    })
    return aciertos
  }

  // Función para borrar progreso
  const borrarProgreso = () => {
    if (confirm('¿Estás seguro de que quieres borrar tu progreso? Esta acción no se puede deshacer.')) {
      localStorage.removeItem('resultadoJuego')
      setResultadoPrevio(null)
      setJuegoIniciado(false)
      setJuegoTerminado(false)
      setPreguntaActual(0)
      setRespuestas([])
      setRespuestaSeleccionada(null)
      setPuntaje(0)
    }
  }

  // Función para reiniciar el juego
  const reiniciarJuego = () => {
    setJuegoIniciado(false)
    setJuegoTerminado(false)
    setPreguntaActual(0)
    setRespuestas([])
    setRespuestaSeleccionada(null)
    setPuntaje(0)
    setMostrandoPreguntas(false)
  }

  // Renderizar visor de todas las preguntas
  if (mostrandoPreguntas) {
    return (
      <div className="app">
        <header className="header">
          <h1>📝 Todas las preguntas</h1>
          <p>Aquí puedes ver todas las preguntas con sus respuestas correctas</p>
        </header>

        <div className="visor-preguntas">
          {preguntasData.preguntas.map((pregunta, indice) => (
            <div key={pregunta.id} className="pregunta-card">
              <div className="numero-pregunta">
                Pregunta {indice + 1}
              </div>
              <h3 className="pregunta-titulo">{pregunta.pregunta}</h3>
              <div className="opciones-visor">
                {pregunta.opciones.map((opcion, indiceOpcion) => (
                  <div 
                    key={indiceOpcion} 
                    className={`opcion-visor ${indiceOpcion === pregunta.respuestaCorrecta ? 'correcta' : ''}`}
                  >
                    <span className="texto-opcion-visor">{opcion}</span>
                    {indiceOpcion === pregunta.respuestaCorrecta && (
                      <span className="indicador-correcto">✓ Respuesta correcta</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
          
          <div className="botones-visor">
            <button className="boton-principal" onClick={volverAlInicio}>
              Volver al inicio
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Renderizar pantalla de inicio
  if (!juegoIniciado && !juegoTerminado) {
    return (
      <div className="app">
        <header className="header">
          <h1>¿Quién es más probable que...?</h1>
          <p>¡Descubre qué tan bien se conocen como pareja!</p>
        </header>

        {resultadoPrevio && (
          <div className="resultado-previo">
            <h3>🎉 Resultado anterior</h3>
            <p>Puntaje: {resultadoPrevio.puntaje}/{resultadoPrevio.totalPreguntas}</p>
            <p>Porcentaje: {resultadoPrevio.porcentaje}%</p>
            <p>Fecha: {resultadoPrevio.fecha}</p>
          </div>
        )}

        <div className="botones-inicio">
          <button className="boton-principal" onClick={iniciarJuego}>
            {resultadoPrevio ? 'Jugar de nuevo' : 'Comenzar juego'}
          </button>
          
          {resultadoPrevio && (
            <button className="boton-terciario" onClick={mostrarTodasLasPreguntas}>
              📝 Ver todas las preguntas
            </button>
          )}
          
          {resultadoPrevio && (
            <button className="boton-secundario" onClick={borrarProgreso}>
              Borrar progreso
            </button>
          )}
        </div>
      </div>
    )
  }

  // Renderizar pantalla de juego terminado
  if (juegoTerminado) {
    const porcentaje = Math.round((puntaje / preguntasData.preguntas.length) * 100)
    
    return (
      <div className="app">
        <header className="header">
          <h1>🎉 ¡Juego completado!</h1>
        </header>

        <div className="resultado-final">
          <div className="puntaje-final">
            <h2>Tu puntaje final</h2>
            <div className="puntaje-numero">
              {puntaje}/{preguntasData.preguntas.length}
            </div>
            <div className="porcentaje">
              {porcentaje}% de aciertos
            </div>
          </div>

          <div className="mensaje-resultado">
            {porcentaje >= 80 && <p>¡Excelente! Se conocen muy bien como pareja 💕</p>}
            {porcentaje >= 60 && porcentaje < 80 && <p>¡Bien hecho! Tienen una buena conexión �</p>}
            {porcentaje >= 40 && porcentaje < 60 && <p>No está mal, pero pueden conocerse mejor 😊</p>}
            {porcentaje < 40 && <p>¡Necesitan pasar más tiempo juntos para conocerse mejor! �</p>}
          </div>

          <div className="botones-final">
            <button className="boton-principal" onClick={reiniciarJuego}>
              Volver al inicio
            </button>
            <button className="boton-terciario" onClick={mostrarTodasLasPreguntas}>
              📝 Ver todas las preguntas
            </button>
            <button className="boton-secundario" onClick={borrarProgreso}>
              Borrar progreso
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Renderizar pregunta actual
  const pregunta = preguntasData.preguntas[preguntaActual]
  const progreso = ((preguntaActual + 1) / preguntasData.preguntas.length) * 100

  return (
    <div className="app">
      <header className="header">
        <h1>¿Quién es más probable que...?</h1>
        
        <div className="progreso">
          <div className="barra-progreso">
            <div 
              className="progreso-relleno" 
              style={{ width: `${progreso}%` }}
            ></div>
          </div>
          <span className="texto-progreso">
            Pregunta {preguntaActual + 1} de {preguntasData.preguntas.length}
          </span>
        </div>
      </header>

      <main className="contenido-principal">
        <div className="tarjeta-pregunta">
          <h2 className="pregunta-texto">{pregunta.pregunta}</h2>
          
          <div className="opciones">
            {pregunta.opciones.map((opcion, indice) => (
              <label key={indice} className="opcion">
                <input
                  type="radio"
                  name="respuesta"
                  value={indice}
                  checked={respuestaSeleccionada === indice}
                  onChange={() => manejarSeleccionRespuesta(indice)}
                />
                <span className="texto-opcion">{opcion}</span>
              </label>
            ))}
          </div>

          <div className="botones-navegacion">
            {preguntaActual > 0 && (
              <button 
                className="boton-anterior" 
                onClick={preguntaAnterior}
              >
                Anterior
              </button>
            )}
            
            <button 
              className="boton-siguiente" 
              onClick={siguientePregunta}
              disabled={respuestaSeleccionada === null}
            >
              {preguntaActual + 1 === preguntasData.preguntas.length ? 'Finalizar' : 'Siguiente'}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default App