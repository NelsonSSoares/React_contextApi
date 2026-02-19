import { useState } from "react";
import "./App.css";
import { Alunos } from "./components/alunos";

function App() {
  const [nome, setNome] = useState("Nelson");
  return (
  <div>
    <h1>Escola Dev</h1><br /><hr />
    <Alunos nome={nome} changeName={(nome:string) => setNome(nome)} />
  </div>
  )
}

export default App;
 