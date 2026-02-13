import { useState } from 'react'

const index = ({ paraFormModal, numeroQuarto, handleHospede }) => {


    const [nome, setNome] = useState("");
    const [cpf, setCpf] = useState("");
    const [rg, setRg] = useState("");
    const [telefone, setTelefone] = useState("");
    const [email, setEmail] = useState("");
    const [dataEntrada, setDataEntrada] = useState("");
    const [dataSaida, setDataSaida] = useState("");
    const [acompanhantes, setAcompanhantes] = useState("");
    
    function handleSubmit(e) {
      e.preventDefault();

      const hospede = {
        nome,
        cpf,
        rg,
        telefone,
        email,
        dataEntrada,
        dataSaida,
        acompanhantes
      }
      handleHospede(hospede)

      setNome('');
      setCpf('');
      setRg('');
      setTelefone('');
      setEmail('');
      setDataEntrada('');
      setDataSaida('');
      setAcompanhantes('');

    }

    /*const [hospedes,  setHospede] = useState([
        {
        nome: "Sara",
        cpf: "07545665399",
        rg: "123456789",
        telefone: "11999999999",
        email: "sara@email.com",
        dataEntrada: new Date("14/02/2026"),
        dataSaida: new Date("17/02/2026"),
        acompanhantes: 1,
        }
    ])*/

  return (
    <div>
      <form className='sidebar' onSubmit={handleSubmit}>
        <button className="close" onClick={() => paraFormModal(false)}>X</button>
        <p>Quarto: {numeroQuarto}</p>
        <p>Nome completo:</p>
        <input 
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)} 
          placeholder='nome do hospede'/>
        <p>CPF:</p>
        <input 
          type="text" 
          onChange={(e) => setCpf(e.target.value)} 
          value={cpf}
          placeholder='Cpf do hospede'/>
        <p>RG:</p>
        <input 
          type="text" 
          onChange={(e) => setRg(e.target.value)} 
          value={rg}
          placeholder='RG do hospede' />
        <p>Telefone:</p>
        <input 
          type="text" 
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)} 
          placeholder='Telefone' />
        <p>Email:</p>
        <input 
          type="email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)} 
          placeholder='email'/>
        <p>data de entrada</p>
        <input 
          type="date" 
          value={dataEntrada}
          onChange={(e) => setDataEntrada(e.target.value)}/>
        <p>data de saida</p>
        <input 
          type="date" 
          value={dataSaida}
          onChange={(e) => setDataSaida(e.target.value)} />
        <p>Numero de acompanhantes</p>
        <input 
          type='number' 
          value={acompanhantes}
          onChange={(e) => setAcompanhantes(e.target.value)} />
        <button>Criar Hospede</button>
      </form>
    </div>
  )
}

export default index