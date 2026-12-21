require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Telegram config from environment variables (safer)
const BOT_TOKEN = process.env.BOT_TOKEN || '';
const CHAT_ID = process.env.CHAT_ID || '';

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'FOLLOW FLOW' });
});

// Submit order
app.post('/api/order', async (req, res) => {
  try {
    const { username, phone, pack } = req.body;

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
        message: 'الخدمة غير مهيأة حالياً. تواصل مع صاحب الموقع.'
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
        text: message,
        parse_mode: 'HTML'
      })
    });

    const data = await response.json();

    if (data.ok) {
      return res.json({
        success: true,
        message: 'تم إرسال طلبك بنجاح! سنتواصل معك قريباً.'
      });
    } else {
      console.error('Telegram error:', data);
      return res.status(500).json({
        success: false,
        message: 'تعذّر إرسال الطلب. حاول مرة أخرى لاحقاً.'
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

// Fallback to index.html for SPA-like behavior
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`FOLLOW FLOW server running on port ${PORT}`);
});
