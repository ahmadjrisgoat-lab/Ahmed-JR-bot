const clean = (j) => (typeof j === "string" ? j.replace(/:\d+(?=@)/, "") : j);

const handler = async (m, { conn, cli }) => {
  const target = m.quoted?.sender || m.mentionedJid?.[0];

  if (!target) {
    return conn.sendMessage(
      m.chat,
      { text: "🪻: رد على الرسالة أو منشنه أولاً", contextInfo: cli?.config?.info?.channel },
      { quoted: m }
    );
  }

  await conn.groupParticipantsUpdate(m.chat, [clean(target)], "remove");
  await conn.sendMessage(
    m.chat,
    { text: "🪻: تم، طردته لك", contextInfo: cli?.config?.info?.channel },
    { quoted: m }
  );

  if (m.quoted) {
    await conn.sendMessage(m.chat, { delete: m.quoted.key }).catch(() => {});
  }
};

handler.usage = ["طرد"];
handler.command = ["طرد", "kick"];
handler.category = "admins";
handler.group = true;
handler.admin = true;
handler.botAdmin = true;

export default handler;
