const express = require("express");
const sqlite3 = require("sqlite3").verbose();

const app = express();
const PORT = 3000;

// Permite receber dados em JSON
app.use(express.json());

// Permite acessar os arquivos da pasta public
app.use(express.static("public"));

// Cria ou conecta ao banco de dados
const db = new sqlite3.Database("./database.db");

// Cria a tabela alunos
db.run(`
    CREATE TABLE IF NOT EXISTS alunos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT NOT NULL
    )
`);

// Rota para cadastrar aluno
app.post("/alunos", (req, res) => {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            erro: "Preencha todos os campos"
        });
    }

    const sql = `
        INSERT INTO alunos (nome, email)
        VALUES (?, ?)
    `;

    db.run(sql, [nome, email], function (err) {

        if (err) {
            return res.status(500).json({
                erro: err.message
            });
        }

        res.json({
            mensagem: "Aluno cadastrado com sucesso!",
            id: this.lastID
        });

    });
});

// Rota para listar alunos
app.get("/alunos", (req, res) => {

    db.all("SELECT * FROM alunos", [], (err, rows) => {

        if (err) {
            return res.status(500).json({
                erro: err.message
            });
        }

        res.json(rows);

    });

});

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});