const https = require('https');

const proxies = [
  'api.telegram.org',
  'tgbot.lbyfy.com',
  'api.telegram.org.workers.dev'
];

const token = '8648287870:AAGCjF-U0UEtnyIxxijyJOUZcMd7Co6_6Uw';

proxies.forEach(domain => {
  const req = https.request({
    hostname: domain,
    port: 443,
    path: `/bot${token}/getMe`,
    method: 'GET',
    timeout: 5000
  }, (res) => {
    let body = '';
    res.on('data', d => body += d);
    res.on('end', () => {
      console.log(`✅ [${domain}] STATUS: ${res.statusCode} | BODY: ${body}`);
    });
  });

  req.on('error', (e) => {
    console.log(`❌ [${domain}] ERROR: ${e.message}`);
  });

  req.end();
});
