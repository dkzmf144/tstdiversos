const express = require("express");
const router = express.Router();
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const JWT_SECRET = "seuSegredoAqui"; // Use o mesmo segredo que no auth.js

// Middleware para verificar token
const auth = async (req, res, next) => {
  const token = req.headers["authorization"];
  if (!token) return res.status(401).json({ success: false, message: "Token necessário" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch {
    res.status(401).json({ success: false, message: "Token inválido" });
  }
};

// Pegar carrinho do usuário
router.get("/", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId);
    res.json(user.carrinho || []);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Adicionar item ao carrinho
router.post("/add", auth, async (req, res) => {
  const { produtoId, quantidade } = req.body;

  try {
    const user = await User.findById(req.userId);
    const itemIndex = user.carrinho.findIndex(item => item.produtoId.toString() === produtoId);

    if (itemIndex > -1) {
      user.carrinho[itemIndex].quantidade += quantidade;
    } else {
      user.carrinho.push({ produtoId, quantidade });
    }

    await user.save();
    res.json({ success: true, carrinho: user.carrinho });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Remover item do carrinho
router.post("/remove", auth, async (req, res) => {
  const { produtoId } = req.body;

  try {
    const user = await User.findById(req.userId);
    user.carrinho = user.carrinho.filter(item => item.produtoId.toString() !== produtoId);
    await user.save();
    res.json({ success: true, carrinho: user.carrinho });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
