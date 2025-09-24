import 'dotenv/config';
import { Client, GatewayIntentBits } from 'discord.js';

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once('clientReady', async () => {
  console.log(`✅ Logado como: ${client.user.tag}`);
  await client.application.fetch();
  console.log(`🔎 Application ID correto (use como CLIENT_ID): ${client.application.id}`);
  process.exit(0);
});

client.login(process.env.DISCORD_TOKEN);