const https = require('https');
const token = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

const proxies = [
  'https://tg.dedyn.io',
  'https://tgbot-proxy.deno.dev',
  'https://telegram-api-proxy.cloudflare.workers.dev',
  'https://t-api.fly.dev',
  'https://bot-api.telebot.workers.dev',
  'https://api.telegram.org'
];

async function check(urlStr) {
  const fullUrl = `${urlStr}/bot${token}/getMe`;
  return new Promise((resolve) => {
    const req = https.get(fullUrl, { timeout: 4000 }, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        if (res.statusCode === 200 && body.includes('"ok":true')) {
          console.log(`\n🎉 WORKING PROXY FOUND: ${urlStr}`);
          console.log('Result:', body);
          resolve(urlStr);
        } else {
          console.log(`[Status ${res.statusCode}] ${urlStr}: ${body.slice(0, 80)}`);
          resolve(null);
        }
      });
    });
    req.on('error', (e) => {
      console.log(`[ERR] ${urlStr}:`, e.message);
      resolve(null);
    });
    req.on('timeout', () => {
      req.destroy();
      console.log(`[TIMEOUT] ${urlStr}`);
      resolve(null);
    });
  });
}

(async () => {
  for (const p of proxies) {
    const ok = await check(p);
    if (ok) break;
  }
})();
