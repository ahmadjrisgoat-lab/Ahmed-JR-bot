// Global gate that runs before commands:
// - blocks banned users (set with .بان)
// - blocks non-admins when "الادمن فقط" is on for the group
// - blocks everyone except the owner when the bot is in owner-only mode
// - deletes messages from muted users in groups
// Link deletion ("منع الروابط") lives in admins/activations.js.

export default {
  auto: true,

  run: async (m, { isAdmin }) => {
    if (!m.sender || m.fromMe) return;

    // activations.js stores bans by sender JID.
    const user = global.db?.users?.[m.sender];
    if (user?.banned === true) return "stop";

    if (m.isGroup) {
      const group = global.db?.groups?.[m.chat];

      if (group?.onlyAdmin === true && !isAdmin && !m.isOwner) {
        return "stop";
      }

      const muted = group?.mute?.[m.sender];
      if (muted) {
        await m.delete().catch(() => {});
        return "stop";
      }
    }

    if (global.db?.settings?.mode === "owner" && !m.isOwner) {
      return "stop";
    }
  },
};
