import { useState } from 'react'



const index = ( {paraQuartos, paraExcluirQuarto, paraFormModal, handleNumeroQuarto, excluirHospede} ) => {

    const [hospedeSelecionado, setHospedeSelecionado] = useState(null)
    const [infoOpen, setInfoOpen] = useState(false)
    function calcDias(dataEntrada, dataSaida){
        const entrada = dataEntrada
        const saida = dataSaida

        const dias = saida - entrada
        return dias / (1000 * 60 * 60 * 24)
    }
  return (
    <div className='conteiner'>
        {paraQuartos.map((quarto) => (
            <div key={quarto.numero} className='quartos'>
                <h3>Quarto: {quarto.numero}</h3>
                <p>Tipo: {quarto.tipo}</p>
                <p>Andar: {quarto.andar}</p>
                <p>Diária: R${quarto.diaria}</p>
                <p>Itens:</p>
                <ul className='list-itens'>
                    {quarto.items.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
                {quarto.hospede.map((hosp) => (
                    <div key={hosp.cpf}>
                        <p className='hospede-nome'>
                            Hospede: {hosp.nome}<button onClick={() => setHospedeSelecionado(hosp.cpf)}>info hospede</button>
                            <button onClick={() => excluirHospede(quarto.numero, hosp.cpf)}>x</button>
                        </p>
                        {hospedeSelecionado === hosp.cpf ? <div className='sidemid'>
                            <ul>
                                <button className='info-close' onClick={() => setHospedeSelecionado(null)}>X</button>   
                                <li>Nome: {hosp.nome}</li>
                                <li>CPF: {hosp.cpf}</li>
                                <li>RG: {hosp.rg}</li>
                                <li>Telefone: {hosp.telefone}</li>
                                <li>Email: {hosp.email}</li>
                                <li>Data Entrada: {hosp.dataEntrada}</li>
                                <li>Data Saida: {hosp.dataSaida}</li>
                                <li>Dias Hospedado: {calcDias(hosp.dataEntrada, hosp.dataSaida)} </li>
                                <li>Acompanhante: {hosp.acompanhantes}</li>
                            </ul>
                    </div> : null}
                    
                </div>))}
                <p>{quarto.ocupado ? "Ocupado" : "Vago"}</p>
                <button onClick={ () => paraExcluirQuarto(quarto.numero)}>Excluir Quarto</button>
                <button 
                onClick={() => {
                    paraFormModal(true);
                    handleNumeroQuarto(quarto.numero);
                    }
                }>Adicionar Hospede</button>
            </div>
        ))}
    </div>
  )
}

export default index