import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Pacientes from "./pages/Pacientes";
import Medicos from "./pages/Medicos";
import Consultas from "./pages/Consultas";
import './App.css';

export default function App() {
  return (
    <Router>
      <nav style={{
        display: "flex", gap: "1rem", padding: "1rem",
        justifyContent: "center", background: "#f0f0f0"
      }}>
        <Link to="/">🏠 Home</Link>
        <Link to="/pacientes">👩‍⚕️ Pacientes</Link>
        <Link to="/medicos">👨‍⚕️ Médicos</Link>
        <Link to="/consultas">📅 Consultas</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h1 style={{ textAlign: "center", marginTop: "2rem" }}>🏥 Bem-vindo ao Consultório Médico</h1>} />
        <Route path="/pacientes" element={<Pacientes />} />
        <Route path="/medicos" element={<Medicos />} />
        <Route path="/consultas" element={<Consultas />} />
      </Routes>
    </Router>
  );
}
