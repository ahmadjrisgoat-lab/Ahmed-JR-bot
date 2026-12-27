const handler = async (m, { conn, text }) => {
  const number = (text || "").replace(/\D/g, "");

  if (!number) {
    return m.reply(
      `*⪩ اضـافـة عـضـو ↯ •*\n` +
      `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n\n` +
      `⦑ ➊ ⦒ ⦂ .اضافة 249xxxxxxxxx\n\n` +
      `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄`
    );
  }

  const jid = `${number}@s.whatsapp.net`;
  await conn.groupParticipantsUpdate(m.chat, [jid], "add");

  await m.reply(
    `*⪩ تـمـت الإضـافـة ↯ •*\n` +
    `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n\n` +
    `⦑ ➊ ⦒ ⦂ الـعـضـو ↜ ⟦ ${number} ⟧\n\n` +
    `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄`
  );
};

handler.command = ["اضافة", "اضافه"];
handler.usage = ["اضافة"];
handler.category = "admins";
handler.admin = true;
handler.group = true;
handler.botAdmin = true;

export default handler;
