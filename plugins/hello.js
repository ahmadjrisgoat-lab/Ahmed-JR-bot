const handler = async (m, { conn }) => {
  await m.reply("𝐑𝐈𝐂𝐎 𝐁𝐎𝐓 ✅ شغال");
};

handler.command = ["hello", "هلا"];
handler.category = "general";
handler.usage = ["hello"];

export default handler;
