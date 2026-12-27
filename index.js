import { Client } from "rico-lite";
import * as baileys from "baileys";

const client = new Client({
  plugsdir: "plugins",
  prefix: [".", "!"],
  library: [baileys],
  sessionStorage: {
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

client.config.info = {
  nameBot: "𝐑𝐈𝐂𝐎 𝐁𝐎𝐓",
  title: "𝐑𝐈𝐂𝐎 𝐁𝐎𝐓",
};

client.on("error", (err) => {
  console.error("Bot error:", err?.stack || err);
});

await client.connect();
