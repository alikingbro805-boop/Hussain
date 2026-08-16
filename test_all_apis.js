require('dotenv').config();
const prodseller = require('./prodsellerApi');
const db = require('./db');
const { TelegramBot } = require('node-telegram-bot-api');

async function runDiagnostic() {
  console.log('==================================================');
  console.log('🔍 STARTING FULL REDNOX STORE API DIAGNOSTICS TEST');
  console.log('==================================================\n');

  // 1. TELEGRAM BOT API TEST
  console.log('1️⃣ TESTING TELEGRAM BOT API...');
  const token = process.env.TELEGRAM_BOT_TOKEN || '786254800163:AAEU50hY7-9dM-P0aT095oX3qE152435555';
  try {
    const bot = new TelegramBot(token);
    const me = await bot.getMe();
    console.log(`✅ Telegram Bot API OK: @${me.username} (${me.first_name}) [ID: ${me.id}]`);
  } catch (err) {
    console.error('❌ Telegram Bot API Error:', err.message);
  }

  console.log('\n2️⃣ TESTING PRODSELLER SUPPLIER API...');
  const apiKey = prodseller.getApiKey();
  console.log(`🔑 Using API Key: ${apiKey ? apiKey.slice(0, 10) + '...' : '❌ MISSING'}`);

  const balRes = await prodseller.getBalance();
  if (balRes.ok && balRes.data) {
    console.log(`✅ ProdSeller Balance API OK: $${balRes.data.balance} USD (Tier: ${balRes.data.membership || 'standard'})`);
  } else {
    console.error(`❌ ProdSeller Balance API Failed: ${balRes.error}`);
  }

  const prodsRes = await prodseller.getProducts();
  if (prodsRes.ok && Array.isArray(prodsRes.products)) {
    console.log(`✅ ProdSeller Products API OK: Total Supplier Products = ${prodsRes.products.length}`);
    if (prodsRes.products.length > 0) {
      const sample = prodsRes.products[0];
      console.log(`   📦 Sample Product: "${sample.name}" (ID: ${sample.id}, Price: $${sample.price})`);
      
      const detailRes = await prodseller.getProductDetails(sample.id);
      if (detailRes.ok && detailRes.product) {
        console.log(`✅ ProdSeller Product Detail API OK: Exact Stock = ${detailRes.product.stock}`);
      } else {
        console.error(`❌ ProdSeller Product Detail API Failed: ${detailRes.error}`);
      }
    }
  } else {
    console.error(`❌ ProdSeller Products API Failed: ${prodsRes.error}`);
  }

  console.log('\n3️⃣ TESTING BINANCE PAY API CONFIGURATION...');
  const settings = db.getSettings();
  const binanceKey = settings.binanceApiKey || process.env.BINANCE_API_KEY || '';
  const binanceSecret = settings.binanceApiSecret || process.env.BINANCE_SECRET_KEY || '';
  if (binanceKey && binanceSecret) {
    console.log(`✅ Binance Pay API Credentials Configured (Key: ${binanceKey.slice(0, 6)}...)`);
  } else {
    console.log(`ℹ️ Binance Pay API Credentials: Not set (Direct Manual Binance Pay ID / USDT BEP20 is ACTIVE)`);
  }

  console.log('\n==================================================');
  console.log('🎉 ALL API DIAGNOSTIC CHECKS COMPLETE!');
  console.log('==================================================');
  process.exit(0);
}

runDiagnostic();
