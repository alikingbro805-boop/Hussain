# 🌐 24/7 Free Bot Hosting Guide

Your Telegram Selling Bot is ready for 24/7 free cloud deployment. Follow any of these easy methods below:

---

## ⚡ Option 1: Render.com (Recommended - 100% Free 24/7)

1. Go to [https://render.com](https://render.com) and create a free account.
2. Push your project folder [`C:\Users\Ali89\.gemini\antigravity\scratch\telegram_selling_bot`](file:///C:/Users/Ali89/.gemini/antigravity/scratch/telegram_selling_bot) to a GitHub repository.
3. On Render Dashboard, click **New +** -> **Background Worker**.
4. Connect your GitHub Repository.
5. Set the settings:
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node bot.js`
6. Add Environment Variable:
   - `BOT_TOKEN` = `8648287870:AAGCjF-U0UEtnyIxxijyJOUZcMd7Co6_6Uw`
7. Click **Create Background Worker**. Your bot is now hosted 24/7 online for free!

---

## ⚡ Option 2: Railway.app (1-Click Deployment)

1. Go to [https://railway.app](https://railway.app).
2. Click **New Project** -> **Deploy from GitHub repo**.
3. Select your bot repository.
4. Add `BOT_TOKEN` in the Variables section.
5. Railway will automatically detect the [`Procfile`](file:///C:/Users/Ali89/.gemini/antigravity/scratch/telegram_selling_bot/Procfile) and start `node bot.js`!

---

## ⚡ Option 3: Replit.com (Instant In-Browser Hosting)

1. Go to [https://replit.com](https://replit.com) and click **Create Repl** -> **Node.js**.
2. Upload all project files from [`C:\Users\Ali89\.gemini\antigravity\scratch\telegram_selling_bot`](file:///C:/Users/Ali89/.gemini/antigravity/scratch/telegram_selling_bot).
3. Open **Secrets (Environment Variables)** in Replit and add:
   - `BOT_TOKEN`: `8648287870:AAGCjF-U0UEtnyIxxijyJOUZcMd7Co6_6Uw`
4. Click the green **Run** button!

---

## 💻 Option 4: Local PC Background Running
The bot has been started on your local PC in background process. To run it anytime manually:
```cmd
cd C:\Users\Ali89\.gemini\antigravity\scratch\telegram_selling_bot
npm start
```
*(Make sure Cloudflare WARP or VPN is enabled if your local ISP blocks Telegram API).*
