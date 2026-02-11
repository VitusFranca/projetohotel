import { useState } from 'react'



const index = ( {paraQuartos, paraExcluirQuarto, paraFormModal} ) => {


  return (
    <div className='conteiner'>
        {paraQuartos.map((quarto) => (
            <div key={quarto.numero} className='quartos'>
                <h3>Quarto: {quarto.numero}</h3>
                <p>Tipo: {quarto.tipo}</p>
                <p>Andar: {quarto.andar}</p>
                <p>diaria: R${quarto.diaria}</p>
                <p>Items:</p>
                <ul className='list-itens'>
                    {quarto.items.map((item, index) => (
                        <li key={index}>{item}|</li>
                    ))}
                </ul>
                <p>{quarto.ocupado ? "Ocupado" : "Vago"}</p>
                <button onClick={ () => paraExcluirQuarto(quarto.numero)}>excluir quarto</button>
                <button onClick={() => paraFormModal(true)}>Adicionar hospede</button>
            </div>
        ))}
    </div>
  )
}

export default index