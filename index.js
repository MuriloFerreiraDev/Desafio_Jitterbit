const express = require("express");
const dotenv = require("dotenv");
const orderRoutes = require("./src/routes/orderRoutes");
const authRoutes = require("./src/routes/authRoutes");
const setupSwagger = require("./src/config/swagger");

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Swagger
setupSwagger(app);

// Rotas
app.use("/auth", authRoutes);
app.use("/order", orderRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
