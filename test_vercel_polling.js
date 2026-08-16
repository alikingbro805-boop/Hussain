const TOKEN = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';
const BASE_URL = 'https://tg-api-proxy.vercel.app';

async function testPolling() {
  console.log('Testing getUpdates via https://tg-api-proxy.vercel.app...');
  const res = await fetch(`${BASE_URL}/bot${TOKEN}/getUpdates`);
  const data = await res.json();
  console.log('getUpdates Response:', JSON.stringify(data, null, 2));
}

testPolling();
