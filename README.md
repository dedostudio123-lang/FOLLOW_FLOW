FOLLOW_FLOW Web + Telegram
Deploy as Render Web Service (Node), NOT Static Site.
Build: npm install
Start: npm start
Environment variables in Render:
BOT_TOKEN = your Telegram bot token (keep secret)
CHAT_ID = your Telegram chat ID
Files in public are the frontend; server.js sends username/display/package to Telegram.
No password field or credential collection.
