// swagger.js
const swaggerJsDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Login - Portfólio",
      version: "1.0.0",
      description: "Documentação da API de login com Swagger",
    },
    servers: [{ url: "http://localhost:3001/api-docs/" }],
  },
  apis: ["./src/routes/*.js"], // Ajuste se suas rotas estiverem em outro lugar
};

const swaggerSpec = swaggerJsDoc(options);

function swaggerDocs(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

module.exports = swaggerDocs;
