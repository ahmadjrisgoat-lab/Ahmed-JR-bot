// Welcome / goodbye messages for group joins and leaves.
// Enabled per group with the "welcome" toggle in .التفعيلات.

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";
const IMG = "https://files.catbox.moe/622iwo.jpg";
const STARTUP_GRACE_MS = 10000; // ignore events right after the bot starts

export default {
  event: "group-participants.update",

  async run(data, { conn, cli }) {
    const { id, participants, action } = data;

    if (!["add", "remove"].includes(action)) return;
    if (global.db?.groups?.[id]?.welcome !== true) return;

    const now = Date.now();
    if (!global.startupTime) global.startupTime = now;
    if (now - global.startupTime < STARTUP_GRACE_MS) return;

    const contextInfo = cli?.config?.info?.channel;
    let groupName = "الجروب";
    let groupMembers = 0;

    try {
      const metadata = await conn.groupMetadata(id);
      groupName = metadata?.subject || groupName;
      groupMembers = metadata?.participants?.length || 0;
    } catch (error) {
      console.error("Metadata error:", error);
    }

    for (const participant of participants || []) {
      const jid = typeof participant === "string" ? participant : participant?.id || participant?.jid;
      if (!jid) continue;

      const num = jid.split("@")[0].split(":")[0];

      try {
        if (action === "add") {
          const text =
            `*⪩ تـم الانـضـمـام ↯ •*\n${SEP}\n\n` +
            `*『 🪻 اهـلا بـك فـي الـجـروب 』*\n\n` +
            `⦑ ➊ ⦒ ⦂ الـعـضـو ↜ ⟦ @${num} ⟧\n` +
            `⦑ ➋ ⦒ ⦂ الـجـروب ↜ ⟦ ${groupName} ⟧\n` +
            `⦑ ➌ ⦒ ⦂ الاعـضـاء ↜ ⟦ ${groupMembers} ⟧\n\n` +
            `${SEP}`;

          await conn.linkPreview(id, {
            text,
            url: IMG,
            height: 438,
            width: 734,
            title: "𝐑𝐈𝐂𝐎 𝐁𝐎𝐓 🪻 | 𝐖𝐞𝐥𝐜𝐨𝐦𝐞",
            description: `اهـلا بـك فـي ${groupName} 🪻`,
            mentions: [jid],
            contextInfo,
          }, { quoted: null });
        } else {
          const text =
            `*⪩ تـم الـخـروج ↯ •*\n${SEP}\n\n` +
            `*『 🪻 وداعـاً لـك 』*\n\n` +
            `⦑ ➊ ⦒ ⦂ الـعـضـو ↜ ⟦ @${num} ⟧\n` +
            `⦑ ➋ ⦒ ⦂ الـجـروب ↜ ⟦ ${groupName} ⟧\n` +
            `⦑ ➌ ⦒ ⦂ الاعـضـاء ↜ ⟦ ${groupMembers} ⟧\n\n` +
            `${SEP}`;

          await conn.linkPreview(id, {
            text,
            url: IMG,
            height: 438,
            width: 734,
            title: "𝐑𝐈𝐂𝐎 𝐁𝐎𝐓 🪻 | 𝐆𝐨𝐨𝐝𝐛𝐲𝐞",
            description: `وداعـاً لـك مـن ${groupName} 🪻`,
            mentions: [jid],
            contextInfo,
          }, { quoted: null });
        }
      } catch (error) {
        console.error(`Welcome event error for ${jid}:`, error);
      }
    }
  },
};
