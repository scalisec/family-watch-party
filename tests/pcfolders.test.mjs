import { test } from 'node:test';
import assert from 'node:assert/strict';
import { gameFolder, tournamentFolder, isGameFolder, isTournamentFolder, longDate } from '../js/pc-folders.js';

const league = { date: '2026-11-29', isHome: true, opponent: 'Waterloo Wolves', teamKey: 'lucas' };
const away = { date: '2026-10-24', isHome: false, opponent: 'Cambridge Hawks', teamKey: 'lucas' };
const tour = { date: '2026-09-18', isHome: true, opponent: 'Halton Hills Thunder', teamKey: 'lucas', tournament: '2026 Milton Early Bird Tournament' };

test('new folders are named the way Cristian names them', () => {
  assert.equal(gameFolder(league, 'Bulldogs'), '2026-11-29 - Bulldogs vs. Waterloo Wolves');
  assert.equal(gameFolder(away, 'Bulldogs'), '2026-10-24 - Bulldogs @ Cambridge Hawks');
  assert.equal(tournamentFolder(tour, '2026-09-18'), 'Milton Early Bird - September 18, 2026');
  assert.equal(longDate('2026-11-20'), 'November 20, 2026');
});

test('existing folders are recognized, with his own spellings', () => {
  assert.ok(isGameFolder('2026-10-24 - Bulldogs @ Cambridge Hawks', away));
  assert.ok(isGameFolder('2026-10-11 - Bulldogs vs. Kitchener Rangers', { date: '2026-10-11', opponent: 'Kitchener Jr Rangers' }), 'Jr dropped');
  assert.ok(isGameFolder('2026-09-20 - CHAMPS - Bulldogs vs. Kitchener Rangers', { date: '2026-09-20', opponent: 'Kitchener Jr. Rangers' }), 'round in the name');
  assert.ok(!isGameFolder('2026-09-18 - Bulldogs vs. Milton Winterhawks', tour), 'two games the same day stay apart');
  assert.ok(isGameFolder('2026-09-18 - Bulldogs vs. Halton Hills Thunder', tour));
  assert.ok(isTournamentFolder('Milton Early Bird - September 18, 2026', tour, '2026-09-18'));
  assert.ok(isTournamentFolder('London Nazem Kadri Tourney - November 20, 2026', { tournament: 'Nazem Kadri Tournament' }, '2026-11-20'));
  assert.ok(isTournamentFolder('Bulldogs Challenge Cup 2026', { tournament: '2026 Bulldogs Challenge Cup' }, '2026-11-27'), 'no date in his folder name');
  assert.ok(!isTournamentFolder('2026-09-26 - Bulldogs @ Waterloo Wolves', tour, '2026-09-18'));
  assert.ok(!isTournamentFolder('2026-10-03 - Bulldogs vs. Burlington Raiders', { tournament: 'Burlington Cup' }, '2026-12-04'), 'a game folder is never a tournament');
});
