import { useState } from "react";

export default function Pacientes() {
  const [nome, setNome] = useState("");
  const [idade, setIdade] = useState("");
  const [cpf, setCpf] = useState("");
  const [pacientes, setPacientes] = useState([]);

  const adicionarPaciente = () => {
    if (!nome || !idade || !cpf) return;
    const novoPaciente = { id: Date.now(), nome, idade, cpf };
    setPacientes([...pacientes, novoPaciente]);
    setNome(""); setIdade(""); setCpf("");
  };

  return (
    <div className="page-container">
      <h1>👩‍⚕️ Pacientes</h1>

      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
        <input placeholder="Idade" type="number" value={idade} onChange={e => setIdade(e.target.value)} />
        <input placeholder="CPF" value={cpf} onChange={e => setCpf(e.target.value)} />
        <button onClick={adicionarPaciente}>Adicionar</button>
      </div>

      <ul>
        {pacientes.map(p => (
          <li key={p.id}>{p.nome} - {p.idade} anos - {p.cpf}</li>
        ))}
      </ul>
    </div>
  );
}
