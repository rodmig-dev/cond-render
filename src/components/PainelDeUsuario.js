import React from 'react'

const MensagemDeBoasVindas = () => {
    return <h1>Bem vindo ao Painel de Controle</h1>

}
const MensagemDeLogin = () => {
  return <p>Por favor faça o Login para continuar</p>
}

//Componente principal que usa renderização com condicional
function PainelDeUsuario({estaLogado, mudaEstado}){
    //Exemplo 01: Operador ternário
    const mensagem = estaLogado ? 'Você está logado.' : 'Você não está logado.';

    //Exemplo 02: operador &&    
    const BotaoDeLogout  = () => {
      return (estaLogado && <button onClick={() => (mudaEstado(!estaLogado))}>Sair</button>)
    }

    //Exemplo 03: componentes separados
    const renderizarConteudo = () => {
        if (estaLogado){
            return(
                <div>
                    <MensagemDeBoasVindas/>
                    <BotaoDeLogout/>
                </div>
            )
        }else{
            return (
                <div>
                    <MensagemDeLogin/>  
                    <button onClick={() => (mudaEstado(!estaLogado))}>Entrar</button>  
                </div>
            )
        }
    }
    return(
        <div>
            <h2>Renderização Condicional</h2>
            <p>{mensagem}</p>
            {renderizarConteudo()}
        </div>
    )
    
}

export default PainelDeUsuario
