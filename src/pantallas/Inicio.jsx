import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import preguntasPorDefecto from '../datos/preguntas.json';
// Pantalla inicio
export default function Inicio() {
  const navigate = useNavigate();
  
  // Función que carga las preguntas desde localStorage o usa las de por defecto si no hay nada guardado
  const cargarPreguntasIniciales = () => {
    const preguntasGuardadas = localStorage.getItem('preguntasQuiz');
    return preguntasGuardadas ? JSON.parse(preguntasGuardadas) : preguntasPorDefecto;
  };

  const [preguntas, setPreguntas] = useState(cargarPreguntasIniciales);
  const [tematicas, setTematicas] = useState([]);
  const [tematicaElegida, setTematicaElegida] = useState('random');
// Cada vez que las preguntas cambian, actualizamos la lista de temáticas únicas
  useEffect(() => {
    const tematicasUnicas = [...new Set(preguntas.map(p => p.tematica || 'General'))];
    setTematicas(tematicasUnicas);
  }, [preguntas]);
// Función que maneja la carga de un archivo JSON con preguntas
  const manejarArchivo = (e) => {
    const archivo = e.target.files[0];
    if (!archivo) return;

    const lector = new FileReader();
    lector.onload = (evento) => {
      try {
        const datosParseados = JSON.parse(evento.target.result);
        
        // Unimos las preguntas que ya teníamos con las nuevas que llegan del archivo
        const nuevasPreguntas = [...preguntas, ...datosParseados];
        
        setPreguntas(nuevasPreguntas); // Actualizamos el estado con las nuevas preguntas
        localStorage.setItem('preguntasQuiz', JSON.stringify(nuevasPreguntas)); //  guardamos en localStorage
        setTematicaElegida('random');
        
        alert(`¡Éxito! Se agregaron ${datosParseados.length} preguntas nuevas. Ahora tienes ${nuevasPreguntas.length} en total.`);
      } catch (error) {
        alert("El archivo no tiene un formato JSON válido.");
      }
    };
    lector.readAsText(archivo);
  };
// Función que restaura las preguntas a las de por defecto y limpia el localStorage
  const restaurarPorDefecto = () => {
    localStorage.removeItem('preguntasQuiz');
    setPreguntas(preguntasPorDefecto);
    setTematicaElegida('random');
  };
// Función que inicia el juego, filtrando las preguntas según la temática elegida
  const comenzarJuego = () => {
    let preguntasFiltradas = preguntas;

    if (tematicaElegida !== 'random') {
      preguntasFiltradas = preguntas.filter(p => (p.tematica || 'General') === tematicaElegida);
    }

    if (preguntasFiltradas.length < 10) {
      alert(`No hay suficientes preguntas. Hay ${preguntasFiltradas.length} y necesitas al menos 10.`);
      return;
    }

    navigate('/cuestionario', { state: { preguntas: preguntasFiltradas } });
  };

  return (
    <div className="pantalla-inicio">
      <h1>Preguntaneitor 3000 ⏱️</h1>
      
      <div className="opciones-juego">
        <p>Preguntas listas para jugar: <strong>{preguntas.length}</strong></p>
        
        <label htmlFor="selector-tematica">Elige una temática: </label>
        <select 
          id="selector-tematica"
          value={tematicaElegida} 
          onChange={(e) => setTematicaElegida(e.target.value)}
        >
          <option value="random">Todas (Mezcladas)</option>
          {tematicas.map(tema => (
            <option key={tema} value={tema}>{tema}</option>
          ))}
        </select>

        <br /><br />
        <button onClick={comenzarJuego}>Comenzar Juego</button>
      </div>

      <hr style={{ margin: '20px 0' }} />

      <div className="carga-archivo">
        <p>¿Quieres usar tus propias preguntas?</p>
        <input type="file" accept=".json" onChange={manejarArchivo} />
        
        {/* Solo mostramos el botón de restaurar si hay datos guardados en memoria */}
        {localStorage.getItem('preguntasQuiz') && (
          <button onClick={restaurarPorDefecto} style={{ marginTop: '10px', display: 'block' }}>
            Restaurar preguntas originales
          </button>
        )}
      </div>

      <br />
      <button onClick={() => navigate('/ranking')}>Ver Ranking Histórico</button>
    </div>
  );
}