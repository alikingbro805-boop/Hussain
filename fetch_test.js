const TOKEN = '8865356602:AAHeznrx601gqVkDc-wWK3rPq4mxKSKpJdo';

async function telegramRequest(method, params = {}) {
  const url = `https://api-telegram-org.translate.goog/bot${TOKEN}/${method}?_x_tr_sl=auto&_x_tr_tl=en&_x_tr_hl=en`;
  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
    },
    body: JSON.stringify(params)
  });
  const data = await res.json();
  return data;
}

(async () => {
  console.log('Testing getMe...');
  const me = await telegramRequest('getMe');
  console.log('getMe response:', me);

  console.log('Testing getUpdates...');
  const updates = await telegramRequest('getUpdates', { limit: 5 });
  console.log('getUpdates response:', updates);
})();
