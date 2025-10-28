const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");

const authRoutes = require("./routes/auth");
const productRoutes = require("./routes/products");
const cartRoutes = require("./routes/cart");

const app = express();

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // aqui vai sua pasta html, css, imagens

// Rotas
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);

// Conexão MongoDB Atlas
const mongoURI = "mongodb+srv://Isaque:I$aque144@loja.j7wcsm9.mongodb.net/loja?retryWrites=true&w=majority";

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB Atlas conectado"))
.catch(err => console.error("Erro ao conectar no MongoDB Atlas:", err));

// Iniciar servidor
app.listen(3000, () => console.log("Servidor rodando em http://localhost:3000"));
