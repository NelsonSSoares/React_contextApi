import { Nome } from "../nome"
interface AlunosProps {
    nome: string
    changeName: (nome: string) => void
}
export function Alunos({nome, changeName}: AlunosProps) {
  return (
    <div>
      <h3>Quantidade de alunos</h3><br /><hr />
        <Nome nome={nome} changeName={changeName} />
    </div>
  )
}