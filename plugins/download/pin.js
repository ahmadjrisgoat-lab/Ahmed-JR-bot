// Pinterest downloader. Uses the external downloader endpoint (same as the Reze bot).

import axios from "axios";

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";

const handler = async (m, { conn, text, cli }) => {
  await m.react("⚙️").catch(() => {});
  const info = { contextInfo: cli?.config?.info?.channel };
  const url = (text || "").trim();

  if (!url || !/pinterest\.com|pin\.it/i.test(url)) {
    await m.react("❌").catch(() => {});
    return m.reply(
      `*⪩ طريقة الاستخدام ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ .بنترست ↜ ⟦ ابعت رابط بنترست ⟧\n\n` +
      `${SEP}`
    );
  }

  try {
    const { Api } = await import("rico-lite");
    const union = await Api.name("union-v");
    const data = await union.url("/download/pinterest", { url });

    if (!data?.status || !data?.media?.length) {
      await m.react("❌").catch(() => {});
      return m.reply(
        `*⪩ ما لقيت نتيجة ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ الرابط ده ما فيهو وسائط قابلة للتحميل\n\n${SEP}`
      );
    }

    for (const item of data.media) {
      try {
        const r = await axios.get(item.url, { responseType: "arraybuffer", timeout: 120000 });
        const buf = Buffer.from(r.data);

        if (item.type === "image") {
          await conn.sendMessage(m.chat, { image: buf, ...info }, { quoted: m });
        } else if (item.type === "video") {
          await conn.sendMessage(m.chat, { video: buf, mimetype: "video/mp4", ...info }, { quoted: m });
        }
      } catch (err) {
        console.error("خطأ في عنصر بنترست:", err);
      }
    }
    await m.react("🪻").catch(() => {});
  } catch (e) {
    console.error("خطأ في بنترست:", e);
    await m.react("❌").catch(() => {});
    await m.reply(`*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${e.message}\n\n${SEP}`);
  }
};

handler.command = ["بنتر", "بنترست", "pinterest", "pin"];
handler.usage = ["بنترست"];
handler.category = "downloads";

export default handler;
