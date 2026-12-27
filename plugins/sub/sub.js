import { createRequire } from "node:module";
const require = createRequire(import.meta.url);

const MENU_IMG = "https://files.catbox.moe/622iwo.jpg";
const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const handler = async (m, { conn, text, command, cli }) => {
  try { await m.react("⚙️"); } catch {}

  const { subs } = require("../../system/sub.js");
  if (!subs) {
    try { await m.react("❌"); } catch {}
    return m.reply("🪻 نظام البوتات الفرعية مش جاهز حالياً.");
  }

  const list = subs.list() || [];
  if (list.length >= 15) {
    try { await m.react("❌"); } catch {}
    return m.reply("🪻 العدد اكتمل، الحد الأقصى 15 بوت فرعي.");
  }

  let digits = text?.trim().replace(/\D/g, "");
  if (!digits) {
    digits = m.jid?.split("@")[0]?.split(":")[0]?.replace(/\D/g, "");
  }

  if (!digits) {
    try { await m.react("🪻"); } catch {}
    return m.reply(
      `*⪩ طريقة الاستخدام ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ اكتب الأمر وبعده رقمك مع رمز الدولة\n` +
      `⦑ ➋ ⦒ ⦂ مثال ↜ ⟦ .${command} 2010xxxxxxxx ⟧\n\n` +
      `${SEP}`
    );
  }

  if (subs.get(digits)?.connected) {
    try { await m.react("🪻"); } catch {}
    return m.reply(`🪻 الرقم ده مربوط عندنا بالفعل ↜ ⟦ ${digits} ⟧`);
  }

  const code = await subs.addBot(digits);
  if (!code) {
    try { await m.react("❌"); } catch {}
    return m.reply("🪻 ما قدرت أجيب كود الربط. اتأكد من الرقم وجرّب تاني.");
  }

  const senderNum = m.sender.split("@")[0].split(":")[0];
  const status = {
    key: {
      participant: `${senderNum}@s.whatsapp.net`,
      remoteJid: "status@broadcast",
      fromMe: false,
    },
    message: {
      contactMessage: {
        displayName: `${m.pushName || "User"}`,
        vcard: `BEGIN:VCARD\nVERSION:3.0\nFN:${m.pushName || "User"}\nitem1.TEL;waid=${senderNum}:${senderNum}\nEND:VCARD`,
      },
    },
    participant: "0@s.whatsapp.net",
  };

  const botImg = cli?.config?.info?.images?.[1] || cli?.config?.info?.images?.[0] || MENU_IMG;

  try { await m.react("🪻"); } catch {}

  await conn.buttonV2(
    m.chat,
    {
      text:
        `*⪩ ربـط الـبـوت ↯ •*\n${SEP}\n\n` +
        `⦑ 📱 ⦒ ⦂ الرقم ↜ ⟦ ${digits} ⟧\n` +
        `⦑ 🔑 ⦒ ⦂ كود الربط ↜ ⟦ ${code} ⟧\n\n` +
        `${SEP}\n` +
        `⦑ 📌 ⦒ ⦂ الخطوات: افتح واتساب ← الأجهزة المرتبطة ← ربط جهاز ← الربط بكود الهاتف\n` +
        `⦑ ⏳ ⦒ ⦂ الكود بيخلص بعد دقائق، فادخله بسرعة\n\n` +
        `${SEP}`,
      image: botImg,
      contextInfo: cli?.config?.info?.channel,
      buttons: [
        {
          name: "cta_copy",
          buttonParamsJson: JSON.stringify({
            display_text: "نسخ الكود 🔑",
            copy_code: code,
          }),
        },
      ],
    },
    { quoted: status }
  );

  for (let i = 0; i < 20; i++) {
    await sleep(3000);
    if (subs.get(digits)?.connected) {
      return conn.linkPreview(
        m.chat,
        {
          text:
            `*⪩ تـم الـربـط بـنـجـاح 🎉*\n${SEP}\n\n` +
            `⦑ 📱 ⦒ ⦂ الرقم ↜ ⟦ ${digits} ⟧\n` +
            `⦑ 🤖 ⦒ ⦂ الحالة ↜ ⟦ البوت جاهز يشتغل معاك ✅ ⟧\n\n` +
            `${SEP}\n` +
            `أهلاً بيك في RICO، بالتوفيق ومرحباً بيك دائماً 🪻`,
          url: botImg,
          height: 438,
          width: 734,
          title: "𝐑𝐈𝐂𝐎 𝐁𝐎𝐓 🪻",
          description: "نظام البوتات الفرعية",
        },
        { quoted: status }
      );
    }
  }

  await conn.sendMessage(
    m.chat,
    {
      text: "⏳ انتهى وقت الربط. اطلب كود جديد بالأمر وجرّب تاني.",
      contextInfo: cli?.config?.info?.channel,
    },
    { quoted: m }
  );
};

handler.usage = ["تنصيب"];
handler.command = ["تنصيب"];
handler.category = "sub";

export default handler;
