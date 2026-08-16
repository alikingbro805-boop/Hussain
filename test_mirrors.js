const https = require('https');
const http = require('http');
const token = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

const endpoints = [
  'https://api.pwrtelegram.xyz',
  'https://tgproxy.telebot.workers.dev',
  'http://149.154.167.220', // Alternative Telegram IP
  'http://149.154.167.198',
  'https://telegram-bot-api.vercel.app'
];

function check(urlStr) {
  return new Promise((resolve) => {
    const isHttps = urlStr.startsWith('https');
    const client = isHttps ? https : http;
    const fullUrl = `${urlStr}/bot${token}/getMe`;
    console.log('Trying:', fullUrl);
    
    const req = client.get(fullUrl, { timeout: 6000 }, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        console.log(`[SUCCESS] ${urlStr} => Status ${res.statusCode}:`, body.slice(0, 150));
        resolve({ url: urlStr, status: res.statusCode, body });
      });
    });

    req.on('error', (e) => {
      console.log(`[ERR] ${urlStr} =>`, e.message);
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
  for (const ep of endpoints) {
    await check(ep);
  }
})();
