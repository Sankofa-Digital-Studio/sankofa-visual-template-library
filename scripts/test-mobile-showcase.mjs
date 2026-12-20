import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { resolve, sep } from 'node:path';
import { chromium } from 'playwright-core';
import { COMPONENT_REGISTRY } from '../src/library/docs/registry.js';

const directory = resolve('dist');
let workerVersion = 1;
const server = createServer(async (request, response) => {
  const { pathname } = new URL(request.url, 'http://localhost');
  const file = resolve(directory, '.' + (pathname === '/' ? '/index.html' : pathname));
  const contentTypes = { html: 'text/html', js: 'text/javascript', css: 'text/css',
    webmanifest: 'application/manifest+json', webp: 'image/webp', png: 'image/png' };
  try {
    if (!file.startsWith(directory + sep)) throw new Error('Invalid path');
    const content = await readFile(file);
    response.setHeader('Content-Type', contentTypes[file.split('.').at(-1)] ?? 'application/octet-stream');
    response.setHeader('Cache-Control', 'no-store');
    response.end(pathname === '/service-worker.js'
      ? String(content).replace(/"version":"([^"]+)"/, `"version":"$1-test-${workerVersion}"`)
      : content);
  } catch {
    response.statusCode = 404;
    response.end();
  }
}).listen(0, '127.0.0.1');

