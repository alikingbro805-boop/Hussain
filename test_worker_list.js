const https = require('https');
const token = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

const list = [
  'https://telegram-api.deno.dev',
  'https://tg-proxy.deno.dev',
  'https://bot-api.grammy.dev',
  'https://tg-bot.deno.dev',
  'https://telegram-api-proxy.deno.dev',
  'https://tg.deno.dev',
  'https://tg-api.deno.dev',
  'https://telegram.deno.dev',
  'https://tgbot.deno.dev'
];

async function check(base) {
  return new Promise(res => {
    const url = `${base}/bot${token}/getMe`;
    const req = https.get(url, { timeout: 4000 }, r => {
      let data = '';
      r.on('data', c => data += c);
      r.on('end', () => {
        if (r.statusCode === 200 && data.includes('"ok":true')) {
          console.log(`\n✅ FOUND WORKING ENDPOINT: ${base}`);
          console.log(data);
          res(base);
        } else {
          console.log(`[${r.statusCode}] ${base}:`, data.slice(0, 60));
          res(null);
        }
      });
    });
    req.on('error', e => {
      console.log(`[ERR] ${base}:`, e.message);
      res(null);
    });
    req.on('timeout', () => {
      req.destroy();
      console.log(`[TIMEOUT] ${base}`);
      res(null);
    });
  });
}

(async () => {
  for (const b of list) {
    const found = await check(b);
    if (found) break;
  }
})();
