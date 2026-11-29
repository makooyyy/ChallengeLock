/* global document, window */
import assert from 'node:assert/strict';
import path from 'node:path';

// Exercise the real desktop layout in a fresh browser context, without a game or account.
export async function runContractHome({ browser, origin, screenshotDir }) {
  for (const lang of ['ru', 'en']) {
    const page = await browser.newPage({
      viewport: { width: 1280, height: 820 },
      reducedMotion: 'reduce',
    });
    try {
      await page.addInitScript(() => {
        window.challengeLockDesktop = {};
      });
      await page.goto(origin + '/#seed=home&d=insane&r=0');
      await page.waitForSelector('#accept-contract');
      if (lang === 'en') await page.click('#lang');
      await page.evaluate(() => document.fonts.ready);
      const state = () =>
        page.evaluate(async () => {
          const { RT, S } = await import('/js/state.js');
          const { seed, r, ts, hero, conds, diff, opts, checked = [] } = RT.cur;
          return {
            cur: { seed, r, ts, hero, conds, diff, opts, checked },
            rerolls: RT.rerolls,
            history: S.history,
            buildHero: S.buildSettings.heroId,
          };
        });
      const first = await state();
      assert.equal(first.cur.conds.length, 3);
      const boxes = () =>
        page
          .locator('.condition-result:visible, .hero-display h3, #accept-contract, #reroll')
          .evaluateAll((nodes) =>
            nodes.map((node) => {
              const rect = node.getBoundingClientRect();
              return { name: node.innerText, y: rect.y, bottom: rect.bottom };
            }),
          );
      const bounds = await boxes();
      if (screenshotDir)
        await page.screenshot({ path: path.join(screenshotDir, `home-preview-${lang}.png`) });
      assert(
        bounds.every((x) => x.y >= 0 && x.bottom <= 820),
        JSON.stringify(bounds),
      );
      assert.equal(await page.locator('#roll-settings').getAttribute('open'), null);
      await page.click('#roll-settings > summary');
      assert(await page.locator('[data-game-mode="normal"]').isVisible());
      await page.click('#roll-settings > summary');
      await page.click('[data-lock="0"]');
      await page.click('#reroll');
      const rolled = await state();
      assert.equal(first.cur.hero, rolled.cur.hero);
      assert.equal(first.rerolls - 1, rolled.rerolls);
      await page.click('#accept-contract');
      await page.waitForSelector('#contract-build');
      const active = await state();
      assert.equal(active.history.length, 1);
      const name = (await page.locator('.hero-display h3').textContent()).trim();
      assert((await page.locator('#contract-build').textContent()).includes(name));
      await page.goto(origin);
      await page.waitForSelector('#contract-build');
      assert.deepEqual((await state()).cur, active.cur);
      if (screenshotDir)
        await page.screenshot({ path: path.join(screenshotDir, `home-active-${lang}.png`) });
      await page.click('#contract-build');
      assert(await page.locator('#p-build').isVisible());
      assert.equal((await state()).buildHero, active.cur.hero);
      await page.evaluate(() => {
        window.dispatchEvent(new Event('blur'));
        window.dispatchEvent(new Event('focus'));
      });
      assert(await page.locator('#contract-build').isVisible());
      assert.deepEqual((await state()).cur, active.cur);
      await page.click('#done');
      await page.waitForSelector('#completion-dialog');
      await page.keyboard.press('Escape');
      await page.click('#spin');
      await page.waitForSelector('#accept-contract');
      const next = await state();
      assert.equal(next.history.length, 1);
      assert.equal(next.history[0].outcome, 'done');
      assert.notEqual(next.cur.seed, active.cur.seed);
    } finally {
      await page.close();
    }
  }
}
