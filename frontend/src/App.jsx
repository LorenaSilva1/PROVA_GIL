import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useContext } from 'react';
import { AgeContext } from './contexts/agecontext.jsx';

// Componentes dentro do arquivo para evitar erro de caminho
const Home = () => <div style={{padding: '20px'}}><h1>🏠 Página Inicial</h1><p>Prova finalizada!</p></div>;

const Sobre = () => {
  const { age, setAge } = useContext(AgeContext);
  return (
    <div style={{padding: '20px'}}>
      <h1>ℹ️ Sobre</h1>
      <p>Idade: <strong>{age}</strong></p>
      <button onClick={() => setAge(age + 1)}>Aumentar</button>
    </div>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ padding: '20px', background: '#eee', display: 'flex', gap: '15px' }}>
        <Link to="/">Home</Link>
        <Link to="/sobre">Sobre</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
      </Routes>
    </BrowserRouter>
  );
}