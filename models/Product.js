const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  nome: String,
  descricao: String,
  preco: Number,
  imagem: String,
  categoria: String
});

module.exports = mongoose.model("Product", productSchema);
