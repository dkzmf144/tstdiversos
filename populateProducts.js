const mongoose = require("mongoose");

// Conexão MongoDB Atlas
const mongoURI = "mongodb+srv://Isaque:I$aque144@loja.j7wcsm9.mongodb.net/loja?retryWrites=true&w=majority";

mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("MongoDB Atlas conectado"))
.catch(err => console.error("Erro ao conectar:", err));

// Schema e model de produto
const productSchema = new mongoose.Schema({
  nome: String,
  descricao: String,
  preco: Number,
  imagem: String
});

const Product = mongoose.model("Product", productSchema);

// Lista de produtos
const produtos = [
  {
    nome: "Mesa de Sinuca Profissional",
    descricao: "Mesa de sinuca de alta qualidade, ideal para competições.",
    preco: 1500,
    imagem: "/imagens/mesasinuquinha.jpeg"
  },
  {
    nome: "Mesa de Pôquer Luxo",
    descricao: "Mesa de pôquer premium com feltro verde e porta-copos.",
    preco: 2000,
    imagem: "/imagens/poker.jpg"
  },
  {
    nome: "Roleta Cassino Premium",
    descricao: "Roleta com acabamento em madeira nobre e números iluminados.",
    preco: 1200,
    imagem: "/imagens/roleta.jfif"
  },
  {
    nome: "Mesa de Blackjack Deluxe",
    descricao: "Mesa de Blackjack para jogos profissionais.",
    preco: 1800,
    imagem: "/imagens/black-jack.jpeg"
  },
  {
    nome: "Mesa de Craps Profissional",
    descricao: "Mesa de Craps oficial, perfeita para cassinos e eventos.",
    preco: 2500,
    imagem: "/imagens/craps.jpg"
  },
  {
    nome: "Bebidas Premium",
    descricao: "Seleção de bebidas premium para cassinos e festas.",
    preco: 300,
    imagem: "/imagens/bebidas.jfif"
  }
  // Adicione mais produtos aqui, até 15 ou mais
];

// Função para popular o banco
async function populate() {
  try {
    await Product.deleteMany({}); // limpa os produtos antigos
    const result = await Product.insertMany(produtos);
    console.log("Produtos adicionados com sucesso:", result);
    mongoose.connection.close();
  } catch (err) {
    console.error(err);
  }
}

populate();
