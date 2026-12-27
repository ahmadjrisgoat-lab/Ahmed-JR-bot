const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";

const handler = async (m, { conn, text, command }) => {
  const sub = globalThis.subBots;

  if (!sub || typeof sub.list !== "function")
    return m.reply(
      `*⪩ مفيش بوتات فرعية متاحة ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ تأكد إن البوتات الفرعية متصلة\n\n` +
      `${SEP}`
    );

  if (!text || !text.trim())
    return m.reply(
      `*⪩ طريقة الاستخدام ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ .${command} ↜ ⟦ رابط_القناة ⟧\n` +
      `⦑ ➋ ⦒ ⦂ مثال ↜ ⟦ .${command} https://whatsapp.com/channel/CODE ⟧\n\n` +
      `${SEP}`
    );

  const match = text.trim().match(/whatsapp\.com\/channel\/([A-Za-z0-9]+)/);
  if (!match)
    return m.reply(
      `*⪩ رابط غير صالح ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ الرابط لازم يكون بالشكل ده ↜ ⟦ https://whatsapp.com/channel/CODE ⟧\n\n` +
      `${SEP}`
    );

  const channelCode = match[1];

  const accounts = await sub.list();
  if (!accounts.length)
    return m.reply(
      `*⪩ مفيش حسابات متصلة ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ ضيف بوت فرعي الأول\n\n` +
      `${SEP}`
    );

  const statusMsg = await m.reply(`⏳ جاري المتابعة من ${accounts.length} حساب...`);

  const results = [];
  for (const bot of accounts) {
    const name = bot.phone || bot.id;
    if (!(bot.socket && typeof bot.socket === "function" && bot.connected)) {
      results.push({ name, success: false, error: "مش متصل" });
      continue;
    }
    try {
      const sock = await bot.socket();
      const meta = await sock.newsletterMetadata("invite", channelCode);
      await sock.newsletterFollow(meta.id);
      results.push({ name, success: true });
    } catch (err) {
      results.push({ name, success: false, error: err.message });
    }
  }

  const ok = results.filter((r) => r.success).length;
  const fail = results.length - ok;

  let report =
    `*⪩ نتيجة المتابعة ↯ •*\n${SEP}\n\n` +
    `⦑ ➊ ⦒ ⦂ القناة ↜ ⟦ ${channelCode} ⟧\n` +
    `⦑ ➋ ⦒ ⦂ نجح ↜ ⟦ ${ok} ⟧\n` +
    `⦑ ➌ ⦒ ⦂ فشل ↜ ⟦ ${fail} ⟧\n` +
    `⦑ ➍ ⦒ ⦂ الإجمالي ↜ ⟦ ${results.length} ⟧\n\n` +
    `*⪩ التفاصيل ↯ •*\n${SEP}\n\n`;
  for (const r of results)
    report += r.success ? `✅ ${r.name}\n` : `❌ ${r.name} — ${r.error}\n`;
  report += `\n${SEP}`;

  try {
    await conn.sendMessage(m.chat, { text: report, edit: statusMsg.key });
  } catch {
    await m.reply(report);
  }
};

handler.command = ["فولو"];
handler.usage = ["فولو"];
handler.category = "sub";
handler.owner = true;

export default handler;
