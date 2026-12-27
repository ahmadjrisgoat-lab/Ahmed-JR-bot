const clean = (j) => (typeof j === "string" ? j.replace(/:\d+(?=@)/, "") : j);

const handler = async (m, { conn }) => {
  const target = m.quoted?.sender || m.mentionedJid?.[0];
  if (!target) {
    return conn.sendMessage(m.chat, { text: "🪻: رد على رسالته أو منشنه أولاً" }, { quoted: m });
  }

  await conn.groupParticipantsUpdate(m.chat, [clean(target)], "demote");
  await conn.sendMessage(m.chat, { text: "🪻: تم، شلت اشرافه الحين" }, { quoted: m });
};

handler.usage = ["خفض"];
handler.command = ["خفض", "demote"];
handler.category = "admins";
handler.group = true;
handler.admin = true;
handler.botAdmin = true;

export default handler;
