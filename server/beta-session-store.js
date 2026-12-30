'use strict';
/* Single-process beta sessions on a durable CODELY_DATA_DIR. Only token digests are saved. */
const fs = require('node:fs');
const path = require('node:path');

function createBetaSessions(dataDir) {
  const file = path.join(dataDir, 'beta-sessions.json');
  let entries = [];
  try {
    const stat = fs.lstatSync(file);
    if (!stat.isFile() || stat.isSymbolicLink() || stat.size > 8 * 1024 * 1024) throw new Error('Invalid beta session store.');
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.sessions)) throw new Error('Invalid beta session store.');
    entries = parsed.sessions;
    if (entries.some(function (entry) {
      return !Array.isArray(entry) || !/^[a-f0-9]{64}$/.test(entry[0]) || !entry[1] ||
        typeof entry[1].userId !== 'string' || !['user', 'admin'].includes(entry[1].role) ||
        !Number.isFinite(entry[1].created) || !Number.isFinite(entry[1].lastSeen) ||
        !Number.isInteger(entry[1].version) || entry[1].version < 1 || entry[1].lastSeen < entry[1].created;
    })) throw new Error('Invalid beta session store.');
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
  }
  const sessions = new Map(entries);
  function save() {
    const tmp = file + '.' + process.pid + '.tmp';
    try {
      fs.writeFileSync(tmp, JSON.stringify({ version: 1, sessions: Array.from(sessions) }), { mode: 0o600 });
      fs.renameSync(tmp, file);
    } catch (error) {
      try { fs.unlinkSync(tmp); } catch (cleanupError) { if (cleanupError.code !== 'ENOENT') console.error('[auth] temporary session cleanup failed'); }
      const unavailable = new Error('Beta session storage temporarily unavailable.');
      unavailable.code = 'BETA_SESSION_STORE_UNAVAILABLE';
      throw unavailable;
    }
  }
  return { sessions: sessions, save: save };
}

module.exports = { createBetaSessions: createBetaSessions };
