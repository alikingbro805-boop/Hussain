const https = require('https');
const dns = require('dns');

dns.lookup('api.telegram.org', { family: 4 }, (err, address, family) => {
  if (err) {
    console.error('DNS Lookup Error:', err);
    return;
  }
  console.log(`Resolved api.telegram.org -> ${address} (IPv4)`);

  const req = https.request({
    hostname: address,
    port: 443,
    path: '/bot8648287870:AAGCjF-U0UEtnyIxxijyJOUZcMd7Co6_6Uw/getMe',
    method: 'GET',
    headers: {
      'Host': 'api.telegram.org',
      'User-Agent': 'NodeJS Telegram Bot'
    },
    timeout: 10000
  }, (res) => {
    let body = '';
    res.on('data', d => body += d);
    res.on('end', () => {
      console.log('✅ DIRECT IP CONNECT SUCCESS!');
      console.log('Response:', body);
    });
  });

  req.on('error', (e) => {
    console.error('Direct IP Connect Error:', e.message);
  });

  req.end();
});
