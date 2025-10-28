const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "seuSegredoAqui"; // troque para algo seguro

// cadastro
router.post("/register", async (req, res) => {
  const { nome, email, senha } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(senha, 10);
    const user = new User({ nome, email, senha: hashedPassword });
    await user.save();
    res.json({ success: true, message: "Usuário criado!" });
  } catch (err) {
    res.status(400).json({ success: false, message: "Erro ao criar usuário", err });
  }
});

// login
router.post("/login", async (req, res) => {
  const { email, senha } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ success: false, message: "Usuário não encontrado" });

    const isMatch = await bcrypt.compare(senha, user.senha);
    if (!isMatch) return res.status(400).json({ success: false, message: "Senha incorreta" });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: "1d" });
    res.json({ success: true, token, nome: user.nome, email: user.email });
  } catch (err) {
    res.status(500).json({ success: false, message: "Erro no login", err });
  }
});

module.exports = router;
