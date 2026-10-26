// Archivo para manejar el almacenamiento de puntuaciones en localStorage

export const guardarPuntuacion = (nombre, puntuacion) => {
  // Traemos el ranking actual o un array vacío si es la primera vez
  const rankingActual = JSON.parse(localStorage.getItem('rankingQuiz')) || [];
  
  // Añadimos la nueva jugada
  rankingActual.push({ nombre, puntuacion });
  
  // Ordenamos de mayor a menor puntuación
  rankingActual.sort((a, b) => b.puntuacion - a.puntuacion);
  
  // Nos quedamos solo con los 10 primeros
  const top10 = rankingActual.slice(0, 10);
  
  // Guardamos de nuevo en la memoria
  localStorage.setItem('rankingQuiz', JSON.stringify(top10));
};

export const obtenerRanking = () => {
  return JSON.parse(localStorage.getItem('rankingQuiz')) || [];
};