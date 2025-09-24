# 🤖 Discord Bot – Fábrica de Software

Bot em **Node.js + discord.js v14** para automatizar a criação e organização de um servidor Discord usado como **intranet de equipe** (fábrica de software).  
Inclui estrutura de canais pré-definida, roles básicas, logging de ações em canal dedicado e *slash commands* úteis para gestão de projetos e reuniões.

---

## ✨ Funcionalidades

- **Criação de estrutura inicial** baseada em `spec.json`:
  - Roles (`Admin`, `Dev`, `QA`)
  - Categorias (`Rascunho`, `Projetos`, `Scrum`, `Tecnologias`, `Bibliotecas`, `Comunicação`, `Auditoria`, `Bot Control`)
  - Overwrites para restringir canais sensíveis (`bot-control`, `logs-bot`, `avisos`)
- **Canal de logs** (`#logs-bot`):
  - Recebe mensagens automáticas sobre cada role, categoria ou canal criado
  - Registra erros de execução e ações dos comandos
- **Slash commands**:
  - `/novo-projeto nome:<string> privado:<true|false>` → cria categoria e canais padrão de um projeto
  - `/novo-cliente nome:<string>` → cria categoria para cliente (briefing, propostas, feedback, reunião)
  - `/ata titulo:<string> decisoes:<string> proximos_passos:<string>` → registra ata, envia no canal atual e fixa
  - `/daily` → posta template de daily e cria thread automática
  - `/sync` → sincroniza estrutura mínima do `spec.json` sem duplicar categorias
  - `/logs quantidade:<1-50>` → mostra últimos registros do `#logs-bot` (somente Admin)

---

## 🛠️ Tecnologias usadas

- [Node.js](https://nodejs.org/) (>= 18)
- [discord.js v14](https://discord.js.org/)
- Dotenv para configuração
- ES Modules (`.mjs`)

---

## 📂 Estrutura do projeto

.
├── index.mjs # Arquivo principal do bot
├── deploy-commands.mjs # Script para registrar/atualizar os slash commands
├── spec.json # Estrutura declarativa de roles, categorias e canais
├── package.json
└── .env # Configurações locais (não versionar)



---

## ⚙️ Configuração
Clone o repositório:
   ```bash
   git clone https://github.com/seu-user/seu-repo.git
   cd seu-repo
Instale as dependências:

npm install


Crie um arquivo .env com:

DISCORD_TOKEN=seu_token_do_bot
GUILD_ID=id_do_servidor


DISCORD_TOKEN → pegue em Developer Portal > Bot > Token

GUILD_ID → ative Developer Mode no Discord, clique direito no servidor → Copy Server ID

Ajuste o spec.json conforme a estrutura desejada.

🚀 Uso
1. Registrar comandos

Sempre que mudar os comandos em deploy-commands.mjs, rode:

node deploy-commands.mjs

2. Rodar o bot
node index.mjs


Se quiser manter em produção, pode usar PM2:

pm2 start index.mjs --name discord-bot

🔒 Permissões necessárias

Ao adicionar o bot ao servidor, use o link de invite com escopo e permissões adequadas:

https://discord.com/oauth2/authorize?client_id=SEU_CLIENT_ID&scope=bot%20applications.commands&permissions=8


applications.commands → necessário para slash commands

bot com Administrator (ou granularmente: Manage Roles, Manage Channels, Send Messages, etc.)

📑 Estrutura padrão criada (spec.json)
Roles

Admin → acesso total

Dev → acesso a canais de projeto/tecnologia

QA → acesso a canais de QA/testes

Categorias e canais

📌 Rascunho → #ideias

🎯 Projetos → #projeto-exemplo, 🔊 reuniao-projeto-exemplo

📊 Scrum → #daily, #retrospectiva

🖥 Tecnologias → #frontend, #backend, #mobile, #devops

📚 Bibliotecas → #snippets, #templates, #repos

📢 Comunicação → #avisos (somente Admin posta), #geral

📝 Auditoria → #atas, #logs-bot

⚙️ Bot Control → #bot-control (somente Admins)

📋 Exemplos de uso

Criar um projeto privado:

/novo-projeto nome:"Site EAD" privado:true


Registrar ata de reunião:

/ata titulo:"Sprint 05" decisoes:"Aprovada entrega X" proximos_passos:"Testes finais"


Consultar últimos 30 logs:

/logs quantidade:30



