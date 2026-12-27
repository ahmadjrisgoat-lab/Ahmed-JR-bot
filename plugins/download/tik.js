// TikTok downloader. Uses the external downloader endpoint (same as the Reze bot).

import axios from "axios";

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";

const handler = async (m, { conn, text, cli }) => {
  await m.react("⚙️").catch(() => {});
  const info = { contextInfo: cli?.config?.info?.channel };
  const url = (text || "").trim();

  if (!url || !/tiktok\.com|vt\.tiktok/i.test(url)) {
    await m.react("❌").catch(() => {});
    return m.reply(
      `*⪩ طريقة الاستخدام ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ .تيكتوك ↜ ⟦ ابعت رابط تيك توك ⟧\n\n` +
      `${SEP}`
    );
  }

  try {
    const { Api } = await import("rico-lite");
    const union = await Api.name("union-v");
    const data = await union.url("/download/tiktok", { url });

    if (!data?.status || !data?.url) {
      await m.react("❌").catch(() => {});
      return m.reply(
        `*⪩ ما لقيت نتيجة ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ الفيديو ده ما متاح للتحميل من تيك توك\n\n${SEP}`
      );
    }

    let video = null;
    try {
      const res = await axios.get(data.url, {
        responseType: "arraybuffer",
        timeout: 120000,
        maxRedirects: 10,
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/138.0.0.0 Safari/537.36",
          Accept: "video/mp4,video/*;q=0.9,*/*;q=0.8",
          Referer: "https://www.tiktok.com/",
        },
      });
      const type = res.headers["content-type"] || "";
      if (type.includes("video") || type.includes("octet-stream") || type.includes("mp4")) {
        video = Buffer.from(res.data);
      }
    } catch (err) {
      console.error("فشل تحميل فيديو تيك توك:", err.message);
    }

    if (video && video.length > 1024) {
      await conn.sendMessage(
        m.chat,
        { video, caption: `*⪩ تـم الـتـحـمـيـل ↯ •*\n${SEP}`, mimetype: "video/mp4", ...info },
        { quoted: m }
      );
    } else {
      // Fallback: send the direct link when the file can't be fetched here.
      await conn.sendMessage(
        m.chat,
        { text: `*⪩ الـفـيـديـو جـاهـز ↯ •*\n${SEP}\n\n⦑ 🔗 ⦒ ⦂ ${data.url}\n\n${SEP}`, ...info },
        { quoted: m }
      );
    }
    await m.react("🪻").catch(() => {});
  } catch (e) {
    console.error("خطأ في تيك توك:", e);
    await m.react("❌").catch(() => {});
    await m.reply(`*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${e.message}\n\n${SEP}`);
  }
};

handler.command = ["تيك", "تيكتوك", "tiktok", "tik"];
handler.usage = ["تيكتوك"];
handler.category = "downloads";

export default handler;
