import { useState, useEffect } from 'react'
import preguntasData from './preguntas.json'
import './App.css'

interface Resultado {
  puntaje: number
  totalPreguntas: number
  porcentaje: number
  fecha: string
  respuestasUsuario?: number[]
  tiempoTotal?: number
}

function App() {
  const [juegoIniciado, setJuegoIniciado] = useState(false)
  const [preguntaActual, setPreguntaActual] = useState(0)
  const [respuestas, setRespuestas] = useState<number[]>([])
  const [respuestaSeleccionada, setRespuestaSeleccionada] = useState<number | null>(null)
  const [juegoTerminado, setJuegoTerminado] = useState(false)
  const [puntaje, setPuntaje] = useState(0)
  const [resultadoPrevio, setResultadoPrevio] = useState<Resultado | null>(null)
  const [mostrandoPreguntas, setMostrandoPreguntas] = useState(false)
  const [respuestasUsuario, setRespuestasUsuario] = useState<number[]>([])
  
  // Estados para el temporizador
  const [tiempoInicio, setTiempoInicio] = useState<number | null>(null)
  const [tiempoTotal, setTiempoTotal] = useState<number>(0)
  const [tiempoTranscurrido, setTiempoTranscurrido] = useState<number>(0)

  // Verificar si hay resultados previos al cargar la aplicación
  useEffect(() => {
    const resultadoGuardado = localStorage.getItem('resultadoJuego')
    if (resultadoGuardado) {
      const resultado = JSON.parse(resultadoGuardado) as Resultado
      setResultadoPrevio(resultado)
      // Cargar también las respuestas del usuario si existen
      if (resultado.respuestasUsuario) {
        setRespuestasUsuario(resultado.respuestasUsuario)
      }
    }
  }, [])

  // Temporizador para el tiempo transcurrido
  useEffect(() => {
    let intervalo: number | null = null
    
    if (tiempoInicio && juegoIniciado && !juegoTerminado) {
      intervalo = setInterval(() => {
        const ahora = Date.now()
        const transcurrido = Math.floor((ahora - tiempoInicio) / 1000)
        setTiempoTranscurrido(transcurrido)
      }, 1000)
    }

    return () => {
      if (intervalo) clearInterval(intervalo)
    }
  }, [tiempoInicio, juegoIniciado, juegoTerminado])

  // Función para formatear el tiempo en MM:SS
  const formatearTiempo = (segundos: number) => {
    const minutos = Math.floor(segundos / 60)
    const segs = segundos % 60
    return `${minutos.toString().padStart(2, '0')}:${segs.toString().padStart(2, '0')}`
  }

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
    setRespuestasUsuario([])
    // Reiniciar temporizadores
    setTiempoInicio(null)
    setTiempoTotal(0)
    setTiempoTranscurrido(0)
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
  const manejarSeleccionRespuesta = (indiceRespuesta: number) => {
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

    // Iniciar temporizador al responder la primera pregunta
    if (preguntaActual === 0 && tiempoInicio === null) {
      setTiempoInicio(Date.now())
    }

    const nuevasRespuestas = [...respuestas, respuestaSeleccionada]
    setRespuestas(nuevasRespuestas)

    // Verificar si es la última pregunta
    if (preguntaActual + 1 >= preguntasData.preguntas.length) {
      // Calcular tiempo final
      const tiempoFinal = tiempoInicio ? Math.floor((Date.now() - tiempoInicio) / 1000) : 0
      setTiempoTotal(tiempoFinal)
      
      // Calcular puntaje final
      const puntajeFinal = calcularPuntaje(nuevasRespuestas)
      setPuntaje(puntajeFinal)
      setJuegoTerminado(true)
      setRespuestasUsuario(nuevasRespuestas)
      
      // Guardar resultado en localStorage
      const resultado = {
        puntaje: puntajeFinal,
        totalPreguntas: preguntasData.preguntas.length,
        porcentaje: Math.round((puntajeFinal / preguntasData.preguntas.length) * 100),
        fecha: new Date().toLocaleDateString('es-ES'),
        respuestasUsuario: nuevasRespuestas,
        tiempoTotal: tiempoFinal
      }
      localStorage.setItem('resultadoJuego', JSON.stringify(resultado))
    } else {
      // Avanzar a la siguiente pregunta
      setPreguntaActual(preguntaActual + 1)
      setRespuestaSeleccionada(null)
    }
  }

  // Función para calcular el puntaje
  const calcularPuntaje = (respuestasUsuario: number[]) => {
    let aciertos = 0
    respuestasUsuario.forEach((respuesta: number, indice: number) => {
      if (respuesta === preguntasData.preguntas[indice].respuestaCorrecta) {
        aciertos++
      }
    })
    return aciertos
  }

  // Función para reiniciar el juego
  // Renderizar visor de todas las preguntas
  if (mostrandoPreguntas) {
    return (
      <div className="app">
        <header className="header">
          <h1>� Resultados detallados</h1>
          <p>Aquí puedes ver tus respuestas y las correctas</p>
        </header>

        <div className="visor-preguntas">
          {respuestasUsuario.length === 0 ? (
            <div className="mensaje-sin-datos">
              <p>No hay respuestas guardadas. Completa el juego primero para ver el análisis.</p>
            </div>
          ) : (
            preguntasData.preguntas.map((pregunta, indice) => {
              const respuestaUsuario = respuestasUsuario[indice]
              const respuestaCorrecta = pregunta.respuestaCorrecta
              const respondioCorrectamente = respuestaUsuario !== undefined && respuestaUsuario === respuestaCorrecta
              
              // Solo mostrar la pregunta si tenemos la respuesta del usuario
              if (respuestaUsuario === undefined) {
                return null
              }
              
              return (
              <div key={pregunta.id} className="pregunta-card">
                <div className="numero-pregunta">
                  Pregunta {indice + 1}
                  {respondioCorrectamente ? (
                    <span className="icono-resultado correcto">✅</span>
                  ) : (
                    <span className="icono-resultado incorrecto">❌</span>
                  )}
                </div>
                <h3 className="pregunta-titulo">{pregunta.pregunta}</h3>
                <div className="opciones-visor">
                  {pregunta.opciones.map((opcion, indiceOpcion) => {
                    const esCorrecta = indiceOpcion === respuestaCorrecta
                    const esRespuestaUsuario = indiceOpcion === respuestaUsuario
                    
                    // Determinar si mostrar esta opción
                    let mostrarOpcion = false
                    let claseOpcion = 'opcion-visor'
                    
                    if (respondioCorrectamente) {
                      // Si respondió bien, solo mostrar la respuesta correcta
                      if (esCorrecta && esRespuestaUsuario) {
                        mostrarOpcion = true
                        claseOpcion += ' correcta'
                      }
                    } else {
                      // Si respondió mal, solo mostrar la respuesta incorrecta que eligió
                      if (esRespuestaUsuario) {
                        mostrarOpcion = true
                        claseOpcion += ' incorrecta'
                      }
                    }
                    
                    // Si no mostrar, retornar null
                    if (!mostrarOpcion) {
                      return null
                    }
                    
                    return (
                      <div key={indiceOpcion} className={claseOpcion}>
                        <span className="texto-opcion-visor">{opcion}</span>
                        {esCorrecta && respondioCorrectamente && (
                          <span className="indicador-correcto">✓ Respuesta correcta</span>
                        )}
                        {esRespuestaUsuario && !respondioCorrectamente && (
                          <span className="indicador-incorrecto">✗ Tu respuesta</span>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })
          )}
          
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
          <h1>� ¿Qué tanto conoces a los novios?</h1>
          <p>¡Descubre qué tanto sabes sobre la pareja del día especial!</p>
        </header>

        {resultadoPrevio && (
          <div className="resultado-previo">
            <h3>🎉 Resultado anterior</h3>
            <p>Puntaje: {resultadoPrevio.puntaje}/{resultadoPrevio.totalPreguntas}</p>
            <p>Porcentaje: {resultadoPrevio.porcentaje}%</p>
            <p>Fecha: {resultadoPrevio.fecha}</p>
            {resultadoPrevio.tiempoTotal && (
              <p>Tiempo: {formatearTiempo(resultadoPrevio.tiempoTotal)}</p>
            )}
          </div>
        )}

        <div className="botones-inicio">
          {!resultadoPrevio ? (
            <button className="boton-principal" onClick={iniciarJuego}>
              Comenzar juego
            </button>
          ) : (
            <div className="mensaje-ya-jugado">
              <h3>¡Ya completaste el juego!</h3>
            </div>
          )}
          
          {resultadoPrevio && (
            <button className="boton-terciario" onClick={mostrarTodasLasPreguntas}>
              📊 Ver resultados detallados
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
            {tiempoTotal > 0 && (
              <div className="tiempo-total">
                ⏱️ Completado en: {formatearTiempo(tiempoTotal)}
              </div>
            )}
          </div>

          <div className="mensaje-resultado">
            {porcentaje >= 80 && <p>¡Increíble! Eres un/a gran amigo/a de los novios 💕</p>}
            {porcentaje >= 60 && porcentaje < 80 && <p>¡Muy bien! Conoces bastante bien a la pareja 😊</p>}
            {porcentaje >= 40 && porcentaje < 60 && <p>No está mal, pero podrías conocer más detalles 😉</p>}
            {porcentaje < 40 && <p>¡Necesitas pasar más tiempo con los novios! 😅</p>}
          </div>

          <div className="botones-final">
            <button className="boton-terciario" onClick={mostrarTodasLasPreguntas}>
              📊 Ver resultados detallados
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
        <h1>� ¿Qué tanto conoces a los novios?</h1>
        
        <div className="progreso">
          <div className="barra-progreso">
            <div 
              className="progreso-relleno" 
              style={{ width: `${progreso}%` }}
            ></div>
          </div>
          <div className="info-progreso">
            <span className="texto-progreso">
              Pregunta {preguntaActual + 1} de {preguntasData.preguntas.length}
            </span>
            {tiempoInicio && (
              <span className="texto-tiempo">
                ⏱️ {formatearTiempo(tiempoTranscurrido)}
              </span>
            )}
          </div>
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