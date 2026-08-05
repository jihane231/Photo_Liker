import path from "path";

let dbInstance: any = null;
let seeded = false;

export async function getDb() {
  if (!dbInstance) {
    try {
      const { Level } = require("level");
      const path = require("path");
      dbInstance = new Level(path.join(process.cwd(), ".data", "photoliker"), {
        valueEncoding: "json",
      });
      await dbInstance.open();
    } catch {
      const { MemoryLevel } = require("memory-level");
      dbInstance = new MemoryLevel({ valueEncoding: "json" });
    }
  }

  if (!seeded) {
    const users = [
      { key: "user:muser1", value: { password: "mpassword1", blocked: false } },
      { key: "user:muser2", value: { password: "mpassword2", blocked: false } },
      { key: "user:muser3", value: { password: "mpassword3", blocked: true } },
    ];
    for (const { key, value } of users) {
      try {
        const val = await dbInstance.get(key);
        if (val === undefined) {
          await dbInstance.put(key, value);
        }
      } catch {
        await dbInstance.put(key, value);
      }
    }
    seeded = true;
  }

  return dbInstance;
}
