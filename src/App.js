import { useState } from "react";
import PainelDeUsuario from "./components/PainelDeUsuario";



export default function App(){
  const [estaLogado, setEstaLogado] = useState(false);
  //Função que chama o setEstadoLogado
  function mudaEstado(estado){
    setEstaLogado(estado);
  }

  return (
    <PainelDeUsuario estaLogado={estaLogado} mudaEstado={mudaEstado}/>
  )
}