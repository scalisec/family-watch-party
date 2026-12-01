// Game folders on this PC (0.16.1): made inside each kid's own team folder (picked once in Settings), named the way
// Cristian already names them, and never duplicating a folder that's already there:
//   <team folder>/2026-11-29 - Bulldogs vs. Waterloo Wolves
//   <team folder>/Milton Early Bird - September 18, 2026/2026-09-18 - Bulldogs vs. Halton Hills Thunder
// An existing folder counts as the game's when its name starts with the game's date and mentions the opponent (any
// spelling of the last word, e.g. "Rangers"); a tournament folder counts when it names the tournament or its first day.
// Chrome (and Edge) on a computer only: it uses the browser's folder access, which asks before it can write.
import { TEAMS } from './config.js';
import { shortTournament, safeName } from './library.js';
import { readSaved, save } from './ui.js';

const DB = 'fwp-pc';
const STORE = 'handles';
const rootKey = (teamKey) => `team:${teamKey}`;
const DEFAULT_LABEL = { lucas: 'Bulldogs', grace: 'Barracudas' };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export const pcFoldersSupported = () => typeof window !== 'undefined' && typeof window.showDirectoryPicker === 'function';

// ---------- the picked folders, kept in this browser ----------
function idb() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}
const memo = new Map();   // this session's copies (also used if the browser can't keep them)
async function getSaved(key) {
  if (memo.has(key)) return memo.get(key);
  try {
    const db = await idb();
    return await new Promise((resolve) => {
      const r = db.transaction(STORE).objectStore(STORE).get(key);
      r.onsuccess = () => resolve(r.result || null);
      r.onerror = () => resolve(null);
    });
  } catch { return null; }
}
async function setSaved(key, handle) {
  if (handle) memo.set(key, handle); else memo.delete(key);
  try {
    const db = await idb();
    await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE, 'readwrite');
      if (handle) tx.objectStore(STORE).put(handle, key); else tx.objectStore(STORE).delete(key);
      tx.oncomplete = resolve;
      tx.onerror = () => reject(tx.error);
    });
  } catch { /* kept for this session only */ }
}

export const teamsWithFolders = () => TEAMS.filter((t) => t.kid);
export async function pcTeamFolderName(teamKey) { const h = await getSaved(rootKey(teamKey)); return h ? h.name : ''; }
export async function choosePcTeamFolder(teamKey) {
  try {
    const h = await window.showDirectoryPicker({ id: `fwp-${teamKey}`, mode: 'readwrite', startIn: 'desktop' });
    await setSaved(rootKey(teamKey), h);
    return h.name;
  } catch (e) {
    if (e.name === 'AbortError') return '';
    throw e;
  }
}
export async function forgetPcTeamFolder(teamKey) { await setSaved(rootKey(teamKey), null); }

/** The team's name in folder names: "Bulldogs" in "2026-11-29 - Bulldogs vs. Waterloo Wolves". */
export function folderLabel(teamKey) { return String(readSaved(`fwp.pcLabel.${teamKey}`, DEFAULT_LABEL[teamKey] || '') || '').trim() || DEFAULT_LABEL[teamKey] || 'Us'; }
export function setFolderLabel(teamKey, label) { save(`fwp.pcLabel.${teamKey}`, String(label || '').trim()); }

async function teamFolder(teamKey, ask) {
  const h = await getSaved(rootKey(teamKey));
  if (!h) return null;
  const opts = { mode: 'readwrite' };
  let perm = await h.queryPermission(opts);
  if (perm !== 'granted' && ask) perm = await h.requestPermission(opts);   // needs a click
  return perm === 'granted' ? h : null;
}

// ---------- names ----------
export function longDate(iso) {
  const [y, m, d] = String(iso).split('-').map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}
export function gameFolder(game, label) {
  return safeName(`${game.date} - ${label} ${game.isHome === false ? '@' : 'vs.'} ${game.opponent || 'TBD'}`);
}
export function tournamentFolder(game, firstDay) {
  return safeName(`${shortTournament(game.tournament)} - ${longDate(firstDay || game.date)}`);
}

const norm = (s) => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const GENERIC = new Set(['tournament', 'tourney', 'cup', 'classic', 'the', 'and', 'invitational', 'showcase', 'fest', 'hockey', 'u10', 'u11', 'u12', 'u13']);
const opponentWord = (opp) => norm(opp).split(' ').filter((w) => w.length > 2 && !/^\d+$/.test(w)).pop() || '';

