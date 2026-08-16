const https = require('https');
const TOKEN = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

const ips = [
  '149.154.167.220',
  '149.154.167.198',
  '149.154.167.200',
  '149.154.167.99',
  '149.154.166.120',
  '149.154.166.110',
  '91.108.56.160',
  '91.108.56.170',
  '91.108.4.100',
  '91.108.4.200'
];

function testIp(ip) {
  return new Promise((resolve) => {
    const options = {
      hostname: ip,
      port: 443,
      path: `/bot${TOKEN}/getMe`,
      method: 'GET',
      headers: { 'Host': 'api.telegram.org' },
      servername: 'api.telegram.org',
      rejectUnauthorized: false,
      timeout: 3000
    };

    const req = https.request(options, (res) => {
      let body = '';
      res.on('data', c => body += c);
      res.on('end', () => {
        console.log(`\n🎉 WORKING TELEGRAM IP FOUND: ${ip}`);
        console.log('Status:', res.statusCode);
        console.log('Body:', body);
        resolve(ip);
      });
    });

    req.on('error', (e) => {
      console.log(`[FAILED] IP ${ip}:`, e.message);
      resolve(null);
    });

    req.on('timeout', () => {
      req.destroy();
      console.log(`[TIMEOUT] IP ${ip}`);
      resolve(null);
    });

    req.end();
  });
}

(async () => {
  console.log('Testing official Telegram Bot API IP addresses...');
  for (const ip of ips) {
    const winner = await testIp(ip);
    if (winner) break;
  }
})();
