import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { challengeTips } from '../js/views/challenge-tips.js';
import { purchaseContext } from '../js/views/hero-fieldbook.js';
const load = (name) =>
  JSON.parse(readFileSync(new URL('../data/' + name + '.json', import.meta.url)));
const items = load('items').items,
  heroes = load('heroes').heroes,
  dict = load('guide-items');
const hint = (hero, item, lang) =>
  purchaseContext(
    heroes.find((h) => h.id === hero),
    items.find((i) => i.id === item),
    dict[item],
    lang,
  );

test('each catalog condition has a distinct bilingual tip; camp locations do not count respawns or buffs', () => {
  const challenges = load('challenges');
  const entries = Array.isArray(challenges) ? challenges : challenges.challenges;
  assert.deepEqual([...challengeTips.keys()].sort(), entries.map((c) => c.id).sort());
  for (const lang of ['ru', 'en']) {
    const texts = entries.map((c) => challengeTips.get(c.id)[lang]);
    assert.equal(new Set(texts).size, entries.length);
    assert.ok(texts.every((t) => t.length > 30));
    const three = challengeTips.get('normal_jungle')[lang];
    assert.match(three, /1\/3 → 2\/3 → 3\/3/);
    assert.match(three, /после возрождения не считается|after it respawns is not/);
    assert.doesNotMatch(three, /усилени|buff/i);
  }
});
test('purchase advice uses a real dossier recommendation only for a listed hero/item pairing', () => {
  for (const lang of ['ru', 'en']) {
    const ivy = hint('ivy', 'healing-booster', lang),
      haze = hint('haze', 'healing-booster', lang);
    assert.match(ivy, /Ivy/);
    assert.match(ivy, /Поддержка|support/);
    assert.match(ivy, /середина игры|mid game/);
    assert.match(haze, /Haze/);
    assert.doesNotMatch(haze, /Поддержка|support plan|середина игры|mid game/);
    assert.ok(
      ivy.includes(
        dict['healing-booster'][lang].sections.find((s) => s.kind === 'passive').blocks[0].desc,
      ),
    );
    const gun = hint('haze', 'basic-magazine', lang);
    assert.match(gun, /Стрелок|gunner/);
    assert.ok(gun.includes('+30%'));
  }
});
test('catalog fallback stays factual for unprofiled heroes and missing detailed item data', () => {
  const item = items.find((i) => i.id === 'warp-stone');
  assert.match(
    purchaseContext({ id: 'new-hero', name: 'New hero' }, item, null, 'en'),
    /New hero.*tier 3.*active/,
  );
  assert.equal(purchaseContext(null, item, dict[item.id], 'en'), '');
  const speed = {
    en: { sections: [{ kind: 'innate', blocks: [{ stats: [['Move Speed', '+2']] }] }] },
  };
  assert.match(
    purchaseContext(
      heroes.find((h) => h.id === 'lash'),
      item,
      speed,
      'en',
    ),
    /engage|initiator/,
  );
  assert.match(
    purchaseContext(
      heroes.find((h) => h.id === 'calico'),
      { ...item, id: 'unlisted' },
      speed,
      'en',
    ),
    /for a flank/,
  );
  assert.doesNotMatch(
    purchaseContext(
      heroes.find((h) => h.id === 'calico'),
      { ...item, id: 'unlisted' },
      null,
      'en',
    ),
    /for a flank/,
  );
  for (const item of items.filter((i) => i.active !== false))
    for (const lang of ['en', 'ru']) {
      const text = purchaseContext(heroes[0], item, dict[item.id], lang);
      assert.ok(text.includes(heroes[0].name));
      assert.doesNotMatch(text, /undefined|null|<[^>]+>/);
    }
});
