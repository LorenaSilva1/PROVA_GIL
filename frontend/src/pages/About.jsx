import { useContext } from 'react';
import { AgeContext } from '../contexts/AgeContext';

export function About() {
  const { age, setAge } = useContext(AgeContext);

  return (
    <div style={{ padding: '20px' }}>
      <h2>Página Sobre (About)</h2>
      <p>Idade atual: <strong>{age}</strong></p>
      
      <label>Alterar Idade: </label>
      <input 
        type="number" 
        value={age} 
        onChange={(e) => setAge(e.target.value)} 
      />
    </div>
  );
}