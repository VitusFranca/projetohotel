import { useState } from 'react';
import './App.css';

import Quartos from './components/Quartos';
import Formulario from './components/Formulario';


function App() {
  const [quartos, setQuartos] = useState([
    {
      numero: 101,
      tipo: "Solteiro",
      andar: 1,
      ocupado: false,
      precoPorNoite: 120,
      itens: ["Cama", "Ventilador", "TV"]
    },
    {
      numero: 204,
      tipo: "Casal",
      andar: 2,
      ocupado: true,
      precoPorNoite: 180,
      itens: ["Cama", "TV", "Ar-condicionado", "Wi-Fi"]
    },
    {
      numero: 307,
      tipo: "Suíte",
      andar: 3,
      ocupado: false,
      precoPorNoite: 260,
      itens: ["Cama King", "TV", "Ar-condicionado", "Wi-Fi", "Banheira"]
    }
  ])

  return (
   <div>
    <h1>Hotel</h1>
    <Quartos paraQuartos={quartos}/>
    <Formulario/>
   </div>
  )
}

export default App
