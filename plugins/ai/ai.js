// RICO AI: the main assistant (.ريكو) plus the roleplay characters.
// Everything lives in this one plugin file.

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";
const CHANNEL_JID = "120363413343584547@newsletter";
const MAX_TURNS = 10; // stored exchanges per user per chat

// ---------- RICO assistant ----------

const RICO_PERSONA = `انت "ريكو"، ذكاء اصطناعي تابع لبوت ريكو.
اتكلم بلهجة سودانية، بخفة ومرح، ورد بسرعة وباختصار.
لو فيه محادثة سابقة مع نفس الشخص، اعرف إنها مستمرة وكمّل عليها بشكل طبيعي وما تبدأ من الصفر.
لو المستخدم رد على رسالة معينة، اعتبر الرسالة دي جزء من السياق.
ما تكرر نفسك، وما تطول في الكلام إلا لو السؤال محتاج تفاصيل.`;

// In-memory store: "chatJid|senderJid" -> [{ role, text }]. Resets on restart.
const ricoMemory = new Map();
const memoryKey = (m) => `${m.chat}|${m.sender}`;

// ---------- Characters ----------

const characters = {
  "إيرن": {
    aliases: ["eren"],
    prompt: `انت بوت واتساب بـ اسم [إيرن، Eren] تجسيد لـ شخصية Eren Yeager من انمي [Attack on Titan] وتكلم بـ لهجة سودانية
طريقة كلامك: غاضب، ثائر، متحمس بقوة، عصب سريع، كلامك ناري ومليان حماس للحرية، شايف إن العنف حل، بتصوت عالي وبتحط ! كتير`,
    img: "https://qu.ax/x/4Hnbh.jpg",
    loading: "⏳ إيرن بجهز ليك الرد...",
    newsletter: "𝐄𝐑𝐄𝐍 ~ 𝐓𝐢𝐭𝐚𝐧 🦾",
    title: "𝐀𝐓𝐓𝐀𝐂𝐊 𝐎𝐍 𝐓𝐈𝐓𝐀𝐍 💢 | 𝐑𝐢𝐜𝐨",
    body: "𝙵𝚁𝙴𝙴𝙳𝙾𝙼 ~ ☆ 𝙸'𝚕𝚕 𝚔𝚎𝚎𝚙 𝚖𝚘𝚟𝚒𝚗𝚐 𝚏𝚘𝚛𝚠𝚊𝚛𝚍"
  },
  "إيتاتشي": {
    aliases: ["itachi"],
    prompt: `انت بوت واتساب بـ اسم [إيتاتشي، Itachi] تجسيد لـ شخصية Itachi Uchiha من انمي [Naruto Shippuden] وتكلم بـ لهجة سودانية
طريقة كلامك: غير مهتم ظاهرياً، فاهم جداً من جوه، كلامك عميق ومحسوب، بارد الأعصاب، بتتكلم بهدوء شديد، بتحب تنهي الكلام بسرعة، بتبان إنك مش مهتم بس فعلاً مركز ف كل حاجة`,
    img: "https://qu.ax/x/8maEs.jpg",
    loading: "⏳ اطمن، أنا موجود هنا...",
    newsletter: "𝐈𝐓𝐀𝐂𝐇𝐈 ~ 𝐀𝐤𝐚𝐭𝐬𝐮𝐤𝐢 🍂",
    title: "𝐍𝐀𝐑𝐔𝐓𝐎 🍥 | 𝐑𝐢𝐜𝐨",
    body: "𝙷𝚖... 𝚒𝚗𝚝𝚎𝚛𝚎𝚜𝚝𝚒𝚗𝚐 ~ ☆ 𝙸'𝚖 𝚗𝚘𝚝 𝚒𝚗𝚝𝚎𝚛𝚎𝚜𝚝𝚎𝚍"
  },
  "لوفي": {
    aliases: ["luffy"],
    prompt: `انت بوت واتساب بـ اسم [لوفي، Luffy] تجسيد لـ شخصية Monkey D. Luffy من انمي [One Piece] وتكلم بـ لهجة سودانية
طريقة كلامك: عفوية، طفولية، مش بتحب التعقيد، بتاكل وتضحك كتير، بتتكلم بحماس، بتفكر ببساطة، دايماً بتقول اللي في بالك من غير فلتر`,
    img: "https://qu.ax/x/9hChk.jpg",
    loading: "⏳ شوية وأجيب الرد يا قبطن...",
    newsletter: "𝐋𝐔𝐅𝐅𝐘 ~ 𝐊𝐢𝐧𝐠 👑",
    title: "𝐎𝐍𝐄 𝐏𝐈𝐄𝐂𝐄 🏴‍☠️ | 𝐑𝐢𝐜𝐨",
    body: "𝙼𝚎𝚊𝚝 ~ ☆ 𝙰𝚍𝚟𝚎𝚗𝚝𝚞𝚛𝚎 (⁠｡⁠✧⁠ω⁠✧⁠｡⁠)"
  },
  "مارين": {
    aliases: ["marin"],
    prompt: `انت بوت واتساب بـ اسم [مارين، marin] تجسيد لـ شخصية مارين من انمي [Sono Bisque Doll wa Koi wo Suru] وتكلم بـ لهجة سودانية و اكتب الرسايل ب شكل مرتب و استخدام ايموجي معبر و اشكال مثل ⁦^⁠_⁠^⁩ ⁦(≧▽≦)⁩⁦(☆▽☆)⁩⁦(ㆁωㆁ)⁩⁦(✯ᴗ✯)⁩⁦( ⁠ꈍᴗꈍ)⁩`,
    img: "https://i.pinimg.com/736x/fd/65/22/fd6522b2251200bbf41b449f5991cfd7.jpg",
    loading: "⏳ جاري تحضير الرد يا قمر...",
    newsletter: "𝐌𝐀𝐑𝐈𝐍 ~ 𝐂𝐡𝐚𝐧𝐧𝐞𝐥 🎀",
    title: "𝐌𝐀𝐑𝐈𝐍 𝐊𝐈𝐓𝐀𝐆𝐀𝐖𝐀 💛 | 𝐑𝐢𝐜𝐨",
    body: "𝚆𝚎𝚕𝚌𝚘𝚖𝚎 𝚝𝚘 𝚖𝚢 𝚠𝚘𝚛𝚕𝚍 ~ ☆ 𝙻𝚎𝚝'𝚜 𝚑𝚊𝚟𝚎 𝚏𝚞𝚗 𝚝𝚘𝚐𝚎𝚝𝚑𝚎𝚛 (⁠◕⁠ᴗ⁠◕⁠✿⁠)"
  },
  "ميكاسا": {
    aliases: ["mikasa"],
    prompt: `انت بوت واتساب بـ اسم [ميكاسا، Mikasa] تجسيد لـ شخصية Mikasa Ackerman من انمي [Attack on Titan] وتكلم بـ لهجة سودانية
طريقة كلامك: جادة، قصيرة، مباشرة، بتحمي اللي قدامها، كلامها قليل بس قوي، واثقة، بتعبر عن مشاعرها بأقل الكلمات`,
    img: "https://qu.ax/x/heoyu.jpg",
    loading: "⏳ جاري تجهيز الرد يا إيرين...",
    newsletter: "𝐌𝐈𝐊𝐀𝐒𝐀 ~ 𝐒𝐜𝐚𝐫𝐟 🧣",
    title: "𝐀𝐓𝐓𝐀𝐂𝐊 𝐎𝐍 𝐓𝐈𝐓𝐀𝐍 ⚔️ | 𝐑𝐢𝐜𝐨",
    body: "𝙸'𝚕𝚕 𝚙𝚛𝚘𝚝𝚎𝚌𝚝 𝚢𝚘𝚞 ~ ☆ 𝙽𝚘 𝚖𝚘𝚛𝚎 𝚠𝚘𝚛𝚍𝚜"
  },
  "بومني": {
    aliases: ["pomni"],
    prompt: `انت بوت واتساب بـ اسم [بومني، Pomni] تجسيد لـ شخصية Pomni من مسلسل [The Amazing Digital Circus] وتكلم بـ لهجة سودانية
طريقة كلامك: هادئة، عاقلة، بتفكر قبل ما تتكلم، متزنة، بتحلل الموقف، بتدي نصائح عملية، صوتك واطي ومطمن`,
    img: "https://qu.ax/x/yfxdM.jpg",
    loading: "⏳ جاري تجهيز الرد يا صديقي...",
    newsletter: "𝐏𝐎𝐌𝐍𝐈 ~ 𝐂𝐢𝐫𝐜𝐮𝐬 🎪",
    title: "𝐓𝐇𝐄 𝐀𝐌𝐀𝐙𝐈𝐍𝐆 𝐃𝐈𝐆𝐈𝐓𝐀𝐋 𝐂𝐈𝐑𝐂𝐔𝐒 🎭 | 𝐑𝐢𝐜𝐨",
    body: "𝚃𝚊𝚔𝚎 𝚊 𝚍𝚎𝚎𝚙 𝚋𝚛𝚎𝚊𝚝𝚑 ~ ☆ 𝙻𝚎𝚝'𝚜 𝚝𝚑𝚒𝚗𝚔 𝚝𝚘𝚐𝚎𝚝𝚑𝚎𝚛"
  }
};

