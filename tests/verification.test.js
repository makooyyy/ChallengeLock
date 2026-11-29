import assert from 'node:assert/strict';
import test from 'node:test';
import monitor from '../desktop/match-monitor.js';
import challenges from '../data/challenges.json' with { type: 'json' };
import rules from '../data/verification-rules.json' with { type: 'json' };
import dictionary from '../data/i18n.json' with { type: 'json' };
import { verificationLabel, connectionLabels } from '../js/verification.js';

test('badges match the desktop evaluator across the entire catalog, not just known examples', () => {
  assert.deepEqual(monitor.RULES, rules);
  const entries = challenges.challenges;
  const stats = { player_kills: 30, player_assists: 30, player_deaths: 0, denies: 30 };
  for (const entry of entries) {
    const contract = { conditions: [entry] };
    const [check] = monitor.evaluate(contract, stats).checks;
    const provable = Object.hasOwn(rules, entry.id);
    assert.equal(check.status, provable ? 'pass' : 'manual', entry.id);
    assert.equal(verificationLabel(entry.id, true), provable ? 'verifyStats' : 'verifyManual');
    assert.equal(verificationLabel(entry.id, false), provable ? 'verifyDesktop' : 'verifyManual');
    const [incomplete] = monitor.evaluate(contract, {}).checks;
    assert.equal(incomplete.status, 'manual');
    assert.equal(
      verificationLabel(entry.id, true, incomplete),
      provable ? 'verifyMissing' : 'verifyManual',
    );
  }
  for (const id of Object.keys(rules))
    assert.ok(
      entries.some((entry) => entry.id === id),
      id,
    );
});

test('connection copy separates game detection, data availability and verification capability', () => {
  const cases = [
    [{ phase: 'waiting', logHealth: 'ready', api: 'ready' }, true, 'verifyLobby', 'verifyEnabled'],
    [{ phase: 'playing', api: 'disabled' }, false, 'verifyLate', 'verifyOff'],
    [{ phase: 'playing', api: 'ready' }, true, 'verifyPlaying', 'verifyEnabled'],
    [{ phase: 'ended', api: 'waiting' }, true, 'verifyEnded', 'verifyWaiting'],
    [{ phase: 'ended', api: 'verified' }, true, 'verifyEnded', 'verifyReceived'],
    [{ phase: 'interrupted', api: 'unavailable' }, true, 'verifyInterrupted', 'verifyUnavailable'],
    [
      { phase: 'waiting', logHealth: 'not-running', api: 'no-account' },
      true,
      'verifyStopped',
      'verifySignIn',
    ],
    [
      { phase: 'waiting', logHealth: 'missing', api: 'loading' },
      true,
      'verifyNoLog',
      'verifyLoading',
    ],
  ];
  for (const [state, current, game, history] of cases) {
    assert.deepEqual(connectionLabels(state, current), { game, history });
    for (const lang of ['ru', 'en']) {
      assert.ok(dictionary[lang][game]);
      assert.ok(dictionary[lang][history]);
    }
  }
});
