const jwt = require("jsonwebtoken");
require("dotenv").config();

// Usuário fixo para demonstração
const USER = {
  username: "admin",
  password: "admin123",
};

const login = (req, res) => {
  const { username, password } = req.body;

  if (username !== USER.username || password !== USER.password) {
    return res.status(401).json({ error: "Usuário ou senha inválidos." });
  }

  const token = jwt.sign({ username }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });

  res.status(200).json({
    message: "Login realizado com sucesso!",
    token,
  });
};

module.exports = { login };
