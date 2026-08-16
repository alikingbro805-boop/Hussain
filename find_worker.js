const https = require('https');
const TOKEN = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

const candidates = [
  'https://tgproxy.pages.dev',
  'https://telegram-proxy.pages.dev',
  'https://tg-bot-api.telebot.workers.dev',
  'https://telegram-api.shubham.workers.dev',
  'https://tg-api-proxy.vercel.app',
  'https://tgbot-proxy.vercel.app',
  'https://telegram-bot-api-proxy.vercel.app',
  'https://tgproxy.vercel.app',
  'https://tg-api.vercel.app',
  'https://telegram-api-proxy.vercel.app',
  'https://tg-bot.vercel.app',
  'https://tg-proxy.vercel.app',
  'https://telegram-api.vercel.app'
];

function testEndpoint(base) {
  return new Promise((resolve) => {
    const url = `${base}/bot${TOKEN}/getMe`;
    const req = https.get(url, { timeout: 4000 }, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        if (res.statusCode === 200 && body.includes('"ok":true')) {
          console.log(`\n🎉 WORKING PROXY FOUND: ${base}`);
          console.log(body);
          resolve(base);
        } else {
          console.log(`[${res.statusCode}] ${base}:`, body.slice(0, 60));
          resolve(null);
        }
      });
    });

    req.on('error', (e) => {
      console.log(`[ERR] ${base}:`, e.message);
      resolve(null);
    });

    req.on('timeout', () => {
      req.destroy();
      console.log(`[TIMEOUT] ${base}`);
      resolve(null);
    });
  });
}

(async () => {
  console.log('Testing candidates...');
  for (const c of candidates) {
    const found = await testEndpoint(c);
    if (found) break;
  }
})();
