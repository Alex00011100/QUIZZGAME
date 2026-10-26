import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Inicio from './pantallas/Inicio';
import Cuestionario from './pantallas/Cuestionario';
import Resultado from './pantallas/Resultado';
import Ranking from './pantallas/Ranking';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <main className="contenedor-app">
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/cuestionario" element={<Cuestionario />} />
          <Route path="/resultado" element={<Resultado />} />
          <Route path="/ranking" element={<Ranking />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}