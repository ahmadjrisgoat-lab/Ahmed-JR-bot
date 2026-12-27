import os from "os";

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";
const MB = 1024 * 1024;

const handler = async (m, { conn, cli }) => {
  await m.react("⚙️").catch(() => {});
  try {
    const usedMb = (process.memoryUsage().rss / MB).toFixed(1);
    const freeMb = (os.freemem() / MB).toFixed(1);

    const txt =
      `*⪩ اسـتـهـلاك الـرام ↯ •*\n${SEP}\n\n` +
      `⦑ 📥 ⦒ ⦂ الـمسـتـخـدم ↜ ⟦ ${usedMb}MB ⟧\n` +
      `⦑ 📤 ⦒ ⦂ الـمتـبـقـي ↜ ⟦ ${freeMb}MB ⟧\n\n` +
      `${SEP}`;

    await conn.sendMessage(
      m.chat,
      {
        text: txt,
        contextInfo: cli?.config?.info?.channel,
        mentions: [m.sender],
      },
      { quoted: m }
    );
    await m.react("🪻").catch(() => {});
  } catch (e) {
    await m.react("❌").catch(() => {});
    await m.reply(`*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${e.message}\n\n${SEP}`);
  }
};

handler.command = ["الرام", "ram"];
handler.category = "info";
handler.usage = ["ram"];

export default handler;
