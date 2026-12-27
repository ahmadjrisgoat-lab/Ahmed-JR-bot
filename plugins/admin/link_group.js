const handler = async (m, { conn, cli }) => {
  await m.react("⏳").catch(() => {});

  const code = await conn.groupInviteCode(m.chat);
  const url = `https://chat.whatsapp.com/${code}`;

  await conn.sendMessage(
    m.chat,
    {
      text:
        `*⪩ رابط الـجـروب ↯ •*\n` +
        `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n\n` +
        `⦑ 🔗 ⦒ ⦂ ${url}\n\n` +
        `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄`,
      contextInfo: cli?.config?.info?.channel,
    },
    { quoted: m }
  );

  await m.react("✅").catch(() => {});
};

handler.usage = ["لينك"];
handler.command = ["لينك"];
handler.category = "admins";
handler.group = true;
handler.admin = true;
handler.botAdmin = true;

export default handler;
