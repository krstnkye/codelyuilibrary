'use strict';

const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { persistenceError } = require('../persistence/contracts.js');

const ABSOLUTE_MAX = 25 * 1024 * 1024;

function safeKey(value) {
  const key = String(value || '').replace(/\\/g, '/');
  if (!/^accounts\/[0-9a-f-]{36}\/[a-z0-9_-]+\/[a-z0-9_-]+$/i.test(key) || key.includes('..')) throw persistenceError('Private storage key is invalid.', 'invalid_storage_key', 400);
  return key;
}
function filePath(root, key) {
  const target = path.resolve(root, safeKey(key));
  if (!target.startsWith(root + path.sep)) throw persistenceError('Private storage key is outside the storage root.', 'invalid_storage_key', 400);
  return target;
}
function signature(buffer, mediaType) {
  const ascii = buffer.subarray(0, 12).toString('ascii');
  if (mediaType === 'image/png') return buffer.length >= 8 && buffer.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  if (mediaType === 'image/jpeg') return buffer.length >= 3 && buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255;
  if (mediaType === 'image/webp') return ascii.slice(0, 4) === 'RIFF' && ascii.slice(8, 12) === 'WEBP';
  if (mediaType === 'image/gif') return ascii.slice(0, 6) === 'GIF87a' || ascii.slice(0, 6) === 'GIF89a';
  if (mediaType === 'font/woff') return ascii.slice(0, 4) === 'wOFF';
  if (mediaType === 'font/woff2') return ascii.slice(0, 4) === 'wOF2';
  if (mediaType === 'font/ttf') return buffer.length >= 4 && (buffer.subarray(0, 4).equals(Buffer.from([0, 1, 0, 0])) || ascii.slice(0, 4) === 'true');
  if (mediaType === 'font/otf') return ascii.slice(0, 4) === 'OTTO';
  if (mediaType === 'application/pdf') return ascii.slice(0, 5) === '%PDF-';
  if (mediaType === 'text/plain') { try { if (buffer.includes(0)) return false; new TextDecoder('utf-8', { fatal: true }).decode(buffer); return true; } catch (error) { return false; } }
  return false;
}
function storageError(message, code, status) { return persistenceError(message, code, status); }

function createLocalPrivateStorage(options) {
  options = options || {};
  if (!options.root || !path.isAbsolute(options.root)) throw storageError('An absolute private storage root is required.', 'storage_root_required', 500);
  const root = path.resolve(options.root), tempRoot = path.join(root, '.tmp'), trashRoot = path.join(root, '.trash');
  fs.mkdirSync(tempRoot, { recursive: true, mode: 0o700 }); fs.mkdirSync(trashRoot, { recursive: true, mode: 0o700 });
  return Object.freeze({
    root: root,
    put: async function (key, source, mediaType, maximum) {
      key = safeKey(key); maximum = Math.min(Number(maximum) || ABSOLUTE_MAX, ABSOLUTE_MAX);
      const destination = filePath(root, key), temporary = path.join(tempRoot, crypto.randomUUID() + '.upload');
      const handle = await fs.promises.open(temporary, 'wx', 0o600); let size = 0; const hash = crypto.createHash('sha256'), header = [];
      try {
        for await (const value of source) {
          const chunk = Buffer.from(value); size += chunk.length;
          if (size > maximum) throw storageError('Asset exceeds its size limit.', 'invalid_asset_size', 413);
          if (Buffer.concat(header).length < 32) header.push(chunk.subarray(0, 32 - Buffer.concat(header).length));
          hash.update(chunk); await handle.write(chunk);
        }
        await handle.sync(); await handle.close();
        if (!size || !signature(Buffer.concat(header), mediaType)) throw storageError('Asset bytes do not match the declared media type.', 'invalid_asset_signature', 400);
        await fs.promises.mkdir(path.dirname(destination), { recursive: true, mode: 0o700 });
        await fs.promises.rename(temporary, destination);
        return { storageKey: key, byteSize: size, sha256: hash.digest('hex') };
      } catch (error) { try { await handle.close(); } catch (ignore) {} try { await fs.promises.unlink(temporary); } catch (ignore) {} throw error; }
    },
    readVerified: async function (key, expected) {
      const target = filePath(root, key); let bytes;
      try { bytes = await fs.promises.readFile(target); } catch (error) { if (error.code === 'ENOENT') throw storageError('Private asset bytes are unavailable.', 'asset_bytes_missing', 410); throw error; }
      const digest = crypto.createHash('sha256').update(bytes).digest('hex');
      if (expected && (bytes.length !== expected.byteSize || digest !== expected.sha256 || !signature(bytes.subarray(0, 32), expected.mediaType))) throw storageError('Private asset integrity verification failed.', 'asset_integrity_error', 409);
      return bytes;
    },
    trash: async function (key) {
      const source = filePath(root, key), target = path.join(trashRoot, Date.now() + '-' + crypto.randomUUID());
      try { await fs.promises.rename(source, target); } catch (error) { if (error.code === 'ENOENT') throw storageError('Private asset bytes are unavailable.', 'asset_bytes_missing', 410); throw error; }
      return { source: source, target: target };
    },
    restore: async function (receipt) { await fs.promises.mkdir(path.dirname(receipt.source), { recursive: true, mode: 0o700 }); await fs.promises.rename(receipt.target, receipt.source); },
    cleanupTrash: async function (olderThanMs) {
      const cutoff = Date.now() - Math.max(Number(olderThanMs) || 0, 0), names = await fs.promises.readdir(trashRoot), removed = [];
      for (const name of names) { const target = path.join(trashRoot, name), stat = await fs.promises.stat(target); if (stat.mtimeMs <= cutoff) { await fs.promises.unlink(target); removed.push(name); } }
      return removed;
    }
  });
}

module.exports = { createLocalPrivateStorage, safeKey, signature, ABSOLUTE_MAX };
