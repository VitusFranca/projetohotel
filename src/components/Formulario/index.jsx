import {React, useState} from 'react';



const index = () => {

  const [numero, setNumero] = useState("");
  const [tipo, setTipo] = useState("");
  const [andar, setAndar] = useState("");
  const [diaria, setDiaria] = useState("");
  const [item, setItem] = useState("");
  const [items, setItems] = useState([]);

  function adicionarItem() {
  setItems([...items, item])
  }

  



  return (
    <div>
        <form>
            <input type='number' placeholder='Numero do quarto' onChange={(e) => setNumero(e.target.value)}></input>
            <select onChange={(e) => setTipo(e.target.value)}>
                <option value="Solteiro">Solteiro</option>
                <option value="Casal">Casal</option>
                <option value="Suíte">Suíte</option>
            </select>
            <input type='number' placeholder='Andar do quarto' onChange={(e) => setAndar(e.target.value)}></input>
            <input type='number' placeholder='Preço da diaria' onChange={(e) => setDiaria(e.target.value)}></input>
            <input type='text' placeholder='Adicione itens do quarto' onChange={(e) => setItem(e.target.value)}></input>
            <button type='button' onClick={adicionarItem}>Adicionar</button>
            <p>items adicionados: {items.map((item) => <li>{item}</li>)}</p>
            <button>Criar Quartos</button>
        </form>
    </div>
  )
}

export default index