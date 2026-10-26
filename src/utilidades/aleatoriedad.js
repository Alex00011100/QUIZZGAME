// Función para mezclar un array de manera aleatoria
export const mezclarArray = (array) => {
  return [...array].sort(() => Math.random() - 0.5);
};