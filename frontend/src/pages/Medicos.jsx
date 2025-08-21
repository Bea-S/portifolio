import { useState } from "react";

export default function Medicos() {
  const [nome, setNome] = useState("");
  const [especialidade, setEspecialidade] = useState("");
  const [medicos, setMedicos] = useState([]);

  const adicionarMedico = () => {
    if (!nome || !especialidade) return;
    const novoMedico = { id: Date.now(), nome, especialidade };
    setMedicos([...medicos, novoMedico]);
    setNome(""); setEspecialidade("");
  };

  return (
    <div className="page-container">
      <h1>👨‍⚕️ Médicos</h1>

      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Nome" value={nome} onChange={e => setNome(e.target.value)} />
        <input placeholder="Especialidade" value={especialidade} onChange={e => setEspecialidade(e.target.value)} />
        <button onClick={adicionarMedico}>Adicionar</button>
      </div>

      <ul>
        {medicos.map(m => (
          <li key={m.id}>{m.nome} - {m.especialidade}</li>
        ))}
      </ul>
    </div>
  );
}
