import { useState } from 'react';
import './App.css';

import Quartos from './components/Quartos';
import Formulario from './components/Formulario';
import Hospede from './components/Hospede';



function App() {
  const [formAberto, setFormAberto] = useState(false);
  const [quartos, setQuartos] = useState([
    {
      numero: 101,
      tipo: "Solteiro",
      andar: 1,
      ocupado: false,
      diaria: 120,
      items: ["Cama", "Ventilador", "TV"]
    },
    {
      numero: 204,
      tipo: "Casal",
      andar: 2,
      ocupado: true,
      diaria: 180,
      items: ["Cama", "TV", "Ar-condicionado", "Wi-Fi"]
    },
    {
      numero: 307,
      tipo: "Suíte",
      andar: 3,
      ocupado: false,
      diaria: 260,
      items: ["Cama King", "TV", "Ar-condicionado", "Wi-Fi", "Banheira"]
    }
  ])

  function addQuartos(novoQuarto) {
    setQuartos([...quartos, novoQuarto])
  }

  function excluirQuarto(numeroQuarto) {
    console.log(numeroQuarto)
    setQuartos(quartos.filter(quarto => numeroQuarto !== quarto.numero))

  }

  return (
   <div>
    <h1>Hotel</h1>
    <Quartos 
      paraQuartos={quartos}
      paraExcluirQuarto={excluirQuarto}
      paraFormModal={setFormAberto}
    />
    <Formulario paraAddQuarto={addQuartos}/>
    {formAberto ? <Hospede paraFormModal={setFormAberto}/> : null}
   </div>
  )
}

export default App
