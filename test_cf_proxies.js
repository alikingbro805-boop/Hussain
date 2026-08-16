const https = require('https');
const token = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

const endpoints = [
  'https://tgproxy.is-a.dev',
  'https://tgapi.f5.si',
  'https://tlg.rest',
  'https://tgbot-api.deta.dev',
  'https://telegram-proxy.pages.dev',
  'https://api.telegram.org'
];

async function check(base) {
  return new Promise((res) => {
    const url = `${base}/bot${token}/getMe`;
    const req = https.get(url, { timeout: 5000 }, r => {
      let b = '';
      r.on('data', c => b += c);
      r.on('end', () => {
        console.log(`STATUS ${r.statusCode} [${base}]:`, b.slice(0, 100));
        res(r.statusCode === 200 && b.includes('"ok":true') ? base : null);
      });
    });
    req.on('error', e => {
      console.log(`ERR [${base}]:`, e.message);
      res(null);
    });
    req.on('timeout', () => {
      req.destroy();
      console.log(`TIMEOUT [${base}]`);
      res(null);
    });
  });
}

(async () => {
  for (const ep of endpoints) {
    const winner = await check(ep);
    if (winner) {
      console.log('\nFOUND WORKING TELEGRAM PROXY:', winner);
      break;
    }
  }
})();
