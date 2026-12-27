const handler = async (m, { conn, text }) => {
  const [action, ...args] = (text || "").trim().split(/\s+/);
  const value = args.join(" ");

  if (action === "اسم") {
    if (!value) return m.reply("🪻: اكتب اسم الجروب الجديد أولاً");
    await conn.groupUpdateSubject(m.chat, value);
    return m.reply("🪻: تم تغيير اسم الجروب بنجاح");
  }

  if (action === "وصف") {
    if (!value) return m.reply("🪻: اكتب الوصف الجديد أولاً");
    await conn.groupUpdateDescription(m.chat, value);
    return m.reply("🪻: تم تغيير وصف الجروب بنجاح");
  }

  if (action === "صورة" || action === "صوره") {
    const quoted = m.quoted;
    if (!quoted || !/image/.test(quoted.mimetype || "")) {
      return m.reply("🪻: رد على صورة واكتب:\n.جروب صورة");
    }
    const buffer = await quoted.download();
    await conn.updateProfilePicture(m.chat, buffer);
    return m.reply("🪻: تم تغيير صورة الجروب بنجاح");
  }

  return m.reply(
    `*⪩ طريقة الاستخدام: ↯ •*\n` +
    `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄\n\n` +
    `⦑ ➊ ⦒ ⦂ .جروب اسم ↜ ⟦ تعديل اسم الجروب ⟧\n` +
    `⦑ ➋ ⦒ ⦂ .جروب وصف ↜ ⟦ تعديل وصف الجروب ⟧\n` +
    `⦑ ➌ ⦒ ⦂ .جروب صورة ↜ ⟦ تعديل صورة الجروب (بالرد على صورة) ⟧\n\n` +
    `┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄`
  );
};

handler.usage = ["جروب"];
handler.command = ["جروب"];
handler.category = "admins";
handler.group = true;
handler.admin = true;
handler.botAdmin = true;

export default handler;
