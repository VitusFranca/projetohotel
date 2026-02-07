import React from 'react'

const index = ( {paraQuartos} ) => {
  return (
    <div className='conteiner'>
        {paraQuartos.map((quarto) => (
            <div key={quarto.numero} className='quartos'>
                <h3>Quarto: {quarto.numero}</h3>
                <p>Tipo: {quarto.tipo}</p>
                <p>Andar: {quarto.andar}</p>
                <p>diaria: R${quarto.precoPorNoite}</p>
                <p>Itens:</p>
                <ul className='list-itens'>
                    {quarto.itens.map((item, index) => (
                        <li key={index}>{item}|</li>
                    ))}
                </ul>
                <p>{quarto.ocupado ? "Ocupado" : "Vago"}</p>
            </div>
        ))}
    </div>
  )
}

export default index