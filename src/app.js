const express = require("express");
const app = express();
const cors = require("cors");
const dotenv = require("dotenv");
const responseTime = require("response-time");
const morgan = require("morgan");
const setupSwagger = require("./swagger");
const userRoutes = require("./api/routes/patient.route");
const errorHandler = require("./api/middlewares/error.middleware");
const { postgresDB, logger } = require("./config/index");

dotenv.config();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(responseTime());
app.use(morgan("combined"));
postgresDB();

// app.get("/", (req, res) => {
//   res.send("Hello World");
//   //   res.status(200).json({ message: "Hello World" });
// });

app.use("/api", userRoutes);

app.use(errorHandler);
setupSwagger(app);

module.exports = app;
