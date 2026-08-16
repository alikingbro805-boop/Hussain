const https = require('https');
const token = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

const options = {
  hostname: '149.154.166.110',
  port: 443,
  path: `/bot${token}/getMe`,
  method: 'GET',
  headers: {
    'Host': 'api.telegram.org'
  },
  servername: 'api.telegram.org',
  rejectUnauthorized: false,
  timeout: 8000
};

console.log('Testing direct IP 149.154.166.110 with Host header...');
const req = https.request(options, (res) => {
  let body = '';
  res.on('data', c => body += c);
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Body:', body);
  });
});

req.on('error', e => console.error('IP Error:', e.message));
req.on('timeout', () => { req.destroy(); console.log('IP Timeout'); });
req.end();
