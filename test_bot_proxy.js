const TelegramBot = require('node-telegram-bot-api').TelegramBot || require('node-telegram-bot-api').default;
const token = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

console.log('Connecting to @RednoxSellerbot...');

const bot = new TelegramBot(token, {
  polling: false,
  baseApiUrl: 'https://api-telegram-org.translate.goog'
});

bot.getMe().then(me => {
  console.log('==============================================');
  console.log('🎉 BOT SUCCESSFULLY CONNECTED VIA PROXY!');
  console.log('Bot ID:', me.id);
  console.log('Bot Name:', me.first_name);
  console.log('Bot Handle: @' + me.username);
  console.log('==============================================');
  process.exit(0);
}).catch(err => {
  console.error('Failed:', err.message);
  process.exit(1);
});
