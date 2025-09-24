import 'dotenv/config';
import { REST, Routes } from 'discord.js';

const TOKEN = process.env.DISCORD_TOKEN;
const CLIENT_ID = process.env.CLIENT_ID; // Application (Client) ID da sua app
const GUILD_ID = process.env.GUILD_ID;   // Para registrar em um servidor específico (desenvolvimento)

if (!TOKEN || !CLIENT_ID || !GUILD_ID) {
  console.error('Faltou DISCORD_TOKEN, CLIENT_ID ou GUILD_ID no .env');
  process.exit(1);
}

// Defina seus comandos aqui:
const commands = [
  {
    name: 'novo-projeto',
    description: 'Cria categoria e canais padrão para um novo projeto',
    options: [
      { name: 'nome', description: 'Nome do projeto', type: 3, required: true },
      { name: 'privado', description: 'Categoria privada (Sim/Não)', type: 5, required: false }
    ]
  },
  {
    name: 'novo-cliente',
    description: 'Cria categoria e canais padrão para um novo cliente',
    options: [{ name: 'nome', description: 'Nome do cliente', type: 3, required: true }]
  },
  {
    name: 'ata',
    description: 'Registra ata de reunião no canal atual',
    options: [
      { name: 'titulo', description: 'Título da reunião', type: 3, required: true },
      { name: 'decisoes', description: 'Decisões tomadas', type: 3, required: true },
      { name: 'proximos_passos', description: 'Próximos passos', type: 3, required: false }
    ]
  },
  {
    name: 'daily',
    description: 'Cria template de daily e abre uma thread do dia'
  },
  {
    name: 'sync',
    description: 'Sincroniza a estrutura padrão (cria o que faltar, sem duplicar)'
  }
];

const rest = new REST({ version: '10' }).setToken(TOKEN);

try {
  console.log('🔄 Registrando (Guild Commands)...');
  await rest.put(
    Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID),
    { body: commands }
  );
  console.log('✅ Slash commands registrados com sucesso!');
} catch (e) {
  console.error('Falha ao registrar comandos:', e);
  process.exit(1);
}
