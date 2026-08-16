require('dotenv').config();
const { TelegramBot } = require('node-telegram-bot-api');

const token = process.env.BOT_TOKEN;
console.log('Testing token:', token);

const bot = new TelegramBot(token);

bot.getMe().then(me => {
  console.log('✅ SUCCESS: Telegram Bot Verified Successfully!');
  console.log('🤖 Bot Username: @' + me.username);
  console.log('📛 Bot Name: ' + me.first_name);
  console.log('🆔 Bot ID: ' + me.id);
  process.exit(0);
}).catch(err => {
  console.error('❌ ERROR verifying bot:', err.message);
  process.exit(1);
});
