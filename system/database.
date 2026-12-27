// JSON database shared by all plugins through global.db.
// Shape used by RICO: { groups: {}, users: {}, settings: { mode: "all" } }

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";

const DB_DIR = path.join(process.cwd(), "system");
const DB_FILE = path.join(DB_DIR, "database.json");

const DEFAULT_DB = { groups: {}, users: {}, settings: { mode: "all" } };

const load = () => {
  try {
    if (!existsSync(DB_FILE)) return structuredClone(DEFAULT_DB);
    const data = JSON.parse(readFileSync(DB_FILE, "utf8"));
    return { ...structuredClone(DEFAULT_DB), ...data };
  } catch (e) {
    // A corrupt file should not crash the bot at startup.
    console.error("database.json unreadable, starting empty:", e.message);
    return structuredClone(DEFAULT_DB);
  }
};

mkdirSync(DB_DIR, { recursive: true });
global.db = load();

global.saveDB = () => {
  try {
    writeFileSync(DB_FILE, JSON.stringify(global.db, null, 2));
  } catch (e) {
    console.error("saveDB failed:", e.message);
  }
};

// Save once right away so the file exists on first run.
if (!existsSync(DB_FILE)) global.saveDB();
