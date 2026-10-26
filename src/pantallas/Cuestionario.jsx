import { useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCuestionario } from '../hooks/useCuestionario';
import { useContador } from '../hooks/useContador';

export default function Cuestionario() {
  const location = useLocation();
  const navigate = useNavigate();
  
  // Recibimos las preguntas que nos mandó la pantalla de Inicio
  const preguntasCompletas = location.state?.preguntas || [];

  // Usamos nuestro hook de lógica de juego
  const {
    preguntaActual,
    indiceActual,
    totalPreguntas,
    puntuacion,
    responder,
    juegoTerminado,
    opcionSeleccionada,
    esperandoFeedback
  } = useCuestionario(preguntasCompletas);

  // Función que se ejecuta si el tiempo llega a 0 (equivale a responder incorrectamente)
  const manejarTiempoAgotado = useCallback(() => {
    responder(null, 0);
  }, [responder]);

  // Usamos nuestro hook de temporizador (30 segundos)
  const { tiempo, reiniciarTiempo } = useContador(30, esperandoFeedback, manejarTiempoAgotado);
  // Función para salir del juego y volver al inicio
  const salirDelJuego = () => {
    const confirmar = window.confirm("¿Estás seguro de que quieres abandonar la partida? Perderás los puntos acumulados.");
    if (confirmar) {
      navigate('/');
    }
  };
  // Cada vez que cambiamos de pregunta, reiniciamos el reloj a 30
  useEffect(() => {
    reiniciarTiempo();
  }, [indiceActual]);

  // Si el juego terminó, navegamos automáticamente a la pantalla de Resultados
  useEffect(() => {
    if (juegoTerminado) {
      navigate('/resultado', { state: { puntuacion } });
    }
  }, [juegoTerminado, navigate, puntuacion]);

  // Si el usuario entró directo por URL sin pasar por Inicio, lo devolvemos
  if (!preguntasCompletas.length) {
    return (
      <div className="pantalla-cuestionario">
        <h2>No hay preguntas cargadas</h2>
        <button onClick={() => navigate('/')}>Volver al Inicio</button>
      </div>
    );
  }

  // Mientras carga la primera pregunta, mostramos un texto
  if (!preguntaActual) return <div>Preparando preguntas...</div>;

  return (
    <div className="pantalla-cuestionario">
      <header className="cabecera-juego">
        <span>Pregunta: {indiceActual + 1} / {totalPreguntas}</span>
        <span>Puntos: {puntuacion}</span>
        <span style={{ color: tiempo <= 5 ? 'var(--incorrect)' : 'inherit' }}>
          Tiempo: {tiempo}s
        </span>
        <button 
          onClick={salirDelJuego} 
          style={{ 
            backgroundColor: 'var(--incorrect)', 
            padding: '8px 15px', 
            margin: '0', 
            fontSize: '0.9rem' 
          }}
        >
          Salir ✖
        </button>
      </header>

      <main className="tarjeta-pregunta">
        <h2>{preguntaActual.pregunta}</h2>
        
        <div className="contenedor-opciones">
          {preguntaActual.opciones.map((opcion, index) => {
            // Lógica visual para pintar de verde o rojo según la respuesta
            let claseOpcion = '';
            if (esperandoFeedback) {
              if (opcion === preguntaActual.respuestaCorrecta) {
                claseOpcion = 'correcta'; // Verde
              } else if (opcion === opcionSeleccionada) {
                claseOpcion = 'incorrecta'; // Rojo
              }
            }

            return (
              <button
                key={index}
                className={`boton-opcion ${claseOpcion}`}
                onClick={() => responder(opcion, tiempo)}
                disabled={esperandoFeedback}
                style={{
                  backgroundColor: claseOpcion === 'correcta' ? 'lightgreen' : claseOpcion === 'incorrecta' ? 'salmon' : '',
                  margin: '5px',
                  padding: '10px',
                  display: 'block',
                  width: '100%',
                  cursor: esperandoFeedback ? 'not-allowed' : 'pointer'
                }}
              >
                {opcion}
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}