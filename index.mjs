import 'dotenv/config';
import fs from 'node:fs';
import { Client, GatewayIntentBits, ChannelType } from 'discord.js';

const SPEC = JSON.parse(fs.readFileSync('./spec.json', 'utf8'));
const TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = process.env.GUILD_ID?.trim();

if (!TOKEN) { console.error('Faltou DISCORD_TOKEN no .env'); process.exit(1); }
if (!GUILD_ID) { console.error('Faltou GUILD_ID no .env'); process.exit(1); }

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

// 🔎 helper para logar no canal logs-bot
async function logToChannel(guild, msg) {
  try {
    const logChan = guild.channels.cache.find(
      c => c.name === 'logs-bot' && c.type === ChannelType.GuildText
    );
    if (logChan) {
      await logChan.send(msg);
    }
  } catch (e) {
    console.error('Falha ao enviar log para logs-bot:', e);
  }
}

client.once('clientReady', async () => {
  console.log(`✅ Logado como ${client.user.tag}`);

  const guild = await client.guilds.fetch(GUILD_ID);
  console.log(`🔗 Usando guild existente: ${guild.name} (${guild.id})`);

  await logToChannel(guild, `✅ Bot **${client.user.tag}** inicializado e conectado.`);
});

async function createRoles(guild) {
  const map = new Map();
  for (const r of SPEC.roles) {
    try {
      const existing = guild.roles.cache.find(x => x.name === r.name);
      if (existing) {
        map.set(r.name, existing);
        continue;
      }
      const role = await guild.roles.create({
        name: r.name,
        color: r.color ?? undefined,
        hoist: !!r.hoist,
        mentionable: !!r.mentionable,
        permissions: r.permissions ?? []
      });
      map.set(r.name, role);
      await logToChannel(guild, `➕ Role criada: **${role.name}**`);
    } catch (e) {
      await logToChannel(guild, `❌ Erro ao criar role **${r.name}**: ${e.message}`);
    }
  }
  return map;
}

async function createStructure(guild, roleMap) {
  const channelByName = new Map();

  for (const cat of SPEC.categories) {
    let parent = guild.channels.cache.find(
      c => c.type === ChannelType.GuildCategory && c.name === cat.name
    );
    if (!parent) {
      parent = await guild.channels.create({ name: cat.name, type: ChannelType.GuildCategory });
      await logToChannel(guild, `📁 Categoria criada: **${cat.name}**`);
    }

    for (const ch of cat.channels) {
      const type = ch.type === 'GUILD_VOICE' ? ChannelType.GuildVoice : ChannelType.GuildText;
      let created = guild.channels.cache.find(c => c.name === ch.name && c.type === type);

      if (!created) {
        created = await guild.channels.create({
          name: ch.name,
          type,
          parent: parent.id,
          topic: ch.topic ?? undefined
        });
        await logToChannel(guild, `🆕 Canal criado: **${ch.name}** em ${cat.name}`);
      }

      channelByName.set(ch.name, created);
    }
  }

  // Overwrites declarativos
  if (Array.isArray(SPEC.overwrites)) {
    for (const ow of SPEC.overwrites) {
      const chan = channelByName.get(ow.channel) ?? guild.channels.cache.find(c => c.name === ow.channel);
      if (!chan) continue;

      const targetId =
        ow.target === '@everyone' ? guild.roles.everyone.id : roleMap.get(ow.target)?.id;
      if (!targetId) continue;

      await chan.permissionOverwrites.edit(targetId, {
        allow: ow.allow ?? [],
        deny: ow.deny ?? []
      });

      await logToChannel(guild, `🔧 Overwrites aplicados em **${chan.name}** para **${ow.target}**`);
    }
  }
}

client.login(TOKEN)
  .then(async () => {
    try {
      const guild = await client.guilds.fetch(GUILD_ID);
      const roleMap = await createRoles(guild);
      await createStructure(guild, roleMap);
      await logToChannel(guild, '🎉 Estrutura sincronizada com sucesso.');
    } catch (e) {
      console.error('❌ Erro geral:', e);
      const guild = client.guilds.cache.get(GUILD_ID);
      if (guild) await logToChannel(guild, `❌ Erro geral: ${e.message}`);
    }
  })
  .catch(err => {
    console.error('Erro ao iniciar:', err);
  });
