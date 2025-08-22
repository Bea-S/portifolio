const express = require("express");
const app = express();
const swaggerDocs = require("../swagger");
const loginRoutes = require("./routes/login");

app.use(express.json());

// Rotas
app.use("/", loginRoutes);

// Swagger
swaggerDocs(app);

// Start
app.listen(3001, () => {
  console.log("🚀 Servidor rodando em http://localhost:3001");
  console.log("📑 Swagger em http://localhost:3001/api-docs");
});
