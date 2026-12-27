<p align="center">
  <img src="https://files.catbox.moe/622iwo.jpg" alt="RICO Bot" width="180" style="border-radius:50%">
</p>

<h1 align="center">RICO Bot</h1>

<p align="center">بوت واتساب مبني على <b>RICO Lite</b></p>

---

## التشغيل على Render

| الإعداد | القيمة |
|---|---|
| Build Command | `npm install` |
| Start Command | `node index.js` |

**متغيرات البيئة (Environment):**

| الاسم | القيمة |
|---|---|
| `NODE_VERSION` | `22` |
| `PAIR_NUMBER` | رقم البوت بدون `+` ولا مسافات |
| `OWNER_JID` | رقمك بالشكل `249xxxxxxxxx@s.whatsapp.net` |

بعد النشر، كود الربط بيظهر في اللوجز. أدخله من واتساب: **الأجهزة المرتبطة ← ربط جهاز ← الربط برقم الهاتف**.

## الأوامر

| الأمر | الوصف |
|---|---|
| `.hello` / `.هلا` | تجربة إن البوت شغال |

## إضافة أمر جديد

ضيف ملف جديد في مجلد `plugins/`، مثلاً `plugins/ping.js`:

```js
const handler = async (m, { conn }) => {
  await m.reply("pong 🏓");
};

handler.command = ["ping"];
handler.category = "general";
handler.usage = ["ping"];

export default handler;
```

## الملفات

```
index.js        نقطة التشغيل
plugins/        الأوامر (كل ملف أمر)
package.json
.gitignore
```

---

<p align="center">مبني على <a href="https://github.com/khaldq286-cell/rico-lite">RICO Lite</a></p>
