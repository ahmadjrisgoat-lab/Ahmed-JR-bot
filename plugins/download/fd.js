// Facebook video downloader.
// Uses the external AI/downloader endpoint (same one as the Reze bot), not custom scraping.

import axios from "axios";

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";

const handler = async (m, { conn, text, cli }) => {
  await m.react("⚙️").catch(() => {});
  const info = { contextInfo: cli?.config?.info?.channel };
  const url = (text || "").trim();

  if (!url || !/facebook\.com|fb\.watch|fb\.com/i.test(url)) {
    await m.react("❌").catch(() => {});
    return m.reply(
      `*⪩ طريقة الاستخدام ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ .فيسبوك ↜ ⟦ ابعت رابط فيديو من فيسبوك ⟧\n\n` +
      `${SEP}`
    );
  }

  try {
    const { Api } = await import("rico-lite");
    const union = await Api.name("union-v");
    const data = await union.url("/downloader/facebook", { url });

    if (!data?.status || !data?.downloads?.length) {
      await m.react("❌").catch(() => {});
      return m.reply(
        `*⪩ ما لقيت نتيجة ↯ •*\n${SEP}\n\n` +
        `⦑ ➊ ⦒ ⦂ الفيديو ده ما متاح للتحميل من فيسبوك\n\n` +
        `${SEP}`
      );
    }

    const best = data.downloads[0];
    const videoRes = await axios.get(best.url, {
      responseType: "arraybuffer",
      timeout: 120000,
    });
    const video = Buffer.from(videoRes.data);

    const caption =
      `*⪩ تـحـمـيـل فـيـسـبـوك ↯ •*\n${SEP}\n\n` +
      `⦑ 🎬 ⦒ ⦂ العنوان ↜ ⟦ ${data.title || "Facebook Video"} ⟧\n` +
      `⦑ ⏱️ ⦒ ⦂ المدة ↜ ⟦ ${data.duration || "?"} ⟧\n` +
      `⦑ 🎞️ ⦒ ⦂ الجودة ↜ ⟦ ${best.quality || "?"} ⟧\n\n` +
      `${SEP}`;

    await conn.sendMessage(
      m.chat,
      { video, caption, mimetype: "video/mp4", ...info },
      { quoted: m }
    );
    await m.react("🪻").catch(() => {});
  } catch (e) {
    console.error("خطأ في فيسبوك:", e);
    await m.react("❌").catch(() => {});
    await m.reply(`*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${e.message}\n\n${SEP}`);
  }
};

handler.command = ["فيسبوك", "facebook", "fb", "فيس"];
handler.usage = ["فيسبوك"];
handler.category = "downloads";

export default handler;
