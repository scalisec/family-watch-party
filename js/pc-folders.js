// Game folders on this PC (0.16): the same layout as in Drive, made in a folder you pick once, so LiveBarn downloads
// can be saved straight into the right game's folder.
//   <picked folder>/Family Hockey/<kid>/<season team>/<date opponent>/
// Chrome (and Edge) on a computer only: it uses the browser's folder access, which asks before it can write.
import { TEAMS } from './config.js';
import { folderPath, ROOT_FOLDER } from './library.js';

const DB = 'fwp-pc';
const STORE = 'handles';
const KEY = 'gamesRoot';

export const pcFoldersSupported = () => typeof window !== 'undefined' && typeof window.showDirectoryPicker === 'function';

function idb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
let memo = null;   // this session's copy (also used if the browser can't keep it)
async function getSaved() {
  if (memo) return memo;
  try {
    const db = await idb();
    return await new Promise((resolve) => {
      const r = db.transaction(STORE).objectStore(STORE).get(KEY);
      r.onsuccess = () => resolve(r.result || null);
      r.onerror = () => resolve(null);
    });
  } catch { return null; }
}
async function setSaved(handle) {
  memo = handle;
  try { await keep(handle); } catch { /* kept for this session only */ }
}
async function keep(handle) {
  const db = await idb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE, 'readwrite');
    if (handle) tx.objectStore(STORE).put(handle, KEY); else tx.objectStore(STORE).delete(KEY);
    tx.oncomplete = resolve;
    tx.onerror = () => reject(tx.error);
  });
}

/** The picked folder's name, or '' when none is picked yet. */
export async function pcRootName() { const h = await getSaved(); return h ? h.name : ''; }

/** Ask for a folder (in Downloads at first). Returns its name, or '' if the person cancelled. */
export async function choosePcRoot() {
  try {
    const h = await window.showDirectoryPicker({ id: 'fwp-games', mode: 'readwrite', startIn: 'downloads' });
    await setSaved(h);
    return h.name;
  } catch (e) {
    if (e.name === 'AbortError') return '';
    throw e;
  }
}

export async function forgetPcRoot() { await setSaved(null); }

/** The folder the games go in: the picked folder itself if it's called "Family Hockey", else Family Hockey inside it. */
async function familyHockey(ask) {
  const h = await getSaved();
  if (!h) return null;
  const opts = { mode: 'readwrite' };
  let perm = await h.queryPermission(opts);
  if (perm !== 'granted' && ask) perm = await h.requestPermission(opts);   // needs a click
  if (perm !== 'granted') return null;
  return h.name === ROOT_FOLDER ? h : h.getDirectoryHandle(ROOT_FOLDER, { create: true });
}

/** The PC path of a game's folder, below the picked folder: ['Lucas', '2026-27 U10BB Bulldogs Blue', '2026-11-20 vs …']. */
export function pcPath(game) {
  const team = TEAMS.find((t) => t.key === game.teamKey);
  return team ? folderPath(game, team, 'full').slice(1, 4) : null;
}

/**
 * Make the folders for these games (folders already there are left alone). Call from a click: Chrome may ask to allow
 * editing the folder. Returns { made, existed, root } or null when no folder is picked or access was refused.
 */
export async function makeGameFolders(games) {
  const root = await familyHockey(true);
  if (!root) return null;
  let made = 0;
  let existed = 0;
  for (const g of games) {
    const path = pcPath(g);
    if (!path) continue;
    let dir = root;
    for (let i = 0; i < path.length; i += 1) {
      let fresh = false;
      try { dir = await dir.getDirectoryHandle(path[i]); } catch { dir = await dir.getDirectoryHandle(path[i], { create: true }); fresh = true; }
      if (i === path.length - 1) { if (fresh) made += 1; else existed += 1; }
    }
  }
  const picked = await getSaved();
  return { made, existed, root: picked && picked.name !== root.name ? `${picked.name} › ${root.name}` : root.name };
}

/** A game's folder on this PC, if it exists and access is already allowed (for opening the file picker there). */
export async function gameFolderHandle(game) {
  try {
    const root = await familyHockey(false);
    const path = pcPath(game);
    if (!root || !path) return null;
    let dir = root;
    for (const p of path) dir = await dir.getDirectoryHandle(p);
    return dir;
  } catch { return null; }
}
