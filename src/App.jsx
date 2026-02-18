import { useState } from 'react';
import './App.css';

import Quartos from './components/Quartos';
import Formulario from './components/Formulario';
import FormHospede from './components/FormHospede';



function App() {
  const [numeroQuarto, setNumeroQuarto] = useState(null);
  const [formAberto, setFormAberto] = useState(false);
  const [quartos, setQuartos] = useState([
    {
      numero: 101,
      tipo: "Solteiro",
      andar: 1,
      ocupado: false,
      diaria: 120,
      items: ["Cama", "Ventilador", "TV"],
      hospede: []
    },
    {
      numero: 204,
      tipo: "Casal",
      andar: 2,
      ocupado: false,
      diaria: 180,
      items: ["Cama", "TV", "Ar-condicionado", "Wi-Fi"],
      hospede: []
    },
    {
      numero: 307,
      tipo: "Suíte",
      andar: 3,
      ocupado: false,
      diaria: 260,
      items: ["Cama King", "TV", "Ar-condicionado", "Wi-Fi", "Banheira"],
      hospede: []
    }
  ])

  function addQuartos(novoQuarto) {
    setQuartos([...quartos, novoQuarto])
  }

  function excluirQuarto(numeroQuarto) {
    console.log(numeroQuarto)
     const confirmar = window.confirm(
      "Tem certeza que deseja excluir este quarto?"
    );
    if(confirmar) {
      setQuartos(quartos.filter(quarto => numeroQuarto !== quarto.numero))
    }
  }
  function handleNumeroQuarto(numeroQuarto){
    setNumeroQuarto(numeroQuarto)
  }

  function handleHospede(hospede) {
    setQuartos(
      quartos.map(quarto => 
        quarto.numero === numeroQuarto 
        ? {
            ...quarto,
            ocupado:true,
            hospede: [...quarto.hospede, hospede]
          } : quarto
      )
    );
  }
  function excluirHospede(numeroQ, cpfHospede) {
    setQuartos(
      quartos.map(quarto => 
        quarto.numero === numeroQ
        ? {
            ...quarto,
            ocupado:false,
            hospede: quarto.hospede.filter(
              h => h.cpf !== cpfHospede
            )
          } : quarto
      )
    );
  }

  return (
   <div>
    <h1>Hotel</h1>
    <Quartos 
      paraQuartos={quartos}
      excluirHospede = {excluirHospede}
      paraExcluirQuarto={excluirQuarto}
      paraFormModal={setFormAberto}
      handleNumeroQuarto={handleNumeroQuarto}
    />
    <Formulario paraAddQuarto={addQuartos}/>
    {formAberto ? <FormHospede paraFormModal={setFormAberto} numeroQuarto={numeroQuarto} handleHospede={handleHospede}/>: null}
   </div>
  )
}

export default App
