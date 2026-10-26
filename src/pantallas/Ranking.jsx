import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { obtenerRanking } from '../utilidades/almacenamiento';
// Pantalla ranking
export default function Ranking() {
  const navigate = useNavigate();
  const [ranking, setRanking] = useState([]);

  useEffect(() => {
    setRanking(obtenerRanking());
  }, []);

  return (
    <div className="pantalla-ranking">
      <h2>Top 10 - Ranking Histórico 🏆</h2>
      {/* Mostramos el ranking o un mensaje si está vacío */}
      {ranking.length === 0 ? (
        <p>Aún no hay puntuaciones guardadas. ¡Sé el primero!</p>
      ) : (
        <ol style={{ textAlign: 'left', maxWidth: '300px', margin: '0 auto' }}>
          {ranking.map((item, index) => (
            <li key={index} style={{ padding: '5px 0' }}>
              <strong>{item.nombre}</strong> - {item.puntuacion} pts
            </li>
          ))}
        </ol>
      )}

      <br />
      <button onClick={() => navigate('/')}>Volver al Inicio</button>
    </div>
  );
}