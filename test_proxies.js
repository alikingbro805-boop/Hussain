const https = require('https');
const token = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

const proxies = [
  'https://api.telegram.org',
  'https://tgbot.proxy.workers.dev',
  'https://api.telegram.org.ipaddress.com'
];

async function testUrl(baseUrl) {
  const url = `${baseUrl}/bot${token}/getMe`;
  console.log('Testing URL:', baseUrl);
  return new Promise((resolve) => {
    const req = https.get(url, { timeout: 5000 }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        console.log(`SUCCESS [${baseUrl}]:`, data.slice(0, 100));
        resolve(true);
      });
    });
    req.on('error', (err) => {
      console.log(`FAILED [${baseUrl}]:`, err.message);
      resolve(false);
    });
    req.on('timeout', () => {
      req.destroy();
      console.log(`TIMEOUT [${baseUrl}]`);
      resolve(false);
    });
  });
}

(async () => {
  for (const p of proxies) {
    await testUrl(p);
  }
})();
