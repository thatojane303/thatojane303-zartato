const { Client } = require('discord.js');
const client = new Client({ intents: [] });
client.on('interactionCreate', async i => {
  if(i.commandName === 'price') {
    await i.reply('ZRT has no live price. Thandi is a local example-only mock, not a peg or market feed.');
  }
});
client.login(process.env.DISCORD_TOKEN);