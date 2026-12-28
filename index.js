// RICO Bot entry point.

import "./system/database.js"; // loads global.db before any plugin runs
import { Client } from "rico-lite";
import * as baileys from "baileys";
import { subBots } from "./system/sub.js";
import { api } from "./system/api.js";
import http from "node:http";

const CHANNEL_JID = "120363413343584547@newsletter";
const CHANNEL_NAME = "𝑹𝑰𝑪𝑶 ✘ 𝑺𝑯𝑨𝑫𝑶𝑾 𝑩𝑶𝑻";
const BOT_IMG = "https://files.catbox.moe/622iwo.jpg";

const client = new Client({
  plugsdir: "plugins",
  prefix: [".", "!"],
  library: [baileys],
  session_storage: {
    type: "sqlite",
    path: "./session",
  },
  login: {
    method: "pair",
    number: process.env.PAIR_NUMBER || "",
    code: "RICO1234",
  },
  owners: [{ jid: process.env.OWNER_JID || "" }],
  settings: {
    message_owner_only: false,
    private_mode: false,
    message_group_only: false,
    no_message_baileys: false,
    from_me: false,
  },
});

// Used by plugins for the channel card on replies.
client.config.info = {
  nameBot: "𝐑𝐈𝐂𝐎 𝐁𝐎𝐓",
  title: "𝐑𝐈𝐂𝐎 𝐁𝐎𝐓",
  images: [BOT_IMG],
  channel: {
    isForwarded: true,
    forwardingScore: 1,
    forwardedNewsletterMessageInfo: {
      newsletterJid: CHANNEL_JID,
      newsletterName: CHANNEL_NAME,
      serverMessageId: 0,
    },
  },
  newsletter: {
    name: CHANNEL_NAME,
    jid: CHANNEL_JID,
  },
};

client.on("error", (err) => {
  console.error("Bot error:", err?.stack || err);
});

// Start the connection without waiting for it: pairing can take a while, and
// Render needs the web port bound quickly or it reports "Port scan timeout".
client.connect().catch((e) => console.error("Connect failed:", e?.stack || e));

// Sub-bots and the web API. A failure here should not stop the main bot.
// If the web API cannot bind the port, a small fallback server takes it so
// Render's port check passes and the deploy stays up.
const PORT = Number(process.env.PORT) || 3000;

try {
  const subs = await subBots(client);
  await api({ client, subs });
} catch (e) {
  console.error("Sub-bots / web API failed to start:", e?.stack || e);
  http
    .createServer((req, res) => {
      res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("RICO Bot is running");
    })
    .listen(PORT, () => console.log("Fallback server on port", PORT))
    .on("error", (err) => console.error("Fallback server error:", err.message));
}
