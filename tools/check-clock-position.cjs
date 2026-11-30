const workspacePaths = require('./workspace-paths.cjs');
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const { _electron } = require(process.env.DAYAN_PLAYWRIGHT_MODULE || 'playwright');
const root = path.resolve(__dirname, '..');
const packaged = process.argv.includes('--packaged');
const syntheticDrag = process.env.DAYAN_SYNTHETIC_DRAG === '1';
const output = fs.mkdtempSync(workspacePaths.temp('dayan-clock-position-'));
const native = args => {
  const result = spawnSync(path.join(root, 'assets/DAYANDesktopHost.exe'), args.map(String), { encoding: 'utf8', windowsHide: true });
  assert.equal(result.status, 0, result.stderr || result.stdout);
  return JSON.parse(result.stdout);
};
let desktop;
const checks = [];
(async () => {
  for (const scope of ['current', 'all']) {
    const data = path.join(output, scope);
    fs.mkdirSync(data);
    const preferences = path.join(data, 'preferences.json');
    fs.writeFileSync(preferences, JSON.stringify({ settingsGuideVersion: 1, autoStart: true, style: 1, windowLayers: { unlocked: 'bottom', locked: 'top', displayScope: scope } }));
    const env = { ...process.env, DAYAN_TEST: '1', DAYAN_TEST_DATA: data };
    delete env.ELECTRON_RUN_AS_NODE;
    const launch = async () => {
      desktop = await _electron.launch({ executablePath: packaged ? path.join(process.env.DAYAN_RELEASE_DIR, 'win-unpacked/DAYANClock.exe') : require(path.join(root, 'node_modules/electron')), args: [...(packaged ? [] : [root]), '--dayan-login-start'], env });
      const page = await desktop.firstWindow();
      await page.waitForSelector('html[data-desktop-hosted=true]');
      return page;
    };
    let page = await launch();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const hwnd = await desktop.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows()[0].getNativeWindowHandle().readBigUInt64LE().toString());
    const snapshot = () => native(['inspect']).windows.find(window => window.handle === hwnd);
    const before = snapshot();
    const capture = async label => {
      const captures = await desktop.evaluate(async ({ desktopCapturer }) => {
        const sources = await desktopCapturer.getSources({ types: ['screen'], thumbnailSize: { width: 960, height: 540 } });
        return sources.map(source => {
          const image = source.thumbnail, size = image.getSize(), bitmap = image.toBitmap();
          let white = 0, samples = 0;
          for (let y = 0; y < size.height; y += 4) for (let x = 0; x < size.width; x += 4) {
            const i = (y * size.width + x) * 4;
            if (bitmap[i] > 235 && bitmap[i+1] > 235 && bitmap[i+2] > 235) white++;
            samples++;
          }
          return { id: source.display_id, whiteRatio: white / samples, png: image.toPNG().toString('base64') };
        });
      });
      for (const item of captures) {
        fs.writeFileSync(path.join(data, `${label}-${item.id}.png`), Buffer.from(item.png, 'base64'));
        delete item.png;
        assert.ok(item.whiteRatio < .95, `${scope} ${label}: physical display ${item.id} must not become a white surface`);
      }
      return captures;
    };
    const beforeCaptures = await capture('before');
    const openSettings = async () => {
      const waiting = desktop.waitForEvent('window');
      await desktop.evaluate(() => globalThis.__dayanTrayMenu.items.find(item => item.label === '设置').click());
      const editor = await waiting;
      await editor.waitForSelector('html[data-ready=true]');
      await editor.locator('[data-settings-tab=almanac]').click();
      return editor;
    };
    let editor = await openSettings();
    await editor.locator('#drag-clock-position').check();
    await page.waitForFunction(() => window.dayanDisplaySettings.dragClock === true);
    await page.waitForTimeout(300);
    assert.ok(!desktop.windows().some(window => window.url().endsWith('/clock-position.html')), 'Permission alone must not open the editor');
    const findHandle = async () => {
      await page.waitForFunction(() => document.documentElement.dataset.clockDrag === 'true');
      for (let attempt = 0; attempt < 80; attempt++) {
        const handle = desktop.windows().find(window => window.url().endsWith('/clock-position.html'));
        if (handle) { await handle.waitForSelector('#done svg'); return handle; }
        await page.waitForTimeout(100);
      }
      throw Error('Native clock-position input window was not created');
    };
    const startEdit = async () => {
      assert.equal(await page.evaluate(() => window.dayan.startClockEdit()), true);
      const handle = await findHandle();
      handle.on('pageerror', error => errors.push(error.message));
      return handle;
    };
    let handle = await startEdit();
    await editor.locator('#settings-close').click();
    await page.waitForTimeout(500);
    assert.equal(snapshot().extendedStyle, before.extendedStyle, 'Editing must not change Explorer-hosted mouse/layered styles');
    assert.deepEqual(snapshot().client, before.client, 'Editing must not change fullscreen geometry');
    await capture('enabled');
    const overlay = await desktop.evaluate(({ BrowserWindow, screen }) => {
      const win = BrowserWindow.getAllWindows().find(win => win.webContents.getURL().endsWith('/clock-position.html'));
      return { bounds: win.getBounds(), handle: win.getNativeWindowHandle().readBigUInt64LE().toString(), primary: screen.getPrimaryDisplay().bounds };
    });
    assert.ok(overlay.bounds.x >= overlay.primary.x && overlay.bounds.y >= overlay.primary.y);
    const original = await page.evaluate(() => ({ ...window.dayanDisplaySettings.clockPosition }));
    await handle.evaluate(() => {
      const send = (phase, x, y) => window.clockPosition.pointer({ phase, mode: 'move', x, y });
      send('start', 600, 400); send('move', 690, 445); send('end', 690, 445);
    });
    await page.waitForFunction(() => Math.abs(window.dayanDisplaySettings.clockPosition.x) > .005);
    const moved = await page.evaluate(() => ({ ...window.dayanDisplaySettings.clockPosition }));
    assert.ok(moved.x > original.x, 'Editor move must update the live preview');
    await handle.locator('#cancel').click();
    await page.waitForFunction(() => document.documentElement.dataset.clockDrag === 'false');
    assert.deepEqual(await page.evaluate(() => window.dayanDisplaySettings.clockPosition), original, 'Cancel must roll back the preview');
    assert.deepEqual(snapshot().client, before.client);
    assert.equal(snapshot().extendedStyle, before.extendedStyle);
    assert.ok(!desktop.windows().some(window => window.url().endsWith('/clock-position.html')));
    handle = await startEdit();
    await handle.evaluate(() => {
      const send = (phase, x, y) => window.clockPosition.pointer({ phase, mode: 'resize', x, y });
      send('start', 600, 400); send('move', 760, 560); send('end', 760, 560);
    });
    await page.waitForFunction(() => window.dayanDisplaySettings.clockScale > 1);
    await handle.locator('#done').click();
    await page.waitForFunction(() => document.documentElement.dataset.clockDrag === 'false');
    assert.ok((await page.evaluate(() => window.dayanDisplaySettings.clockScale)) > 1, 'Confirm must persist the preview scale');
    editor = await openSettings();
    assert.equal(await editor.locator('#drag-clock-position').isChecked(), true);
    for (const style of [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 1]) {
      await editor.evaluate(style => document.querySelector(`[data-style="${style}"]`).click(), style);
      handle = await startEdit();
      await handle.locator('#cancel').click();
      await page.waitForFunction(() => document.documentElement.dataset.clockDrag === 'false');
    }
    await editor.locator('#settings-close').click();
    handle = await startEdit();
    await desktop.evaluate(() => globalThis.__dayanTrayMenu.items.find(item => item.label.startsWith('最小化')).click());
    await page.waitForSelector('html[data-fullscreen=false]');
    assert.ok(!desktop.windows().some(window => window.url().endsWith('/clock-position.html')));
    assert.equal(await page.evaluate(() => window.dayanDisplaySettings.dragClock), true, 'Minimize must preserve edit permission');
    assert.equal(await page.evaluate(() => window.dayanDisplaySettings.clockEditActive), false);
    assert.deepEqual(errors, []);
    await desktop.close(); desktop = null;
    const saved = JSON.parse(fs.readFileSync(preferences));
    assert.equal(saved.displaySettings.clockEditActive, false, 'Edit mode must never persist as active');
    assert.ok(saved.displaySettings.clockScale > 1, 'Confirmed scale must persist');
    page = await launch();
    assert.equal(await page.evaluate(() => window.dayanDisplaySettings.dragClock), true, 'Edit permission must survive restart');
    assert.equal(await page.evaluate(() => window.dayanDisplaySettings.clockEditActive), false, 'Restart must begin outside edit mode');
    assert.ok(!desktop.windows().some(window => window.url().endsWith('/clock-position.html')));
    editor = await openSettings();
    const configured = await page.evaluate(() => window.dayan.securitySetPassword({ next: '123456', current: '', recovery: { question: 'teacher', answer: 'test teacher' } }));
    assert.equal(configured.ok, true);
    assert.equal(await page.evaluate(() => window.dayan.securityLock()), true);
    await page.waitForSelector('html.locked');
    assert.ok(!desktop.windows().some(window => window.url().endsWith('/clock-position.html')));
    assert.equal(await page.evaluate(() => window.dayan.securityVerify('123456')), true);
    await page.waitForSelector('html[data-desktop-hosted=true]');
    assert.equal(await page.evaluate(() => window.dayanDisplaySettings.dragClock), true);
    assert.equal(await page.evaluate(() => window.dayanDisplaySettings.clockEditActive), false);
    editor = await openSettings();
    const closed = desktop.waitForEvent('close');
    await desktop.evaluate(() => globalThis.__dayanTrayMenu.items.find(item => item.label.startsWith('退出')).click()).catch(error => { if (!/closed|destroyed/i.test(error.message)) throw error; });
    await closed; desktop = null;
    checks.push({ scope, nativeStylesUnchanged: true, physicalDisplays: { before: beforeCaptures }, cancelAndConfirm: true, scalePersistence: true, styles: 14, restartAndLockUnlock: true });
  }
  fs.writeFileSync(path.join(output, 'validation.json'), JSON.stringify({ result: 'passed', packaged, checks }, null, 2));
  console.log(JSON.stringify({ result: 'passed', packaged, checks, output }, null, 2));
})().catch(error => { console.error(error.stack); console.error(output); process.exitCode = 1; }).finally(async () => { if (desktop) await desktop.close(); });
