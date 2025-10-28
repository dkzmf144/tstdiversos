const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  nome: String,
  email: { type: String, unique: true },
  senha: String,
  carrinho: [
    {
      produtoId: String,
      quantidade: { type: Number, default: 1 }
    }
  ]
});

module.exports = mongoose.model("User", userSchema);