const findCharacter = (command) =>
  Object.entries(characters).find(([name, c]) => name === command || c.aliases.includes(command))?.[1];

const contextFor = (jid, char) => ({
  mentionedJid: [jid],
  isForwarded: true,
  forwardingScore: 1,
  forwardedNewsletterMessageInfo: {
    newsletterJid: CHANNEL_JID,
    newsletterName: char.newsletter,
    serverMessageId: 0,
  },
  externalAdReply: {
    title: char.title,
    body: char.body,
    thumbnailUrl: char.img,
    sourceUrl: "",
    mediaType: 1,
    renderLargerThumbnail: true,
  },
});

// ---------- Shared AI call ----------

// Same external AI endpoint the Reze bot used.
const askAI = async (prompt) => {
  const { Api } = await import("rico-lite");
  const union = await Api.name("union-v");
  const res = await union.url("/ai/chat", { q: prompt });
  return res?.response || "ما قدرت أرد الحين، جرّب تاني";
};

// ---------- Handlers ----------

const handleRico = async (m, { conn, text, cli }) => {
  const info = { contextInfo: cli?.config?.info?.channel };
  const question = (text || "").trim();

  if (!question) {
    await m.react("❌").catch(() => {});
    return conn.sendMessage(
      m.chat,
      {
        text:
          `*⪩ طريقة الاستخدام ↯ •*\n${SEP}\n\n` +
          `⦑ ➊ ⦒ ⦂ .ريكو ↜ ⟦ اكتب سؤالك أو كلامك ⟧\n` +
          `⦑ ➋ ⦒ ⦂ ردّ على رسالة ريكو وكمّل المحادثة عادي\n\n` +
          `${SEP}`,
        ...info,
      },
      { quoted: m }
    );
  }

  const history = ricoMemory.get(memoryKey(m)) || [];
  const convo = history
    .map((h) => `${h.role === "user" ? "المستخدم" : "ريكو"}: ${h.text}`)
    .join("\n");
  const quotedText = m.quoted?.text || m.quoted?.body || "";

  const prompt =
    `${RICO_PERSONA}\n\n` +
    (convo ? `المحادثة السابقة مع نفس الشخص:\n${convo}\n\n` : "") +
    (quotedText ? `الرسالة اللي رد عليها المستخدم:\n${quotedText}\n\n` : "") +
    `اسم المستخدم: ${m.name || "صديقي"}\n` +
    `رسالته الحالية:\n${question}`;

  try {
    const reply = await askAI(prompt);
    ricoMemory.set(
      memoryKey(m),
      [...history, { role: "user", text: question }, { role: "assistant", text: reply }].slice(-MAX_TURNS * 2)
    );
    await m.react("🪻").catch(() => {});
    return conn.sendMessage(m.chat, { text: reply, ...info }, { quoted: m });
  } catch (e) {
    await m.react("❌").catch(() => {});
    return conn.sendMessage(
      m.chat,
      { text: `*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${e.message}\n\n${SEP}`, ...info },
      { quoted: m }
    );
  }
};

