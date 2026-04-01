const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

let activeSessions = {};
let totalTime = {};

client.on('ready', () => {
  console.log(`Bot pornit ca ${client.user.tag}`);
});

client.on('messageCreate', (message) => {
  if (message.author.bot) return; // nu răspunde la boturi

  const userId = message.author.id;
  const username = message.author.username; // numele celui care scrie comanda

  // START
  if (message.content === '!start') {
    if (activeSessions[userId]) return message.channel.send(`❌ ${username}, ești deja în tură!`);
    activeSessions[userId] = Date.now();
    message.channel.send(`✅ ${username} a început tura!`);
  }

  // STOP
  if (message.content === '!stop') {
    if (!activeSessions[userId]) return message.channel.send(`❌ ${username}, nu ai început nicio tură!`);
    const duration = Date.now() - activeSessions[userId];
    delete activeSessions[userId];
    if (!totalTime[userId]) totalTime[userId] = 0;
    totalTime[userId] += duration;
    const minutes = Math.floor(duration / 60000);
    message.channel.send(`🛑 ${username} a încheiat tura! Ai lucrat ${minutes} minute.`);
  }

  // RAPORT
  if (message.content === '!raport') {
    let reply = '📊 Raport muncă:\n';
    for (let id in totalTime) {
      const minutes = Math.floor(totalTime[id] / 60000);
      reply += `<@${id}>: ${minutes} min\n`;
    }
    message.channel.send(reply);
  }
});

client.login('MTQ4ODg2OTQ0MDIzMjc1MTE2NA.G4KPgZ.zHGZWluQqau_PGvqs8m41J9moMgQQm-c-tVR4Q');