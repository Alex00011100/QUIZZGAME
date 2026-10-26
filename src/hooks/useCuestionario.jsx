import { useState, useEffect } from 'react';
import { mezclarArray } from '../utilidades/aleatoriedad';
// LOGICA PARA EL CUESTIONARIO: manejo de preguntas, puntaje, avance y finalización del juego
export const useCuestionario = (preguntasCompletas) => {
  const [preguntas, setPreguntas] = useState([]); // preguntas que se usarán en la partida (mezcladas y limitadas a 10)
  const [indiceActual, setIndiceActual] = useState(0); // índice de la pregunta actual
  const [puntuacion, setPuntuacion] = useState(0); // puntaje acumulado por el usuario
  const [juegoTerminado, setJuegoTerminado] = useState(false); // indica si el juego ha terminado (todas las preguntas respondidas)
  
  // Guardamos qué respondió el usuario para mostrar el feedback visual (verde/rojo)
  const [opcionSeleccionada, setOpcionSeleccionada] = useState(null);

  useEffect(() => {
    if (!preguntasCompletas || preguntasCompletas.length === 0) return;

    // 1. Mezclamos todas las preguntas disponibles y cortamos las primeras 10
    const seleccionadas = mezclarArray(preguntasCompletas).slice(0, 10);
    
    // 2. Mezclamos las opciones dentro de cada pregunta para que la correcta cambie de lugar
    const preguntasConOpcionesMezcladas = seleccionadas.map(p => ({
        ...p,
        opciones: mezclarArray(p.opciones)
    }));

    setPreguntas(preguntasConOpcionesMezcladas);
  }, [preguntasCompletas]);

  const preguntaActual = preguntas[indiceActual];

  const responder = (respuesta, tiempoRestante) => {
    // Si ya hay una opción seleccionada, evitamos que el usuario haga doble clic
    if (opcionSeleccionada) return; 

    setOpcionSeleccionada(respuesta);
    
    const esCorrecta = respuesta === preguntaActual.respuestaCorrecta;
    
    // El puntaje es igual a los segundos restantes (si es incorrecta o tiempo 0, suma 0)
    if (esCorrecta && tiempoRestante > 0) {
      setPuntuacion(prev => prev + tiempoRestante);
    }

    // Esperamos 2 segundos para dar feedback visual antes de pasar a la siguiente
    setTimeout(() => {
      setOpcionSeleccionada(null);
      
      if (indiceActual + 1 < preguntas.length) {
        setIndiceActual(prev => prev + 1);
      } else {
        setJuegoTerminado(true);
      }
    }, 2000);
  };

  return {
    preguntaActual,
    indiceActual,
    totalPreguntas: preguntas.length,
    puntuacion,
    responder,
    juegoTerminado,
    opcionSeleccionada,
    // Devolvemos si estamos en modo "pausa de feedback" para detener el reloj visualmente
    esperandoFeedback: opcionSeleccionada !== null 
  };
};