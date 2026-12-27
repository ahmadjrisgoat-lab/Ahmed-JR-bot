import os from "os";

const SEP = "┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄";
const IMG = "https://files.catbox.moe/622iwo.jpg";
const MB = 1024 * 1024;
const GB = 1024 * MB;

const handler = async (m, { conn, bot, cli }) => {
  await m.react("⚙️").catch(() => {});
  try {
    const b = bot || {};
    const mem = process.memoryUsage();
    const usedRam = (mem.rss / MB).toFixed(1);
    const heapUsed = (mem.heapUsed / MB).toFixed(1);
    const heapTotal = (mem.heapTotal / MB).toFixed(1);
    const totalRam = (os.totalmem() / GB).toFixed(1);
    const freeRam = (os.freemem() / GB).toFixed(1);

    const cpuList = os.cpus() || [];
    const cpuCores = cpuList.length || 1;
    const cpuModel = cpuList[0]?.model || "Unknown";
    const cpuSpeed = ((cpuList[0]?.speed || 0) / 1000).toFixed(1);

    let totalIdle = 0;
    let totalTick = 0;
    for (const cpu of cpuList) {
      for (const t in cpu.times) totalTick += cpu.times[t];
      totalIdle += cpu.times.idle;
    }
    const cpuUsage = cpuList.length && totalTick
      ? (100 - (100 * totalIdle) / totalTick).toFixed(1)
      : "0.0";

    const platform = os.platform();
    const arch = os.arch();
    const hostname = os.hostname();
    const uptime = process.uptime();
    const hh = String(Math.floor(uptime / 3600)).padStart(2, "0");
    const mm = String(Math.floor((uptime % 3600) / 60)).padStart(2, "0");
    const ss = String(Math.floor(uptime % 60)).padStart(2, "0");

    const isTermux = platform === "android" || !!process.env.TERMUX_VERSION;
    const envName = isTermux ? "Termux" : "Hosting";

    const groups = (await conn.groupFetchAllParticipating?.()) || {};
    const groupCount = Object.values(groups).length;

    // Sub-bots are registered by plugins/sub/install.js under globalThis.subBots.
    const sub = globalThis.subBots;
    const subAccounts = sub && typeof sub.list === "function" ? await sub.list() : [];
    const subCount = subAccounts.length;
    const subConnected = subAccounts.filter((x) => x.connected).length;

    const owners = b.owners || cli?.owners || cli?.config?.owners || [];
    const botName = conn.user?.name || b.config?.info?.nameBot || cli?.config?.info?.nameBot || "RICO";

    const msg =
      `*⪩ مـعـلـومـات الـبـوت ↯ •*\n${SEP}\n\n` +
      `⦑ 🎪 ⦒ ⦂ الاسم ↜ ⟦ ${botName} ⟧\n` +
      `⦑ ⏱️ ⦒ ⦂ شغال منذ ↜ ⟦ ${hh}:${mm}:${ss} ⟧\n` +
      `⦑ 🌐 ⦒ ⦂ البيئة ↜ ⟦ ${envName} ⟧\n\n` +
      `⦑ 💻 ⦒ ⦂ النظام ↜ ⟦ ${platform} ${arch} ⟧\n` +
      `⦑ 🖥️ ⦒ ⦂ الجهاز ↜ ⟦ ${hostname} ⟧\n` +
      `⦑ ⚙️ ⦒ ⦂ المعالج ↜ ⟦ ${cpuModel.slice(0, 30)} ⟧\n` +
      `⦑ 🧩 ⦒ ⦂ النوى ↜ ⟦ ${cpuCores} نواة @ ${cpuSpeed}GHz ⟧\n` +
      `⦑ 📈 ⦒ ⦂ الحمل ↜ ⟦ ${cpuUsage}% ⟧\n\n` +
      `⦑ 🧠 ⦒ ⦂ الرام المستخدم ↜ ⟦ ${usedRam}MB / ${totalRam}GB ⟧\n` +
      `⦑ 🆓 ⦒ ⦂ الرام الفارغ ↜ ⟦ ${freeRam}GB ⟧\n` +
      `⦑ 📦 ⦒ ⦂ Heap ↜ ⟦ ${heapUsed}MB / ${heapTotal}MB ⟧\n\n` +
      `⦑ 📊 ⦒ ⦂ المجموعات ↜ ⟦ ${groupCount} ⟧\n\n` +
      `⦑ 🎪 ⦒ ⦂ البوتات الفرعية ↜ ⟦ ${subCount} ⟧\n` +
      `⦑ 🟢 ⦒ ⦂ المتصل ↜ ⟦ ${subConnected} ⟧\n` +
      `⦑ 🔴 ⦒ ⦂ المنفصل ↜ ⟦ ${subCount - subConnected} ⟧\n\n` +
      `⦑ 👑 ⦒ ⦂ المالكين ↜ ⟦ ${owners.length} ⟧\n\n` +
      `${SEP}`;

    await conn.linkPreview(
      m.chat,
      {
        text: msg,
        url: IMG,
        height: 438,
        width: 734,
        title: "𝐑𝐈𝐂𝐎 𝐁𝐎𝐓 🪻 | 𝐁𝐨𝐭 𝐢𝐧𝐟𝐨",
        description: "𝚁𝙸𝙲𝙾 𝙻𝚒𝚝𝚎 𝚏𝚛𝚊𝚖𝚎𝚠𝚘𝚛𝚔",
      },
      { quoted: m }
    );
    await m.react("🪻").catch(() => {});
  } catch (e) {
    await m.react("❌").catch(() => {});
    await m.reply(`*⪩ حصل خطأ ↯ •*\n${SEP}\n\n⦑ ➊ ⦒ ⦂ ${e.message}\n\n${SEP}`);
  }
};

handler.command = ["معلومات", "info", "botinfo", "حالة"];
handler.category = "info";
handler.usage = ["معلومات"];

export default handler;
