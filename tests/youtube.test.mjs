// YouTube videos saved by the PC app "YouTube to MP3 + Video" (0.18.0).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, openAsBlob } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { viewFromName, viewFromSize, parseVideoFileName, kindFor, matchFile } from '../js/import-match.js';
import { blobReader, readMp4, buildJoin } from '../js/mp4.js';
import { joinedFileName } from '../js/library.js';

test('files from the PC app get the YouTube view, others are unchanged', () => {
  assert.equal(viewFromName('Barracudas vs Oakville Dec 4 [YouTube].mp4'), 'YouTube');
  assert.equal(viewFromName('Barracudas vs Oakville [0m30s-1m15s] [YouTube].mp4'), 'YouTube');
  assert.equal(viewFromName('Barracudas vs Oakville [YouTube] (2).mp4'), 'YouTube');
  assert.equal(viewFromName('Appleby_Ice_Centre_Rink_3_2026-11-07T131423.mp4'), '');
  assert.equal(viewFromName('my YouTube video.mp4'), '');
  // A 1080p YouTube file would otherwise look like LiveBarn's AUTO view
  assert.equal(viewFromSize(1920, 1080), 'AUTO');
});

test('a YouTube game is a full game to pick by hand; a short trimmed one is a clip', () => {
  const full = parseVideoFileName('U13B Barracudas vs Burlington [YouTube].mp4');
  assert.equal(full.source, 'other');
  assert.equal(kindFor(full, 3300), 'full');
  assert.equal(matchFile(full, []).game, null);
  const clip = parseVideoFileName('U13B Barracudas vs Burlington [12m05s-12m40s] [YouTube].mp4');
  assert.equal(kindFor(clip, 35), 'clip');
});

test('the joined file name says YouTube', () => {
  const name = joinedFileName({ date: '2026-12-04', opponentLabel: 'vs Oakville' }, 'YouTube');
  assert.match(name, /full game YouTube\.mp4$/);
});

const hasFfmpeg = (() => { try { execFileSync('ffmpeg', ['-version'], { stdio: 'ignore' }); return true; } catch { return false; } })();

test('a YouTube-style download (separate streams merged by the PC app) trims cleanly', { skip: !hasFfmpeg }, async () => {
  const dir = mkdtempSync(join(tmpdir(), 'fwp-yt-'));
  const v = join(dir, 'v.mp4');
  const a = join(dir, 'a.m4a');
  const out = join(dir, 'game [YouTube].mp4');
  // YouTube serves video and sound as separate fragmented (DASH) streams ...
  execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc2=size=640x360:rate=30:duration=20',
    '-c:v', 'libx264', '-preset', 'ultrafast', '-g', '60', '-pix_fmt', 'yuv420p', '-movflags', 'frag_keyframe+empty_moov', v]);
  execFileSync('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'sine=frequency=440:sample_rate=44100:duration=20',
    '-c:a', 'aac', '-movflags', 'frag_keyframe+empty_moov', a]);
  // ... which the PC app (yt-dlp) merges the way yt-dlp's merger does
  execFileSync('ffmpeg', ['-v', 'error', '-i', v, '-i', a, '-c', 'copy', '-map', '0:v:0', '-map', '1:a:0', '-movflags', '+faststart', out]);
  const reader = blobReader(await openAsBlob(out));
  const info = await readMp4(reader);
  assert.ok(Math.abs(info.duration - 20) < 0.2);
  const joined = buildJoin([{ reader, info }], { startPart: 0, startSec: 4.5, endPart: 0, endSec: 14 });
  assert.ok(joined.duration > 9 && joined.duration < 13, `duration ${joined.duration}`);
  const bytes = Buffer.from(await joined.read(0, joined.size));
  const cut = join(dir, 'cut.mp4');
  writeFileSync(cut, bytes);
  assert.equal(execFileSync('ffmpeg', ['-v', 'error', '-i', cut, '-f', 'null', '-'], { stdio: ['ignore', 'pipe', 'pipe'] }).toString(), '');
});
