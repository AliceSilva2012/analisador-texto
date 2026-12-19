const express = require("express");
const { execFile } = require("child_process");

const app = express();
const PORT = 3001;

app.use(express.static("public"));
app.use(express.json()); // Permite receber dados JSON no corpo (body) da requisição POST

app.post("/analisar", (req, res) => {
  const texto = req.body.texto || "";

  // Guardamos o processo em uma variável para poder enviar o texto pelo stdin dele
  const processoPython = execFile("python3", ["analisador.py"], (erro, stdout, stderr) => {
    if (erro) {
      return res.status(500).json({ erro: "Deu erro aqui no Python", detalhe: stderr || erro.message });
    }
    try {
      const dados = JSON.parse(stdout);
      res.json(dados);
    } catch (e) {
      res.status(500).json({ erro: "Resposta do Python não é um JSON válido", bruto: stdout });
    }
  });

  // Envia o texto para o Python ler com sys.stdin.read() e fecha a entrada
  processoPython.stdin.write(texto);
  processoPython.stdin.end();
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});