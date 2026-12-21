# FOLLOW FLOW 🌐

موقع إلكتروني بسيط وأنيق لطلب متابعين إنستغرام.

المستخدم يدخل اسم المستخدم + رقم الهاتف، يختار الباقة، ويتم إرسال الطلب مباشرة إلى بوت تيليغرام خاص بصاحب المشروع.

---

## المميزات

- واجهة عربية RTL بتصميم Liquid Glass عصري
- لا يطلب كلمة مرور إنستغرام
- إرسال فوري للطلبات إلى تيليغرام
- متوافق مع الجوال والحاسوب
- جاهز للاستضافة على Render

---

## الباقات المتاحة

| الباقة   | المتابعون |
|----------|-----------|
| باقة 1   | 100       |
| باقة 2   | 200       |
| باقة 3   | 300       |
| باقة 4   | 500       |
| باقة 5   | 1000      |
| باقة 6   | 5000      |

---

## التشغيل المحلي

```bash
# 1. تثبيت الحزم
npm install

# 2. إنشاء ملف البيئة
cp .env.example .env

# 3. عدّل ملف .env وضع القيم الحقيقية:
# BOT_TOKEN=توكن_البوت_من_BotFather
# CHAT_ID=ايدي_الشات_الخاص_بك

# 4. تشغيل السيرفر
npm start
```

افتح المتصفح على: [http://localhost:3000](http://localhost:3000)

---

## رفع المشروع على GitHub

```bash
# من داخل مجلد المشروع
git init
git add .
git commit -m "Initial commit - FOLLOW FLOW website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/follow-flow.git
git push -u origin main
```

> تأكد أن ملف `.env` موجود في `.gitignore` ولا يُرفع أبداً.

---

## الاستضافة على Render

1. ادخل إلى [https://render.com](https://render.com) وسجّل الدخول (حساب GitHub).
2. اضغط **New +** → **Web Service**.
3. اربط مستودع GitHub الخاص بالمشروع.
4. الإعدادات:
   - **Name**: `follow-flow` (أو أي اسم)
   - **Runtime**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Instance Type**: Free
5. في قسم **Environment** أضف المتغيرات:
   - `BOT_TOKEN` = توكن البوت
   - `CHAT_ID` = ايدي الشات
6. اضغط **Create Web Service**.

بعد دقائق سيعطيك رابطاً مثل:  
`https://follow-flow-xxxx.onrender.com`

---

## كيفية الحصول على BOT_TOKEN و CHAT_ID

### 1. إنشاء بوت تيليغرام
1. افتح تيليغرام وابحث عن `@BotFather`
2. أرسل `/newbot` واتبع التعليمات
3. انسخ الـ **Token** الذي يعطيك إياه

### 2. معرفة CHAT_ID
1. ابحث عن البوت الذي أنشأته وابدأ محادثة معه (`/start`)
2. أرسل أي رسالة للبوت
3. افتح هذا الرابط في المتصفح (ضع التوكن مكانه):
   ```
   https://api.telegram.org/bot<TOKEN>/getUpdates
   ```
4. ابحث عن `"chat":{"id": 123456789}` — هذا هو الـ CHAT_ID

---

## هيكل المشروع

```
follow-flow/
├── public/
│   ├── index.html      # الواجهة
│   ├── styles.css      # التصميم
│   ├── app.js          # منطق الواجهة
│   └── icon.png        # أيقونة الموقع
├── server.js           # سيرفر Express + إرسال تيليغرام
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## ملاحظات أمنية مهمة

- لا تضع `BOT_TOKEN` داخل كود الواجهة الأمامية أبداً.
- استخدم دائماً متغيرات البيئة (Environment Variables) على Render.
- لا ترفع ملف `.env` إلى GitHub.

---

صُنع بحب لـ FOLLOW FLOW ✨
