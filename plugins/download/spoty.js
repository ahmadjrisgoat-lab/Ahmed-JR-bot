// Spotify link helper. Song downloads are NOT supported (copyright).
// This only validates the link and points to the official Spotify page.

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";

const handler = async (m, { cli, text }) => {
  await m.react("⚙️").catch(() => {});
  const info = { contextInfo: cli?.config?.info?.channel };
  const url = (text || "").trim();

  if (!url || !/spotify\.com|spoti\.fi/i.test(url)) {
    await m.react("❌").catch(() => {});
    return m.reply(
      `*⪩ طريقة الاستخدام ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ .سبوتي ↜ ⟦ ابعت رابط سبوتي فاي ⟧\n` +
      `⦑ ➋ ⦒ ⦂ مثال ↜ ⟦ .سبوتي https://open.spotify.com/track/... ⟧\n\n` +
      `${SEP}`
    );
  }

  await m.react("🪻").catch(() => {});
  return m.reply(
    `*⪩ سـبـوتـي فـاي ↯ •*\n${SEP}\n\n` +
    `⦑ ➊ ⦒ ⦂ تحميل الأغاني من سبوتي غير مدعوم\n` +
    `⦑ ➋ ⦒ ⦂ افتح الرابط الرسمي ↜ ⟦ ${url} ⟧\n\n` +
    `${SEP}`
  );
};

handler.command = ["سبوتي", "spotify"];
handler.usage = ["سبوتي"];
handler.category = "downloads";

export default handler;
