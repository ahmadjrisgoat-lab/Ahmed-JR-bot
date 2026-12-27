// Voice changer: replies to a voice note with a transformed version (30 voices).

import axios from "axios";
import FormData from "form-data";

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";
const UPLOAD_KEY = "AIzaBj7z2z3xBjsk";

const voiceMap = {};
for (let i = 1; i <= 30; i++) voiceMap[`فويس${i}`] = i;

const handler = async (m, { conn, command, cli }) => {
  await m.react("⚙️").catch(() => {});
  const info = { contextInfo: cli?.config?.info?.channel };
  const voiceId = voiceMap[command];
  if (!voiceId) return;

  if (!m.quoted) {
    await m.react("❌").catch(() => {});
    return m.reply(
      `*⪩ لازم ترد على ملف صوتي ↯ •*\n${SEP}\n\n` +
      `⦑ ➊ ⦒ ⦂ .${command} ↜ ⟦ رد على الصوت ⟧\n` +
      `⦑ ➋ ⦒ ⦂ مثال ↜ ⟦ .${command} (بالرد على صوت) ⟧\n\n` +
      `${SEP}`
    );
  }

  try {
    const buffer = await m.quoted.download();

    const form = new FormData();
    form.append("file", buffer, { filename: "vu.mp3", contentType: "audio/mpeg" });

    const uploadRes = await axios.post(
      `https://c.termai.cc/api/upload?key=${encodeURIComponent(UPLOAD_KEY)}`,
      form,
      {
        headers: form.getHeaders(),
        timeout: 30000,
        maxBodyLength: Infinity,
        maxContentLength: Infinity,
      }
    );

    if (!uploadRes.data?.status || !uploadRes.data?.path) {
      await m.react("❌").catch(() => {});
      return m.reply(
        `*⪩ فشل رفع الملف ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ جرّب تاني بعد شوية\n\n${SEP}`
      );
    }

    const { Api } = await import("rico-lite");
    const union = await Api.name("auralix");
    const result = await union.url("/tools/voice-changer", {
      voice: voiceId,
      url: uploadRes.data.path,
    });

    if (!result?.ok || !result?.data?.audio) {
      await m.react("❌").catch(() => {});
      return m.reply(
        `*⪩ فشل تغيير الصوت ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ جرّب تاني بعد شوية\n\n${SEP}`
      );
    }

    const audioBuffer = Buffer.from(result.data.audio, "base64");

    await conn.sendMessage(
      m.chat,
      { audio: audioBuffer, mimetype: "audio/mpeg", ptt: true, ...info },
      { quoted: m }
    );
    await m.react("🪻").catch(() => {});
  } catch (error) {
    await m.react("❌").catch(() => {});
    await m.reply(`*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${error.message}\n\n${SEP}`);
  }
};

const cmd = Object.keys(voiceMap);
handler.command = cmd;
handler.usage = cmd;
handler.category = "voice";

export default handler;
