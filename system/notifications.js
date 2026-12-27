// Warning cards sent when a command is blocked (not admin, not owner, wrong chat, cooldown, etc.).
// The ctx.* hooks come from the plugin loader.

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";
const WARNING_IMG = "https://i.pinimg.com/736x/1d/a1/78/1da178ed0a9d4db426ae0982324071e8.jpg";

const card = (title, lines) =>
  `*⪩ ${title} ↯ •*\n${SEP}\n\n${lines.join("\n")}\n\n${SEP}`;

const captions = {
  admin: card("الأمـر ده للادمـن فـقـط", [
    "⦑ ➊ ⦒ ⦂ اسـتـخـدمـه وانـت ادـمـن",
  ]),
  owner: card("الأمـر ده للـمـطـوريـن فـقـط", [
    "⦑ ➊ ⦒ ⦂ اسـتـخـدمـه وانـت مـطـور",
  ]),
  group: card("الأمـر ده للـجـروبـات فـقـط", [
    "⦑ ➊ ⦒ ⦂ اسـتـخـدمـه داخـل الـجـروب",
  ]),
  private: card("الأمـر ده للـخـاص فـقـط", [
    "⦑ ➊ ⦒ ⦂ اسـتـخـدمـه فـي الـخـاص",
  ]),
  botAdmin: card("الـبـوت لازم يـكـون ادـمـن", [
    "⦑ ➊ ⦒ ⦂ ارفـع الـبـوت ادـمـن الأول",
  ]),
  cooldown: card("اسـتـنـى شـويـة", [
    "⦑ ➊ ⦒ ⦂ الأمـر فـي وقـت تـهـديـئـة",
    "⦑ ➋ ⦒ ⦂ الـمـتـبـقـي ↜ ⟦ {TIME} ⟧",
  ]),
  disabled: card("الأمـر مـتـعـطـل", [
    "⦑ ➊ ⦒ ⦂ الأمـر ده مـتـوقـف مـؤقـتـًا",
  ]),
  exclusive: card("الأمـر مـشـغـول", [
    "⦑ ➊ ⦒ ⦂ الأمـر ده مـسـتـخـدم مـن حـد قـبـلـك",
    "⦑ ➋ ⦒ ⦂ اسـتـنـى شـويـة وجـرب تـانـي",
  ]),
};

const notif_ = async (ctx, { m, conn }) => {
  const senderJid = m?.sender ?? m?.jid ?? "0@s.whatsapp.net";
  const senderNumber = senderJid.split("@")[0];

  const quoted = {
    key: {
      participant: "867051314767696@bot",
      remoteJid: "status@broadcast",
      fromMe: false,
    },
    message: {
      contactMessage: {
        displayName: "𝐑 𝐈 𝐂 𝐎 — 𝐁𝐎𝐓 🪻",
        verifiedName: "𝐑 𝐈 𝐂 𝐎 — 𝐁𝐎𝐓 🪻",
        vcard: `BEGIN:VCARD\nVERSION:3.0\nFN:RICO Bot\nitem1.TEL;waid=${senderNumber}:${senderNumber}\nEND:VCARD`,
      },
    },
    participant: "867051314767696@bot",
  };

  const sendWarning = (caption) =>
    conn.docThumb(
      m.chat,
      {
        image: WARNING_IMG,
        size: 1024000,
        fileName: "𝐒𝐲𝐬𝐭𝐞𝐦 : 𝐖𝐚𝐫𝐧𝐢𝐧𝐠",
        caption,
      },
      quoted
    );

  ctx.admin(() => sendWarning(captions.admin));
  ctx.owner(() => sendWarning(captions.owner));
  ctx.group(() => sendWarning(captions.group));
  ctx.private(() => sendWarning(captions.private));
  ctx.botAdmin(() => sendWarning(captions.botAdmin));
  ctx.exclusive(() => sendWarning(captions.exclusive));
  ctx.cooldown((remaining) => {
    const minutes = (Math.ceil(remaining / 1000) / 60).toFixed(1);
    return sendWarning(captions.cooldown.replace("{TIME}", `${minutes} دقـيـقـة`));
  });
  ctx.disabled(() => sendWarning(captions.disabled));
};

export default notif_;
