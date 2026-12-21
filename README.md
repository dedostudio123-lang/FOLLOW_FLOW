FOLLOW_FLOW Web + Telegram (updated)
Deploy as Render Web Service (Node), NOT Static Site.
Build: npm install
Start: npm start

Render Environment Variables:
BOT_TOKEN = token from @BotFather (keep secret)
CHAT_ID = your Telegram chat ID

The site submits username, phone number, optional display name, and selected package.
server.js sends these details to Telegram through the server; the token is never exposed in browser code.

Troubleshooting Telegram:
1. Open your bot in Telegram and press Start or send /start.
2. To find your personal chat ID, message your bot, then visit:
   https://api.telegram.org/botYOUR_TOKEN/getUpdates
   Replace YOUR_TOKEN privately with the bot token. Find message.chat.id in the response.
3. In Render Environment, set BOT_TOKEN and CHAT_ID exactly as the variable names, then save and redeploy.
4. For a group chat, add the bot to the group and send a message there first; get the group chat.id from getUpdates (often a negative number).
5. Render Logs will show Telegram's error code/description if Telegram rejects the send.

Never publish BOT_TOKEN in GitHub or frontend JavaScript. If exposed, revoke it with BotFather and generate a new one.
