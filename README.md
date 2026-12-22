# Analisador de Texto 📄🔍

<img width="1440" height="651" alt="image" src="https://github.com/user-attachments/assets/6fa36e9d-2570-49a8-b74c-735ede357488" />

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Git](https://img.shields.io/badge/Git-F05032?style=for-the-badge&logo=git&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini%20Pro-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)

> Um mini-projeto web simples que integra **Node.js (Express)** e **Python** para dar os primeiros passos na sintaxe do Python usando conceitos familiares do JavaScript (strings, listas, dicionários e JSON).

---

## 💻 Sobre o Projeto

O **Analisador de Texto** (`analisador-texto`) foi criado como um projeto de estudo para experimentar a comunicação entre **Node.js** e **Python** sem usar banco de dados nem bibliotecas externas no Python — apenas recursos nativos da linguagem (`sys` e `json`).

No navegador, você digita ou cola qualquer texto em um `<textarea>`. O servidor em Express recebe esse conteúdo, executa o script em Python por baixo dos panos (`child_process`) enviando o texto via `stdin`, e exibe as estatísticas retornadas em JSON diretamente na interface.

---

## 💡 Qual é a ideia do projeto?

A ideia do **Analisador de Texto** surgiu como um teste simples e prático para matar a curiosidade e dar os primeiros passos em **Python**.

Eu já tenho familiaridade com **JavaScript e Node.js**, em vez de começar com um projeto gigante ou cheio de bibliotecas externas, quis criar algo pequeno que conectasse as duas linguagens de programação: o **Express** recebe o texto do navegador e chama um script em **Python** nativo para fazer a contagem de linhas, palavras, caracteres e frequência de termos no texto que o usuário colar.

O objetivo não foi construir um sistema complexo, mas sim entender na prática a sintaxe básica do Python (strings, listas, dicionários e JSON) usando conceitos que eu já conhecia do JS.

---

## ⚙️ Funcionalidades

- **Entrada Direta no Navegador:** Campo `<textarea>` para colar ou digitar qualquer texto livre e analisar com um clique.
- **Processamento em Python (Sem Dependências Externas):**
  - Contagem de **linhas**, **palavras** e **caracteres**.
  - Identificação da **primeira palavra** e da **palavra mais longa** (ignorando pontuações simples nas pontas).
  - Cálculo de **frequência de palavras** usando dicionários.
- **Integração Node.js + Python:** O back-end executa o script `analisador.py` via `execFile`, envia o texto por `stdin` e captura a resposta JSON impressa no `stdout`.
- **Interface Simples em Tema Escuro:** Cards de resumo, lista dinâmica de frequência e botão estilizado com `linear-gradient`.

---

## 📸 Demonstração das Funcionalidades

### 1. Interface & Entrada de Texto (`<textarea>`)
A página inicial apresenta um campo de texto amplo em tema escuro onde o usuário pode colar ou digitar qualquer texto livre. O botão **Analisar Texto** (estilizado com `linear-gradient`) dispara uma requisição `POST /analisar` para o servidor Express.

<img width="1440" height="310" alt="image" src="https://github.com/user-attachments/assets/ea71ce96-641e-4565-908b-bed736f8878d" />

### 2. Processamento em Python & Cards de Estatísticas
Ao receber o texto, o servidor Node.js executa o script `analisador.py` via `execFile` enviando o conteúdo por `stdin`. O Python processa os dados de forma nativa e devolve um JSON com o total de **linhas**, **palavras**, **caracteres** e a **palavra mais longa**, exibidos em cards dinâmicos na tela.

<img width="1440" height="531" alt="image" src="https://github.com/user-attachments/assets/bce14a2f-5e93-42e9-ae9c-720f6777b6e4" />

### 3. Frequência de Palavras
Logo abaixo dos cards, a seção de **Frequência de palavras** lista quantas vezes cada termo aparece no texto (ignorando maiúsculas, minúsculas e pontuações simples nas pontas), utilizando dicionários em Python e renderização dinâmica no DOM.

<img width="1440" height="242" alt="image" src="https://github.com/user-attachments/assets/60874a0c-c0d4-4d51-9f42-42cb42c362b9" />

---

## 🧠 Fluxo da Arquitetura

```mermaid
flowchart LR
    A[Usuário / Navegador] -->|POST /analisar| B[Servidor Express]
    B -->|execFile + stdin| C[Script Python]
    C -->|Processa texto e gera JSON| B
    B -->|Resposta JSON| A
```

---

## 🔌 Endpoint da API

| Método | Rota | Descrição | Corpo / Retorno |
| :--- | :--- | :--- | :--- |
| `POST` | `/analisar` | Recebe o texto do navegador, repassa para o `analisador.py` via `stdin` e devolve as métricas em JSON. | Body: `{ texto }` → `{ total_linhas, total_palavras, total_caracteres, primeira_palavra, palavra_mais_longa, frequencia_palavras }` |

---

## 🛠️ Tecnologias Utilizadas

- **Node.js & Express.js:** Servidor HTTP, rota `POST /analisar`, middlewares (`express.static` e `express.json`) e módulo nativo `child_process` (`execFile`).
- **Python 3:** Manipulação de strings (`splitlines`, `split`, `strip`, `lower`), listas, dicionários e módulos nativos `sys` e `json`.
- **HTML5 & CSS3:** Estrutura da página com `<textarea>`, cards em CSS Grid, tema escuro e botão com `linear-gradient`.
- **JavaScript:** Envio de requisições assíncronas com `fetch` (`async/await`) e atualização dinâmica do DOM.
- **Git & GitHub:** Versionamento de código e organização do repositório.

---

## 🚀 Como Executar o Projeto Localmente

### Pré-requisitos
- [Node.js](https://nodejs.org/) instalado.
- [Python 3](https://www.python.org/) instalado (no macOS/Linux geralmente usado como `python3`; no Windows, se precisar, troque `"python3"` por `"python"` no `server.js`).
- [Git](https://git-scm.com/) instalado.

### ☕ Passo a Passo

1. **Clone este repositório:**
   ```bash
   git clone https://github.com/AliceSilva2012/analisador-texto.git
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd analisador-texto
   ```

3. **Instale as dependências (Express):**
   ```bash
   npm install
   ```

4. **Execute o servidor:**
   ```bash
   node server.js
   ```

5. **Acesse no navegador:**
   ```text
   http://localhost:3001
   ```

---

## 🤝 Desenvolvimento & Mentoria com IA

Este projeto foi desenvolvido com o auxílio do **Google Gemini Pro**, atuando como tutor técnico durante os primeiros passos em Python e na integração entre Express e `child_process`.

---

## 📁 Estrutura de Arquivos

```text
analisador-texto/
├── public/
│   ├── index.html       # Interface com o textarea, cards de resumo e lista de frequência
│   └── style.css        # Estilização em tema escuro, grid dos cards e botão com linear-gradient
├── analisador.py        # Script Python que lê via stdin, processa o texto e retorna o JSON
├── package.json         # Configurações do projeto Node.js e dependência do Express
├── package-lock.json    # Registro exato das versões das dependências instaladas
├── README.md            # Documentação do projeto
├── server.js            # Servidor Express que serve o front-end e chama o analisador.py
└── .gitignore           # Ignora a pasta node_modules/ e arquivos locais no Git
```

---

<div align="center">
  <p>Gostou? Deixa uma estrela no repositório! ⭐️</p>
</div>
