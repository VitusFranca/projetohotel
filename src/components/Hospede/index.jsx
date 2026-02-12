import { useState } from 'react'

const index = ({ paraFormModal }) => {

    const [hospedes,  setHospede] = useState([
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
    ])

  return (
    <div className='sidebar'>
        <button className="close" onClick={() => paraFormModal(false)}>X</button>
        <p>Nome completo:</p>
        <input type="text" placeholder='nome do hospede'/>
        <p>CPF:</p>
        <input type="text" placeholder='Cpf do hospede'/>
        <p>RG:</p>
        <input type="text" placeholder='RG do hospede' />
        <p>Telefone:</p>
        <input type="text" placeholder='Telefone' />
        <p>Email:</p>
        <input type="email" placeholder='email'/>
        <p>data de entrada</p>
        <input type="date"/>
        <p>data de saida</p>
        <input type="date" />
        <button>Criar Hospede</button>
    </div>
    /* <div className='hospede'>
        <p>Hospede</p>
        {hospedes.map((hospede) => (    
        <div className='cliente'>    
        <p>Nome: {hospede.nome}|</p>
        <p>telefone: {hospede.telefone}</p>
        </div>
        ))}
    </div> */
  )
}

export default index