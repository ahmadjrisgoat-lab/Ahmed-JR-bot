const handler = async (m, { text, conn }) => {
  try {
    const meta = await conn.groupMetadata(m.chat);
    const mentions = meta.participants.map((p) => p.id);

    if (m.quoted) {
      const forward = m.quoted.fakeObj ?? m.quoted.vM ?? {
        key: { remoteJid: m.chat, fromMe: false, id: m.quoted.id, participant: m.quoted.sender },
        message: m.quoted.message,
      };
      return await conn.sendMessage(m.chat, { forward, mentions });
    }

    await conn.sendMessage(m.chat, { text: text || "ﷺ", mentions });
  } catch (err) {
    await m.reply(err.message);
  }
};

handler.usage = ["مخفي"];
handler.command = ["مخفي", "h"];
handler.category = "admins";
handler.group = true;
handler.admin = true;
handler.usePrefix = false;

export default handler;
