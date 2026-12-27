const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";

const toGif = async (m, { conn, command, cli }) => {
  const info = { contextInfo: cli?.config?.info?.channel };

  if (!m.quoted) {
    return m.reply(
      `*⪩ لازم ترد على فيديو ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ .${command} ↜ ⟦ رد على فيديو ⟧\n` +
      `⦑ ➋ ⦒ ⦂ مثال ↜ ⟦ .${command} (بالرد على فيديو) ⟧\n\n` +
      `${SEP}`
    );
  }

  try {
    const buffer = await m.quoted.download();

    await conn.sendMessage(
      m.chat,
      {
        video: buffer,
        gifPlayback: true,
        caption:
          `*⪩ تم التحويل بنجاح ↯ •*\n${SEP}\n\n` +
          `⦑ ➊ ⦒ ⦂ النوع ↜ ⟦ فيديو ← جيف ⟧\n\n` +
          `${SEP}`,
        ...info,
      },
      { quoted: m }
    );
  } catch (e) {
    await conn.sendMessage(
      m.chat,
      {
        text:
          `*⪩ حصل خطأ ↯ •*\n${SEP}\n\n` +
          `⦑ ➊ ⦒ ⦂ ${e.message}\n\n` +
          `${SEP}`,
        ...info,
      },
      { quoted: m }
    );
  }
};

toGif.usage = ["لجيف"];
toGif.command = ["لجيف", "togif", "لچيف"];
toGif.category = "tools";

export default toGif;
