require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Prefer environment variables. Fallback to the values that were in the original Android app
// so the site works immediately after deploy.
const BOT_TOKEN = process.env.BOT_TOKEN || '9104618374:AAFiiIakC-dYCdq7Nw6IApWGSy5yrXrlzL0';
const CHAT_ID   = process.env.CHAT_ID   || '6970092473';

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'FOLLOW FLOW',
    telegramConfigured: Boolean(BOT_TOKEN && CHAT_ID)
  });
});

// Submit order
app.post('/api/order', async (req, res) => {
  try {
    const { username, phone, pack } = req.body || {};

    // Validation
    if (!username || typeof username !== 'string' || username.trim().length < 2) {
      return res.status(400).json({ success: false, message: 'أدخل اسم مستخدم صحيح' });
    }
    if (!phone || typeof phone !== 'string' || phone.trim().length < 8) {
      return res.status(400).json({ success: false, message: 'أدخل رقم هاتف صحيح' });
    }
    const allowedPacks = [100, 200, 300, 500, 1000, 5000];
    const selectedPack = parseInt(pack, 10);
    if (!allowedPacks.includes(selectedPack)) {
      return res.status(400).json({ success: false, message: 'اختر باقة صحيحة' });
    }

    const cleanUsername = username.trim().replace(/^@/, '');
    const cleanPhone = phone.trim();

    if (!BOT_TOKEN || !CHAT_ID) {
      console.error('BOT_TOKEN or CHAT_ID is missing');
      return res.status(500).json({
        success: false,
        message: 'الخدمة غير مهيأة حالياً (BOT_TOKEN / CHAT_ID).'
      });
    }

    const message =
      `طلب جديد من FOLLOW FLOW 🌐\n\n` +
      `👤 اسم المستخدم: @${cleanUsername}\n` +
      `📱 رقم الهاتف: ${cleanPhone}\n` +
      `📦 الباقة: ${selectedPack} متابع\n` +
      `⏰ الوقت: ${new Date().toLocaleString('ar-EG', { timeZone: 'Africa/Cairo' })}\n` +
      `────────────────\n` +
      `حالة الطلب: تم استلام الطلب.`;

    const telegramUrl = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;

    const response = await fetch(telegramUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: CHAT_ID,
        text: message
      })
    });

    const data = await response.json();

    if (data.ok) {
      console.log('Telegram message sent successfully for @' + cleanUsername);
      return res.json({
        success: true,
        message: 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.'
      });
    } else {
      console.error('Telegram API error:', JSON.stringify(data));
      return res.status(500).json({
        success: false,
        message: 'تعذّر إرسال الطلب إلى تيليغرام. (' + (data.description || 'خطأ غير معروف') + ')'
      });
    }
  } catch (err) {
    console.error('Order error:', err);
    return res.status(500).json({
      success: false,
      message: 'حدث خطأ في الخادم. حاول مرة أخرى.'
    });
  }
});

// Fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`FOLLOW FLOW server running on port ${PORT}`);
  console.log(`Telegram configured: ${Boolean(BOT_TOKEN && CHAT_ID)}`);
});
