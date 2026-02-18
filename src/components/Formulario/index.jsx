import { useState } from 'react';



const index = ({paraAddQuarto}) => {

  const [numero, setNumero] = useState("");
  const [tipo, setTipo] = useState("");
  const [andar, setAndar] = useState("");
  const [diaria, setDiaria] = useState("");
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);
  

  function adicionarItem() {
  setItems([...items, item])
  setItem('')
  }

  function handleSubmit(e) {
    e.preventDefault();

    if(!numero.trim()) {
      alert("informe o numero do Quarto");
      return;
    }
    if(!diaria.trim()) {
      alert("informe o preço da diaria");
      return;
    }
    if(!tipo.trim()) {
      alert("informe o tipo do quarto");
      return;
    }
    if(!andar.trim()) {
      alert("informe o andar do quarto");
      return;
    }

    const novoQuarto = {
      numero,
      tipo,
      andar,
      ocupado: false,
      diaria,
      items,
      hospede: []
    };

    paraAddQuarto(novoQuarto);

    setNumero("");
    setTipo("");
    setAndar("");
    setDiaria("");
    setItem("");
    setItems([]);
  }
  



  return (
    <div className='formulario-quarto'>
        <form onSubmit={handleSubmit}>
            <input 
              type='number' 
              value={numero}
              placeholder='Numero do quarto' 
              className='numero-quarto'
              onChange={(e) => setNumero(e.target.value)}>
            </input>
            <select value={tipo}className='tipo-quarto' onChange={(e) => setTipo(e.target.value)}>
                <option value="">Tipo do quarto</option>
                <option value="Solteiro">Solteiro</option>
                <option value="Casal">Casal</option>
                <option value="Suíte">Suíte</option>
            </select>
            <input 
              type='number' 
              value={andar}
              placeholder='Andar do quarto' 
              className='andar-quarto'
              onChange={(e) => setAndar(e.target.value)}>
            </input>
            <input 
              type='number' 
              value={diaria}
              placeholder='Preço da diaria' 
              className='diaria-quarto'
              onChange={(e) => setDiaria(e.target.value)}>
            </input>
            <input 
              type='text' 
              value={item}
              placeholder='Adicione itens do quarto' 
              className='item-quarto'
              onChange={(e) => setItem(e.target.value)}>
            </input>
            <button type='button' className='botao-adicionar' onClick={adicionarItem}>Adicionar</button>
            <p className='item-adicionado'>
              itens adicionados: 
              {items.map((item) => <li>{item}</li>)}
            </p>
            <button className='botao-criar'>Criar Quartos</button>
        </form>
    </div>
  )
}

export default index