// swagger.js
const swaggerJsdoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

// Basic Swagger configuration
const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "My Express API", // API Title
      version: "1.0.0", // API Version
      description: "API documentation for My Express API",
    },
    servers: [
      {
        url: process.env.API_BASE_URL || "http://localhost:8989/api/", // Your API server
      },
    ],
  },
  apis: ["./src/api/routes/*.js"], // Path to your API route files
};

const specs = swaggerJsdoc(options);

function setupSwagger(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(specs));
  console.log("Swagger docs available at http://localhost:8989/api-docs");
}

module.exports = setupSwagger;
