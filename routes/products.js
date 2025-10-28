const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Listar todos os produtos
router.get("/", async (req, res) => {
  try {
    const produtos = await Product.find();
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Criar produto (opcional, para teste)
router.post("/add", async (req, res) => {
  try {
    const { nome, descricao, preco, imagem, categoria } = req.body;
    const product = new Product({ nome, descricao, preco, imagem, categoria });
    await product.save();
    res.json({ success: true, message: "Produto adicionado" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Buscar produtos por categoria
router.get("/:categoria", async (req, res) => {
  try {
    const produtos = await Product.find({ categoria: req.params.categoria });
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
