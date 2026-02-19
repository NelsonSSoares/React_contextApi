interface NomeProps {
    nome: string,
    changeName: (nome: string) => void
}

export function Nome({nome, changeName}: NomeProps) {
  return (
    <div>
      <strong>Aluno: {nome}</strong><br /><hr />
      <button onClick={() => changeName("Maria")}>Trocar nome</button>
    </div>
  )
}