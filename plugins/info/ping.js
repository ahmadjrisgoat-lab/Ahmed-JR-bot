// Response-speed check: measures how long a message round-trip takes.
// Replaces the older ping.js; keeps all of its command names.

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";
const IMG = "https://files.catbox.moe/622iwo.jpg";

const handler = async (m, { conn, cli }) => {
  await m.react("⚙️").catch(() => {});
  try {
    const start = process.hrtime.bigint();
    await conn.sendMessage(m.chat, { text: "🏓 ..." });
    const end = process.hrtime.bigint();
    const ping = Number(end - start) / 1e6;

    const msg =
      `*⪩ سـرعـة الـبـوت ↯ •*\n${SEP}\n\n` +
      `⦑ ⚡ ⦒ ⦂ الاسـتـجـابـة ↜ ⟦ ${ping.toFixed(2)}ms ⟧\n\n` +
      `${SEP}`;

    await conn.linkPreview(
      m.chat,
      {
        text: msg,
        url: IMG,
        height: 438,
        width: 734,
        title: "𝐑𝐈𝐂𝐎 𝐁𝐎𝐓 🪻 | 𝐏𝐢𝐧𝐠",
        description: "𝚃𝚎𝚜𝚝𝚒𝚗𝚐 𝚝𝚑𝚎 𝚋𝚘𝚝'𝚜 𝚜𝚙𝚎𝚎𝚍",
        contextInfo: cli?.config?.info?.channel,
      },
      { quoted: m }
    );
    await m.react("🪻").catch(() => {});
  } catch (e) {
    await m.react("❌").catch(() => {});
    await m.reply(`*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${e.message}\n\n${SEP}`);
  }
};

handler.command = ["ping", "بنج", "بنغ"];
handler.category = "info";
handler.usage = ["ping"];

export default handler;