const browserPath = process.env.CHROMIUM_PATH;
let browser;
try {
  await once(server, 'listening');
  const origin = `http://127.0.0.1:${server.address().port}`;
  browser = await chromium.launch({ executablePath: browserPath, headless: true, args: ['--no-sandbox'] });
  const context = await browser.newContext({
    viewport: { width: 320, height: 740 }, isMobile: true, hasTouch: true,
    reducedMotion: 'reduce', permissions: ['clipboard-read', 'clipboard-write'],
  });
  context.setDefaultTimeout(10000);
  await context.route(/https:\/\//, (route) => route.abort());
  let page = await context.newPage();
  await page.goto(origin);
  await page.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.getByRole('link', { name: 'Components', exact: true }).click();
  await page.getByRole('searchbox').fill('scroll');
  let target = page.getByRole('link', { name: 'useScrollLock Custom Hook', exact: true });
  await target.waitFor();
  await page.getByRole('searchbox').fill('');
  await target.scrollIntoViewIfNeeded();
  const position = await page.evaluate(() => window.scrollY);
  assert.ok(position > 0, 'Test target should require scrolling');
  await target.click();
  await page.getByRole('tab', { name: /Export Code/ }).click();
  assert.match(page.url(), /component=use-scroll-lock.*tab=export/);
  await page.evaluate(() => window.scrollTo(0, 360));
  const detailPosition = await page.evaluate(() => window.scrollY);
  await page.goBack();
  target = page.getByRole('link', { name: 'useScrollLock Custom Hook', exact: true });
  await target.waitFor();
  assert.equal(await target.evaluate((node) => node === document.activeElement), true);
  assert.ok(Math.abs((await page.evaluate(() => scrollY)) - position) < 40);
  await page.goForward();
  assert.equal(await page.getByRole('tab', { name: /Export Code/ }).getAttribute('aria-selected'), 'true');
  assert.ok(Math.abs((await page.evaluate(() => scrollY)) - detailPosition) < 40,
    'Forward should restore the detail reading position');

  await page.goto(origin + '/?view=library&category=Foundations&q=button');
  assert.equal(await page.getByRole('link', { name: 'Components', exact: true }).getAttribute('aria-current'), 'page');
  await page.evaluate(() => {
    for (const link of document.querySelectorAll('nav[aria-label="Primary navigation"] a')) {
      link.style.fontSize = '24px';
    }
  });
  await page.waitForFunction(() => {
    const bar = document.querySelector('.sankofa-navigation');
    const shell = document.querySelector('.sankofa-nav-clearance');
    return parseFloat(getComputedStyle(shell).paddingBottom) >= bar.getBoundingClientRect().height;
  });
  const navigationLayout = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - innerWidth,
    linksFit: [...document.querySelectorAll('nav[aria-label="Primary navigation"] a')]
      .every((link) => link.scrollWidth <= link.clientWidth + 1 && link.querySelector('svg') && link.getAttribute('aria-label')),
  }));
  assert.ok(navigationLayout.overflow <= 1 && navigationLayout.linksFit,
    'Known compact navigation icons must remain accessible and fit without word splitting');

  await page.goto(origin + '/?view=library');
  target = page.getByRole('link', { name: 'useScrollLock Custom Hook', exact: true });
  await target.scrollIntoViewIfNeeded();
  const anchorTop = await target.evaluate((node) => node.getBoundingClientRect().top);
  await page.evaluate(() => {
    const inserted = document.createElement('div');
    inserted.style.height = '180px';
    document.querySelector('main').prepend(inserted);
    return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  assert.ok(Math.abs((await target.evaluate((node) => node.getBoundingClientRect().top)) - anchorTop) < 3,
    'Content inserted above the viewport should preserve the visible reading position');
  console.log('Verified active parent navigation, enlarged labels, bottom clearance, anchoring, and Forward restoration.');

  for (const { id } of COMPONENT_REGISTRY) {
    await page.goto(origin + '/?component=' + id);
    await page.getByRole('heading', { name: 'Interactive Playground' }).waitFor();
    await page.getByRole('status', { name: '' }).filter({ hasText: 'Loading preview…' }).waitFor({ state: 'hidden' });
    if (id === 'topic-browser') {
      const track = page.getByRole('region', {name:'Topic pages'});
      const next = page.getByRole('button', {name:'Next page'});
      await track.waitFor();
      assert.equal(await page.getByText('Typing', {exact:true}).isVisible(),true);
      assert.equal(await track.locator('[data-topic-page="1"]').getAttribute('inert'),'');
      await next.click();
      await page.getByText('Page 2 of 3').waitFor();
      await page.getByRole('button',{name:/Documents/}).click();
      await page.getByText('Selected lesson: Documents').waitFor();
      await track.focus();
      await page.keyboard.press('ArrowLeft');
      await page.getByText('Page 1 of 3').waitFor();
      for (const width of [320,390,430,768,1363]) {
        await page.setViewportSize({width,height:844});
        await page.waitForTimeout(100);
        const fits = await track.evaluate(node => [...node.querySelectorAll('[data-topic-page]:not([inert]) button strong')].every(label => label.scrollWidth <= label.clientWidth + 1));
        assert.ok(fits, 'Unclipped topic labels at width '+width);
      }
      await page.setViewportSize({width:320,height:740});
    }
    if (id === 'consent-manager') {
      const manage = page.getByRole('button', { name: 'Manage preferences', exact: true });
      await manage.click();
      const dialog = page.getByRole('dialog', { name: 'Privacy choices' });
      const analytics = dialog.getByRole('checkbox', { name: /Usage analytics/ });
      assert.equal(await analytics.isChecked(), false);
      await analytics.check();
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      await manage.click();
      assert.equal(await analytics.isChecked(), false);
      await analytics.check();
      await dialog.getByRole('button', { name: 'Save preferences' }).click();
      await page.getByText('Demo only · custom', { exact: true }).waitFor();
      await manage.click();
      await dialog.getByRole('button', { name: 'Withdraw optional consent' }).click();
      await page.getByText('Demo only · withdrawn', { exact: true }).waitFor();

      const presentation = page.getByRole('combobox', { name: 'Presentation' });
      for (const width of [320, 390, 430, 1363]) {
        await page.setViewportSize({ width, height: 844 });
        for (const layout of ['banner', 'inline', 'modal', 'drawer']) {
          await page.getByRole('button', { name: 'Reset choices' }).click();
          await presentation.selectOption(layout);
          if (layout !== 'inline') await manage.click();
          const editor = layout === 'inline' ? page.getByRole('region', { name: 'Privacy choices' }) : dialog;
          const status = editor.getByText('Always active', { exact: true });
          await status.waitFor();
          assert.ok(await status.evaluate(node => node.offsetHeight <= parseFloat(getComputedStyle(node).lineHeight) + 1),
            layout + ' splits Always active at ' + width);
          assert.ok(await editor.evaluate(node => node.scrollWidth <= node.clientWidth + 1));
          await editor.getByRole('checkbox', { name: /Usage analytics/ }).check();
          await editor.getByRole('button', { name: 'Save preferences' }).click();
          await page.getByText('Demo only · custom', { exact: true }).waitFor();
          if (layout !== 'inline') await manage.click();
          await editor.getByRole('button', { name: 'Withdraw optional consent' }).click();
          await page.getByText('Demo only · withdrawn', { exact: true }).waitFor();
        }
      }
      await page.setViewportSize({ width: 320, height: 740 });
      await presentation.selectOption('banner');
      await page.getByRole('button', { name: 'Reset choices' }).click();
    }
    const width = await page.evaluate(() => ({ body: document.documentElement.scrollWidth, viewport: innerWidth }));
    assert.ok(width.body <= width.viewport + 1, `${id} overflows the mobile viewport (${width.body} > ${width.viewport})`);
  }
  console.log(`Checked all ${COMPONENT_REGISTRY.length} previews at 320px, plus browser history and scroll restoration.`);

  await page.goto(origin + '/?component=offline-sync-status');
  await page.getByRole('checkbox', { name: 'Simulate lost acknowledgement' }).check();
  await page.getByRole('button', { name: 'Queue sample' }).click();
  await page.getByText('1 simulated receipts on this device', { exact: true }).waitFor();
  await page.getByRole('status').filter({ hasText: 'Waiting to send' }).waitFor();
  await page.reload();
  await page.getByRole('status').filter({ hasText: /^Sent$/ }).waitFor();
  await page.getByText('1 simulated receipts on this device', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Save for offline' }).click();
  await page.getByText('Saved on this device.', { exact: true }).waitFor();
  await context.setOffline(true);
  await page.getByRole('button', { name: 'Queue sample' }).click();
  await page.getByRole('status').filter({ hasText: 'Waiting to send' }).waitFor();
  await context.setOffline(false);
  await page.getByText('2 simulated receipts on this device', { exact: true }).waitFor();
  await page.waitForFunction(() => [...document.querySelectorAll('[aria-label="Offline recovery demo"] [role="status"]')]
    .filter((node) => node.textContent === 'Sent').length === 2);
  await page.getByRole('button', { name: 'Remove offline copy' }).click();
  await page.getByText('Offline copy removed.', { exact: true }).waitFor();
  console.log('Verified simulated acknowledgement loss, reopen recovery, offline queueing and reconnect with two unique receipts.');

  await page.goto(origin + '/?component=video-modal');
  await page.getByRole('button', { name: 'Save for offline' }).click();
  await page.getByText('Saved on this device.', { exact: true }).waitFor();
  await page.goto(origin + '/?component=button');
  await page.getByRole('button', { name: 'Save for offline' }).click();
  await page.getByText('Saved on this device.', { exact: true }).waitFor();
  await page.close();
  await context.setOffline(true);
  page = await context.newPage();
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto(origin + '/?view=saved');
  await page.getByRole('link', { name: 'Video Player Modal', exact: true }).click();
  await page.getByText(/this preview uses online media/i).waitFor();
  await page.getByRole('tab', { name: /Export Code/ }).click();
  await page.getByRole('button', { name: 'Copy Code' }).click();
  await page.getByRole('button', { name: 'Copied!' }).waitFor();
  assert.match(await page.evaluate(() => navigator.clipboard.readText()), /VideoModal/);
  await page.goto(origin + '/?component=button');
  await page.getByRole('button', { name: 'Primary action' }).waitFor();
  await page.goto(origin + '/?component=card');
  await page.getByText(/no offline copy of this component/i).waitFor();

  await context.setOffline(false);
  workerVersion = 2;
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.getRegistration();
    await registration.update();
    if (!registration.waiting) {
      await new Promise((complete) => {
        const worker = registration.installing;
        if (!worker) return complete();
        worker.addEventListener('statechange', () => {
          if (['installed', 'activated', 'redundant'].includes(worker.state)) complete();
        });
      });
    }
    if (!registration.waiting) throw new Error('Updated worker did not wait for open clients');
  });
  await page.goto('about:blank');
  await page.goto(origin + '/?view=saved');
  await page.evaluate(async () => {
    const registration = await navigator.serviceWorker.ready;
    if (registration.active.state !== 'activated') await new Promise((resolve) => {
      registration.active.addEventListener('statechange', resolve, { once: true });
    });
  });
  assert.ok((await page.evaluate(() => caches.keys())).some((key) => key.endsWith('-test-2')));
  await context.setOffline(true);
  await page.reload();
  await page.getByRole('link', { name: 'Video Player Modal', exact: true }).click();
  await page.getByRole('button', { name: 'Remove offline copy' }).click();
  await page.getByText('Offline copy removed.', { exact: true }).waitFor();
  await page.goto(origin + '/?view=saved');
  assert.equal(await page.getByRole('link', { name: 'Video Player Modal', exact: true }).count(), 0);
  await page.getByRole('link', { name: 'Button', exact: true }).click();
  await page.getByRole('button', { name: 'Remove offline copy' }).click();
  await page.getByText('Offline copy removed.', { exact: true }).waitFor();
  await page.goto(origin + '/?view=saved');
  await page.getByText(/saved copies will appear here/i).waitFor();
  assert.deepEqual(errors, []);
  console.log('Verified offline close and reopen, code copy, unsaved fallback, removal, and worker update with saved data.');
} finally {
  await browser?.close();
  server.close();
}
