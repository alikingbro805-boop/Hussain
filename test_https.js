const dns = require('dns');
if (dns.setDefaultResultOrder) {
  dns.setDefaultResultOrder('ipv4first');
}

const https = require('https');
const token = '8648287870:AAGCjF-U0UEtnyIxxijyJOUZcMd7Co6_6Uw';
const url = `https://api.telegram.org/bot${token}/getMe`;

console.log('Sending request to Telegram API (IPv4 first)...');

https.get(url, (res) => {
  let body = '';
  res.on('data', chunk => body += chunk);
  res.on('end', () => {
    console.log('STATUS:', res.statusCode);
    console.log('BODY:', body);
  });
}).on('error', (err) => {
  console.error('HTTPS ERROR:', err);
});
