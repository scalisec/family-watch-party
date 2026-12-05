// The app's version and release history (newest first). Keep VERSION, package.json,
// version.json and each page's byline in step: the tests check they match.
export const VERSION = '0.18.0';

export const RELEASES = [
  { version: '0.18.0', date: '2026-12-05', notes: ['YouTube videos: games and clips from the YouTube to MP3 + Video app on the PC (for example a parent\'s XbotGo recording) get their own YouTube view. Pick the file on the game\'s Video tab, or in Import, and it saves to Drive, plays and clips like a LiveBarn view.', 'A 1080p YouTube file is no longer mistaken for the AUTO view, so it isn\'t left out when PANO is there.'] },
  { version: '0.17.1', date: '2026-12-01', notes: ['No LiveBarn at this rink is now at the top of the Pick rink window, where you can see it.'] },
  { version: '0.17.0', date: '2026-12-01', notes: ['No LiveBarn at this rink: in the Pick rink window, mark a rink you\'ve checked has no LiveBarn. Its games (and any later ones there) show Not available, with no download buttons or Pick rink, and leave the Needs you note.', 'Changed your mind? Press Has LiveBarn? on the game, then It has LiveBarn after all.'] },
  { version: '0.16.3', date: '2026-12-01', notes: ['Create folder on each played game in the Games list (Chrome on the PC): makes just that game\'s folder on this PC, named like yours, or tells you it\'s already there.'] },
  { version: '0.16.2', date: '2026-12-01', notes: ['New "Game folders on this PC" card on the Games page (Chrome on the PC): choose the folder that already holds each kid\'s games, then press Create folders for new games.'] },
  { version: '0.16.1', date: '2026-11-28', notes: ['Game folders on this PC now go in each kid\'s own team folder (picked once in Settings), named like yours: "2026-11-29 - Bulldogs vs. Waterloo Wolves", and tournament games inside "Milton Early Bird - September 18, 2026".', 'Folders you already have are recognized (same date and opponent, your spelling) and left alone, so nothing is duplicated.', 'Settings: the team name used in folder names, for each kid.'] },
  { version: '0.16.0', date: '2026-11-28', notes: ['Make game folders on this PC (Games page, Ready to download): one press makes a folder for every played game not yet in Drive, for both kids, laid out like Drive (Family Hockey › kid › team › game). You pick where once; press it again any time, existing folders are left alone.', 'Pick files on a game opens in that game\'s folder on this PC.', 'Settings › Downloads from LiveBarn shows, changes or forgets the folder.'] },
  { version: '0.15.4', date: '2026-11-28', notes: ['The Download from LiveBarn guide card is gone from the game page. Open in LiveBarn and ＋ Add to To-download list are now at the top of the game, next to Change rink.', 'On the Games list, a game ready to download shows Open in LiveBarn and Import files.'] },
  { version: '0.15.3', date: '2026-11-27', notes: ['Joining: LiveBarn parts that differ only in their bitrate notes or encoder settings now join into one full game, still without re-processing.', 'Parts that really can\'t be joined (different picture size or codec) can now be saved to the game\'s Drive folder as they are: Save offers "Save the parts as they are".'] },
  { version: '0.15.2', date: '2026-11-27', notes: ['Files recorded on a different day than the game no longer just warn: the game page shows both days and asks "Yes, use them for this game" or "No, remove them". Save asks too, if you haven\'t answered.'] },
  { version: '0.15.1', date: '2026-11-27', notes: ['Open in LiveBarn now always uses the same LiveBarn tab, so the app only ever takes one of your 2 LiveBarn streams.', 'While that tab is open, "✕ Close the LiveBarn tab" shows at the top of every page: press it when your downloads have started to free the stream. Downloads already started carry on.'] },
  { version: '0.15.0', date: '2026-11-26', notes: ['Game Book: each game page has a Summary tab with the score by period, goals, assists and penalties, and your kid\'s points. The Video tab is the download, join and save to Drive you had before.', 'Import a game sheet (PDF from GameSheet) or correct a goal right on the Summary tab. Changes are saved once and logged with your name.', 'Grace\'s Barracudas Game Book is kept in your Family Hockey folder. Lucas\'s comes from the Bulldogs coaches\' Game Book: connect it once a season in Settings.', 'New Stats page: your kid\'s season, game by game, and the team table.', 'Settings: add each kid\'s jersey number.'] },
  { version: '0.14.2', date: '2026-11-25', notes: ['Games, scores and team logos load from the Alliance Tracker\'s new address, so the schedule keeps working after its move.'] },
  { version: '0.14.1', date: '2026-11-16', notes: ['New logo: a TV showing crossed hockey sticks and a puck, with WATCH PARTY underneath. It shows in the header, as the app icon and on the browser tab.'] },
  { version: '0.14.0', date: '2026-11-10', notes: ['Upload queue: Save gets the trimmed game ready on this PC in about a minute, then it goes to Drive in the background. Go back to your games or start the next one.', 'Uploads button at the top of every screen shows progress; uploads pick up where they stopped after closing the app or restarting.', 'PANO only by default: tick AUTO on a game to save that view too.'] },
  { version: '0.13.0', date: '2026-11-10', notes: ['Guided LiveBarn downloads: each game page lists the 30-minute windows to open in LiveBarn and what to take from each, with ticks.', 'To-download list: press ＋ on a game from your phone or PC; it waits on the home screen.', 'Pick files opens in your Downloads folder; parts are pre-marked from the schedule.', 'The LiveBarn helper extension is no longer needed: remove it from Chrome.'] },
  { version: '0.12.2', date: '2026-11-10', notes: ['LiveBarn helper 0.1.2: waits while a file sits on Chrome\'s Save As window instead of giving up, and says what to do.', 'A file Chrome starts late still gets the right name.', 'Helper test reminds you to switch off Chrome\'s "Ask where to save each file".'] },
  { version: '0.12.1', date: '2026-11-09', notes: ['LiveBarn helper 0.1.1: waits for each 30-minute window to load before reading it (fixes the dry run stopping at the second window).', 'The app tells you when the helper is missing or out of date, and how to fix it.'] },
  { version: '0.12.0', date: '2026-11-09', notes: ['Pick rink: choose the LiveBarn rink for games the schedule has no link for, and use it for the other games at that rink.', 'Open in LiveBarn on games and the game page jumps straight to the game\'s time.'] },
  { version: '0.11.0', date: '2026-11-09', notes: ['Highlight reels on the Clips page: tick clips for one kid, joined in game order with a title card per game.', 'Reels save to Drive, and to this PC or share right away.'] },
  { version: '0.10.0', date: '2026-11-09', notes: ['Clip editor on the game page: pick the moment, wide or tall, and drag to keep your kid in frame.', 'Slow motion, and freeze-and-draw with spotlight, arrows, circles and text.', 'Clips save to Drive, and to this PC or share right away.'] },
  { version: '0.9.0', date: '2026-11-09', notes: ['Install the app from Settings.', 'Version history, and a button to check for updates.', 'A note appears on any screen when a new version is ready.'] },
  { version: '0.8.0', date: '2026-11-09', notes: ['Watch full games on the game page, streamed from Drive.', 'Zoom and drag to follow the play in the PANO view; speeds, jumps and full screen.', 'Clips play by streaming too.'] },
  { version: '0.7.0', date: '2026-11-09', notes: ['Import files for one game from its page.', 'Mark puck drop and the final buzzer before uploading, so each game is one file per view.', 'Import files and Open on the home screen.'] },
  { version: '0.6.0', date: '2026-11-09', notes: ['Clips page: play, save, share and open in Drive.', 'Settings page.'] },
  { version: '0.5.1', date: '2026-11-09', notes: ['Stay connected to Google when moving between screens.'] },
  { version: '0.5.0', date: '2026-11-09', notes: ['Mark start & end: join a game\'s parts into one full-game file in Drive.'] },
  { version: '0.4.0', date: '2026-11-09', notes: ['Connect Google; Family Hockey folders in Drive.', 'Import games already downloaded.', 'Tournament games from the TeamSnap calendars.'] },
  { version: '0.3.0', date: '2026-11-08', notes: ['Home screen: both kids\' games, scores and video status.'] },
  { version: '0.2.0', date: '2026-11-08', notes: ['LiveBarn helper for Chrome, with a test page.'] },
  { version: '0.1.0', date: '2026-11-08', notes: ['First version: PANO playback check.'] },
];

// 1 when a is newer than b, -1 when older, 0 when the same
export function compareVersions(a, b) {
  const pa = String(a).split('.').map(Number);
  const pb = String(b).split('.').map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i += 1) {
    const d = (pa[i] || 0) - (pb[i] || 0);
    if (d) return d > 0 ? 1 : -1;
  }
  return 0;
}

// Asks GitHub Pages for the latest version, skipping every cache.
export async function latestVersion() {
  const res = await fetch(new URL(`../version.json?t=${Date.now()}`, import.meta.url), { cache: 'no-store' });
  if (!res.ok) throw new Error(`Couldn't check (${res.status}).`);
  const data = await res.json();
  return String(data.version || '');
}

export function releaseDate(iso) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString('en-CA', { month: 'short', day: 'numeric', year: 'numeric' });
}
