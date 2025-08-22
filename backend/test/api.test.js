
const chai = require("chai");
const chaiHttp = require("chai-http");
const server = "http://localhost:5000"; // servidor rodando
const expect = chai.expect;

chai.use(chaiHttp);

describe("API Consultório Médico", () => {

  let pacienteId, medicoId, consultaId;

  // Teste para criar paciente
  it("POST /pacientes - deve criar um paciente", (done) => {
    chai.request(server)
      .post("/pacientes")
      .send({ nome: "João", idade: 30, cpf: "12345678900" })
      .end((err, res) => {
        expect(res).to.have.status(200);
        expect(res.body).to.have.property("_id");
        pacienteId = res.body._id;
        done();
      });
  });

  // Teste para listar pacientes
  it("GET /pacientes - deve listar pacientes", (done) => {
    chai.request(server)
      .get("/pacientes")
      .end((err, res) => {
        expect(res).to.have.status(200);
        expect(res.body).to.be.an("array");
        done();
      });
  });

  // Teste para criar médico
  it("POST /medicos - deve criar um médico", (done) => {
    chai.request(server)
      .post("/medicos")
      .send({ nome: "Dra. Ana", especialidade: "Cardiologia", crm: "12345" })
      .end((err, res) => {
        expect(res).to.have.status(200);
        expect(res.body).to.have.property("_id");
        medicoId = res.body._id;
        done();
      });
  });

  // Teste para criar consulta
  it("POST /consultas - deve criar uma consulta", (done) => {
    chai.request(server)
      .post("/consultas")
      .send({ paciente: pacienteId, medico: medicoId, data: "2025-08-21T14:00:00Z" })
      .end((err, res) => {
        expect(res).to.have.status(200);
        expect(res.body).to.have.property("_id");
        consultaId = res.body._id;
        done();
      });
  });

  // Teste para listar consultas
  it("GET /consultas - deve listar consultas", (done) => {
    chai.request(server)
      .get("/consultas")
      .end((err, res) => {
        expect(res).to.have.status(200);
        expect(res.body).to.be.an("array");
        done();
      });
  });

});

