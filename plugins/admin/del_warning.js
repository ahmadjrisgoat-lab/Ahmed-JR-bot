const clean = (j) => (typeof j === "string" ? j.replace(/:\d+(?=@)/, "") : j);

const handler = async (m, { conn, cli, command }) => {
  global.db ??= {};
  global.db.groups ??= {};
  global.db.groups[m.chat] ??= {};
  global.db.groups[m.chat].warning ??= {};

  const warn = global.db.groups[m.chat].warning;
  const target = m.quoted?.sender || m.mentionedJid?.[0];
  const tag = (j) => clean(j).split("@")[0];

  if (!target) {
    return conn.sendMessage(
      m.chat,
      {
        text:
          `*⪩ طريقة الاستخدام: ↯ •*\n` +
          `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n\n` +
          `⦑ ➊ ⦒ ⦂ رد على رسالة العضو أو منشنه\n` +
          `⦑ ➋ ⦒ ⦂ .${command} @العضو ↜ ⟦ تصفير جميع الإنذارات ⟧\n\n` +
          `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄`,
        contextInfo: cli?.config?.info?.channel,
      },
      { quoted: m }
    );
  }

  const current = Math.max(0, warn[clean(target)] ?? 0);
  if (current <= 0) {
    return conn.sendMessage(
      m.chat,
      {
        text: `🪻: العضو @${tag(target)} ما عنده أي إنذارات أصلاً.`,
        mentions: [target],
        contextInfo: cli?.config?.info?.channel,
      },
      { quoted: m }
    );
  }

  delete warn[clean(target)];
  global.saveDB?.();

  await conn.sendMessage(
    m.chat,
    {
      text:
        `*⪩ ✅ تصفير الإنذارات ↯ •*\n` +
        `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n\n` +
        `⦑ 👤 ⦒ ⦂ @${tag(target)}\n` +
        `⦑ 📊 ⦒ ⦂ الإنذارات الآن ↜ ⟦ 0 من 3 ⟧\n\n` +
        `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄`,
      mentions: [target],
      contextInfo: cli?.config?.info?.channel,
    },
    { quoted: m }
  );
};

handler.usage = ["ازالة_انذار"];
handler.command = ["ازالة_انذار", "حذف_انذار", "تصفير_انذارات", "unwarn", "delwarn"];
handler.category = "admins";
handler.group = true;
handler.admin = true;

export default handler;
