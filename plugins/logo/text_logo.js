// Text logo generator. Each command maps to a TextPro effect.
// Uses the same scraper family as the rest of the RICO stack (rico-lite).

import axios from "axios";

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";

const EFFECTS = {
  "عميق": "deepsea",
  "رعب": "horror",
  "بينك": "pink",
  "حلوى": "candy",
  "كريسماس": "christmas",
  "فاخر": "luxury",
  "سماء": "sky",
  "حديد": "steel",
  "صمغ": "glue",
  "قماش": "fabric",
  "ترانسفورمر": "transformer",
  "سام": "toxic",
  "قديم": "ancient",
  "رعد": "thunder",
  "قوسقزح": "graphy",
  "نيون": "neon",
  "ثلج": "frozen",
  "لوجو_ناروتو": "naruto",
  "لوجو_بوكيمون": "pokemon",
  "لوجو_باتمان": "batman",
  "منقوش": "engraved",
};

const handler = async (m, { conn, text, command, cli }) => {
  await m.react("⚙️").catch(() => {});
  const info = { contextInfo: cli?.config?.info?.channel };

  const effect = EFFECTS[command];
  if (!effect) return;

  if (!text || !text.trim()) {
    await m.react("❌").catch(() => {});
    return m.reply(
      `*⪩ طريقة الاستخدام ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ .${command} ↜ ⟦ النص ⟧\n` +
      `⦑ ➋ ⦒ ⦂ مثال ↜ ⟦ .${command} venom ⟧\n\n` +
      `${SEP}`
    );
  }

  try {
    const { Scrape } = await import("rico-lite");
    const result = await Scrape.textpro(effect, text);
    const logoUrl = result?.image;
    if (!logoUrl) throw new Error("فشل في جلب الصورة");

    const response = await axios.get(logoUrl, {
      responseType: "arraybuffer",
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
        Accept: "image/avif,image/webp,image/apng,*/*;q=0.8",
        "accept-language": "ar-EG,ar;q=0.9,en-US;q=0.8,en;q=0.7",
      },
    });

    await conn.sendMessage(
      m.chat,
      {
        image: Buffer.from(response.data),
        caption:
          `*⪩ تـم إنـشـاء الـلـوجـو ↯ •*\n${SEP}\n\n` +
          `⦑ ➊ ⦒ ⦂ الـنـص ↜ ⟦ ${text} ⟧\n` +
          `⦑ ➋ ⦒ ⦂ الـتـأثـيـر ↜ ⟦ ${effect} ⟧\n\n` +
          `${SEP}`,
        ...info,
      },
      { quoted: m }
    );
    await m.react("🪻").catch(() => {});
  } catch (e) {
    await m.react("❌").catch(() => {});
    await m.reply(`*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${e.message}\n\n${SEP}`);
  }
};

handler.command = Object.keys(EFFECTS);
handler.usage = Object.keys(EFFECTS);
handler.category = "logos";

export default handler;
