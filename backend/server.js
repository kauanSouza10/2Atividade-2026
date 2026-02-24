import express from "express";
import cors from "cors";
import db from "./db.js";

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   ROTA TESTE
========================= */
app.get("/", (req, res) => {
  res.json({
    message: "Realizando o teste utilizando IA."
  });
});

/* =========================
   LISTAR PRODUTOS
========================= */
app.get("/produtos", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM produtos_kauan");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   CADASTRAR PRODUTO
========================= */
app.post("/produtos", async (req, res) => {
  try {
    const { name, price, category } = req.body;

    if (!name || !price) {
      return res.status(400).json({
        error: "Name e price são obrigatórios"
      });
    }

    await db.query(
      "INSERT INTO produtos_kauan (name, price, category) VALUES (?, ?, ?)",
      [name, price, category]
    );

    res.json({ message: "Produto cadastrado!" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   DELETAR PRODUTO
========================= */
app.delete("/produtos/:id", async (req, res) => {
  try {
    await db.query(
      "DELETE FROM produtos_kauan WHERE id = ?",
      [req.params.id]
    );

    res.json({ message: "Produto deletado!" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   INICIAR SERVIDOR
========================= */
const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${PORT}`);
});