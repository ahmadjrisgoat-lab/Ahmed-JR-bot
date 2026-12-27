const handler = async (m, { conn, cli }) => {
  if (!m.quoted) {
    return conn.sendMessage(
      m.chat,
      { text: "🪻: رد على الرسالة اللي عايز تحذفها أولاً", contextInfo: cli?.config?.info?.channel },
      { quoted: m }
    );
  }

  await conn.sendMessage(m.chat, { delete: m.quoted.key });
  await conn.sendMessage(m.chat, { delete: m.key });
};

handler.usage = ["حذف"];
handler.command = ["حذف"];
handler.category = "admins";
handler.group = true;
handler.admin = true;
handler.botAdmin = true;

export default handler;
