import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { guardarPuntuacion } from '../utilidades/almacenamiento';
// Pantalla de resultado final del cuestionario
export default function Resultado() {
  const location = useLocation();
  const navigate = useNavigate();
  const [nombre, setNombre] = useState('');

  const puntuacion = location.state?.puntuacion || 0;

  const manejarGuardado = (e) => {
    e.preventDefault();
    if (nombre.trim() === '') return; 

    guardarPuntuacion(nombre, puntuacion);
    navigate('/ranking');
  };

  return (
    <div className="pantalla-resultado">
      <h2>¡Cuestionario Finalizado!</h2>
      <p>Has conseguido: <strong>{puntuacion} puntos</strong></p>

      <form onSubmit={manejarGuardado}>
        <label htmlFor="nombre">Introduce tu nombre para guardar la puntuación:</label>
        <br />
        <input 
          type="text" 
          id="nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Tu nombre aquí..."
          autoComplete="off"
          required
        />
        <br /><br />
        <button type="submit">Guardar y ver Ranking</button>
      </form>
    </div>
  );
}