/** Does this existing folder name belong to the game? Same date at the start, and the opponent's last word in it. */
export function isGameFolder(name, game) {
  if (!String(name).startsWith(game.date)) return false;
  const w = opponentWord(game.opponent);
  return !w || norm(name).split(' ').includes(w);
}
/** Is this existing folder the tournament's? Its main words, or its first day written out. */
export function isTournamentFolder(name, game, firstDay) {
  if (/^\d{4}-\d{2}-\d{2}/.test(name)) return false;     // a game's folder, not a tournament's
  const n = norm(name);
  if (firstDay && (n.includes(norm(longDate(firstDay))) || n.includes(firstDay.replace(/-/g, ' ')))) return true;
  const words = norm(shortTournament(game.tournament)).split(' ').filter((w) => w.length > 2 && !GENERIC.has(w) && !/^\d+$/.test(w));
  if (!words.length) return false;
  const need = Math.min(2, words.length);
  return words.filter((w) => n.split(' ').includes(w)).length >= need;
}

async function folderNames(dir) {
  const out = [];
  for await (const [name, h] of dir.entries()) if (h.kind === 'directory') out.push(name);
  return out;
}

/** The first day of each kid's tournament, from the whole schedule. */
function firstDays(allGames) {
  const m = new Map();
  for (const g of allGames) {
    if (!g.tournament) continue;
    const k = `${g.teamKey}|${shortTournament(g.tournament)}`;
    if (!m.has(k) || g.date < m.get(k)) m.set(k, g.date);
  }
  return m;
}

/**
 * Make the folders for these games inside each kid's team folder. Call from a click (Chrome may ask to allow editing).
 * Returns { made, existed, missing: [kid names without a folder picked or allowed], folders: [names] }.
 */
export async function makeGameFolders(games, allGames = games) {
  const days = firstDays(allGames);
  let made = 0;
  let existed = 0;
  const missing = [];
  const folders = [];   // each game's folder name, new or already there
  for (const team of teamsWithFolders()) {
    const mine = games.filter((g) => g.teamKey === team.key);
    if (!mine.length) continue;
    const root = await teamFolder(team.key, true);
    if (!root) { missing.push(team.kid); continue; }
    const label = folderLabel(team.key);
    const top = await folderNames(root);
    for (const g of mine) {
      let dir = root;
      let names = top;
      if (g.tournament) {
        const first = days.get(`${team.key}|${shortTournament(g.tournament)}`) || g.date;
        let tname = top.find((n) => isTournamentFolder(n, g, first));
        if (!tname) { tname = tournamentFolder(g, first); top.push(tname); }
        dir = await root.getDirectoryHandle(tname, { create: true });
        names = await folderNames(dir);
      }
      const have = names.find((n) => isGameFolder(n, g));
      if (have) { existed += 1; folders.push(have); continue; }
      const name = gameFolder(g, label);
      await dir.getDirectoryHandle(name, { create: true });
      names.push(name);
      folders.push(name);
      made += 1;
    }
  }
  return { made, existed, missing, folders };
}

/** Just one game's folder (0.16.3, the Create folder link on a game). Returns { made, name, missing }. */
export async function makeOneGameFolder(game, allGames = [game]) {
  const out = await makeGameFolders([game], allGames);
  return { made: out.made === 1, name: out.folders[0] || '', missing: out.missing.length > 0 };
}

/** A game's folder on this PC, if there is one and access is already allowed (to open the file picker there). */
export async function gameFolderHandle(game, allGames = [game]) {
  try {
    const root = await teamFolder(game.teamKey, false);
    if (!root) return null;
    let dir = root;
    if (game.tournament) {
      const first = firstDays(allGames).get(`${game.teamKey}|${shortTournament(game.tournament)}`) || game.date;
      const t = (await folderNames(root)).find((n) => isTournamentFolder(n, game, first));
      if (!t) return null;
      dir = await root.getDirectoryHandle(t);
    }
    const name = (await folderNames(dir)).find((n) => isGameFolder(n, game));
    return name ? dir.getDirectoryHandle(name) : null;
  } catch { return null; }
}
