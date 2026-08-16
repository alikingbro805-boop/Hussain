const TOKEN = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

async function telegramGet(method, params = {}) {
  const query = new URLSearchParams(params).toString();
  const url = `https://api-telegram-org.translate.goog/bot${TOKEN}/${method}?${query}`;
  const res = await fetch(url);
  return await res.json();
}

(async () => {
  console.log('Testing GET getMe...');
  const me = await telegramGet('getMe');
  console.log('getMe:', me);

  console.log('Testing GET getUpdates...');
  const updates = await telegramGet('getUpdates');
  console.log('getUpdates:', updates);
})();