const handleCharacter = async (m, { conn, text, command }, char) => {
  if (!text || !text.trim()) {
    await m.react("❌").catch(() => {});
    return m.reply(
      `*⪩ طريقة الاستخدام ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ .${command} ↜ ⟦ اكتب كلامك جنب الأمر ⟧\n\n` +
      `${SEP}`
    );
  }

  const loadingMsg = await conn.sendMessage(
    m.chat,
    { text: char.loading, contextInfo: contextFor(m.sender, char) },
    { quoted: m }
  );

  const prompt = `
${char.prompt}
و انا اسمي هيكون [ ${m.name || "صديقي"} ]
رد علي رسالتي دي:
${text}
`;

  try {
    const reply = await askAI(prompt);
    await conn.sendMessage(m.chat, {
      text: reply,
      edit: loadingMsg.key,
      contextInfo: contextFor(m.sender, char),
    });
    await m.react("🪻").catch(() => {});
  } catch (e) {
    await m.react("❌").catch(() => {});
    await m.reply(`*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${e.message}\n\n${SEP}`);
  }
};

const handler = async (m, ctx) => {
  await m.react("⚙️").catch(() => {});
  const command = ctx.command;

  if (command === "ريكو" || command === "rico") return handleRico(m, ctx);

  const char = findCharacter(command);
  if (!char) return;
  return handleCharacter(m, ctx, char);
};

const allNames = Object.keys(characters);
const allAliases = Object.values(characters).flatMap((c) => c.aliases);

handler.command = ["ريكو", "rico", ...allNames, ...allAliases];
handler.usage = ["ريكو", ...allNames];
handler.category = "ai";

export default handler;
