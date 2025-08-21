import { useState } from "react";

export default function Consultas() {
  const [paciente, setPaciente] = useState("");
  const [medico, setMedico] = useState("");
  const [data, setData] = useState("");
  const [consultas, setConsultas] = useState([]);

  const agendarConsulta = () => {
    if (!paciente || !medico || !data) return;
    const novaConsulta = { id: Date.now(), paciente, medico, data };
    setConsultas([...consultas, novaConsulta]);
    setPaciente(""); setMedico(""); setData("");
  };

  return (
    <div className="page-container">
      <h1>📅 Consultas</h1>

      <div style={{ marginBottom: "20px" }}>
        <input placeholder="Paciente" value={paciente} onChange={e => setPaciente(e.target.value)} />
        <input placeholder="Médico" value={medico} onChange={e => setMedico(e.target.value)} />
        <input type="datetime-local" value={data} onChange={e => setData(e.target.value)} />
        <button onClick={agendarConsulta}>Agendar</button>
      </div>

      <ul>
        {consultas.map(c => (
          <li key={c.id}>{c.paciente} com {c.medico} em {new Date(c.data).toLocaleString()}</li>
        ))}
      </ul>
    </div>
  );
}
