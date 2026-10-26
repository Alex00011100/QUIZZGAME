import { useState, useEffect } from 'react';
// Función contador
export const useContador = (segundosIniciales, enPausa, alTerminarTiempo) => {
  const [tiempo, setTiempo] = useState(segundosIniciales);

  useEffect(() => {
    // Si está en pausa (ej. mostrando feedback) o el tiempo llegó a 0, no hacemos nada
    if (enPausa || tiempo <= 0) return;

    const timer = setInterval(() => {
      setTiempo((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          alTerminarTiempo(); // Avisamos que el tiempo se acabó
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [enPausa, tiempo, alTerminarTiempo]);

  const reiniciarTiempo = () => setTiempo(segundosIniciales);

  return { tiempo, reiniciarTiempo };
};