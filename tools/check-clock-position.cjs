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
    const findHandle = async () => {
      await page.waitForFunction(() => document.documentElement.dataset.clockDrag === 'true');
      for (let attempt = 0; attempt < 80; attempt++) {
        const handle = desktop.windows().find(window => window.url().endsWith('/clock-position.html'));
        if (handle) { await handle.waitForSelector('#done svg'); return handle; }
        await page.waitForTimeout(100);
      }
      throw Error('Native clock-position input window was not created');
    };
    let handle = await findHandle();
    handle.on('pageerror', error => errors.push(error.message));
    await editor.locator('#settings-close').click();
    await page.waitForTimeout(500);
    assert.equal(snapshot().extendedStyle, before.extendedStyle, 'Editing must not change Explorer-hosted mouse/layered styles');
    assert.deepEqual(snapshot().client, before.client, 'Editing must not change fullscreen geometry');
    const enabledCaptures = await capture('enabled');
    const overlay = await desktop.evaluate(({ BrowserWindow, screen }) => {
      const win = BrowserWindow.getAllWindows().find(win => win.webContents.getURL().endsWith('/clock-position.html'));
      return { bounds: win.getBounds(), handle: win.getNativeWindowHandle().readBigUInt64LE().toString(), primary: screen.getPrimaryDisplay().bounds };
    });
    assert.ok(overlay.bounds.x >= overlay.primary.x && overlay.bounds.y >= overlay.primary.y);
    assert.ok(overlay.bounds.x + overlay.bounds.width <= overlay.primary.x + overlay.primary.width);
    assert.ok(overlay.bounds.y + overlay.bounds.height <= overlay.primary.y + overlay.primary.height);
    const target = native(['point', overlay.bounds.x + 20, overlay.bounds.y + 20]).window;
    assert.ok(target.handle === overlay.handle || target.parent === overlay.handle, 'Actual native hit testing must reach the drag handle, not desktop icons');
    await handle.evaluate(() => {
      window.pointerTrace = [];
      for (const type of ['pointerdown', 'pointermove', 'pointerup', 'pointercancel']) document.addEventListener(type, event => window.pointerTrace.push({ type, x: event.screenX, y: event.screenY, target: event.target.tagName }), true);
    });
    await (await desktop.browserWindow(handle)).evaluate(win => { win.show(); win.focus(); });
    await page.waitForTimeout(150);
    const mouse = await desktop.evaluate(({ screen }, bounds) => ({ start: screen.dipToScreenPoint({ x: bounds.x + 45, y: bounds.y + 45 }), end: screen.dipToScreenPoint({ x: bounds.x + 135, y: bounds.y + 90 }), restore: screen.dipToScreenPoint(screen.getCursorScreenPoint()) }), overlay.bounds);
    let mouseResult = { status: 0, stdout: 'Synthetic pointer events; no OS mouse injection' };
    if (syntheticDrag) {
      await handle.mouse.move(45, 45);
      await handle.mouse.down();
      await handle.mouse.move(135, 90);
      await handle.mouse.up();
    } else mouseResult = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-EncodedCommand', Buffer.from(`Add-Type -TypeDefinition 'using System; using System.Runtime.InteropServices; public class PositionDrag { [StructLayout(LayoutKind.Sequential)] public struct Point { public int X,Y; } [DllImport("user32.dll")] public static extern bool SetCursorPos(int x,int y); [DllImport("user32.dll")] public static extern bool GetCursorPos(out Point p); [DllImport("user32.dll")] public static extern IntPtr WindowFromPoint(Point p); [DllImport("user32.dll")] public static extern IntPtr SetThreadDpiAwarenessContext(IntPtr c); [DllImport("user32.dll")] public static extern void mouse_event(uint flags,uint x,uint y,uint data,UIntPtr extra); }'
[PositionDrag]::SetThreadDpiAwarenessContext([IntPtr](-4)) | Out-Null
try {
  [PositionDrag]::SetCursorPos(${mouse.start.x},${mouse.start.y}) | Out-Null
  $p=New-Object PositionDrag+Point
  [PositionDrag]::GetCursorPos([ref]$p) | Out-Null
  Write-Output ('start: '+$p.X+','+$p.Y+' hwnd='+[PositionDrag]::WindowFromPoint($p))
  [PositionDrag]::mouse_event(2,0,0,0,[UIntPtr]::Zero)
  Start-Sleep -Milliseconds 100
  for ($step=1; $step -le 8; $step++) { [PositionDrag]::SetCursorPos(${mouse.start.x}+[int]((${mouse.end.x}-${mouse.start.x})*$step/8),${mouse.start.y}+[int]((${mouse.end.y}-${mouse.start.y})*$step/8)) | Out-Null; Start-Sleep -Milliseconds 40 }
} finally {
  [PositionDrag]::mouse_event(4,0,0,0,[UIntPtr]::Zero)
  [PositionDrag]::SetCursorPos(${mouse.restore.x},${mouse.restore.y}) | Out-Null
}`, 'utf16le').toString('base64')], { encoding: 'utf8', windowsHide: true });
    assert.equal(mouseResult.status, 0, mouseResult.stderr);
    await page.waitForTimeout(300);
    fs.writeFileSync(path.join(data, 'native-drag.json'), JSON.stringify({ overlay, mouse, target, mouseOutput: mouseResult.stdout, trace: await handle.evaluate(() => window.pointerTrace), position: await page.evaluate(() => window.dayanDisplaySettings.clockPosition) }, null, 2));
    await page.waitForFunction(() => Math.abs(window.dayanDisplaySettings.clockPosition.x) > .005);
    const position = await page.evaluate(() => window.dayanDisplaySettings.clockPosition);
    assert.ok(Math.abs(position.x - 90 / overlay.primary.width) < .002, 'Native horizontal drag must track system coordinates');
    assert.ok(Math.abs(position.y - 45 / overlay.primary.height) < .002, 'Native vertical drag must track system coordinates');
    await handle.locator('#done').click();
    await page.waitForFunction(() => window.dayanDisplaySettings.dragClock === false);
    assert.deepEqual(snapshot().client, before.client);
    assert.equal(snapshot().extendedStyle, before.extendedStyle);
    assert.ok(!desktop.windows().some(window => window.url().endsWith('/clock-position.html')));
    editor = await openSettings();
    assert.equal(await editor.locator('#drag-clock-position').isChecked(), false);
    // Repeated enables and all styles use the same independent input surface.
    for (const style of [0, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 1]) {
      await editor.evaluate(style => document.querySelector(`[data-style="${style}"]`).click(), style);
      await editor.locator('#drag-clock-position').check();
      handle = await findHandle();
      await page.waitForTimeout(120);
      assert.equal(snapshot().extendedStyle, before.extendedStyle);
      await editor.locator('#drag-clock-position').uncheck();
      await page.waitForFunction(() => window.dayanDisplaySettings.dragClock === false);
    }
    await editor.locator('#drag-clock-position').check();
    handle = await findHandle();
    await handle.press('body', 'Escape').catch(error => { if (!/closed/i.test(error.message)) throw error; });
    await page.waitForFunction(() => window.dayanDisplaySettings.dragClock === false);
    await editor.locator('#drag-clock-position').check();
    handle = await findHandle();
    await desktop.evaluate(() => globalThis.__dayanTrayMenu.items.find(item => item.label.startsWith('最小化')).click());
    await page.waitForSelector('html[data-fullscreen=false]');
    await page.waitForFunction(() => window.dayanDisplaySettings.dragClock === false);
    assert.ok(!desktop.windows().some(window => window.url().endsWith('/clock-position.html')));
    assert.deepEqual(await page.evaluate(() => window.dayanDisplaySettings.clockPosition), position);
    assert.deepEqual(errors, []);
    await desktop.close(); desktop = null;
    assert.deepEqual(JSON.parse(fs.readFileSync(preferences)).displaySettings.clockPosition, position);
    page = await launch();
    assert.equal(await page.evaluate(() => window.dayanDisplaySettings.dragClock), false);
    assert.deepEqual(await page.evaluate(() => window.dayanDisplaySettings.clockPosition), position);
    editor = await openSettings();
    await editor.locator('#drag-clock-position').check();
    handle = await findHandle();
    const configured = await page.evaluate(() => window.dayan.securitySetPassword({ next: '123456', current: '', recovery: { question: 'teacher', answer: 'test teacher' } }));
    assert.equal(configured.ok, true);
    assert.equal(await page.evaluate(() => window.dayan.securityLock()), true);
    await page.waitForSelector('html.locked');
    assert.ok(!desktop.windows().some(window => window.url().endsWith('/clock-position.html')));
    assert.equal(await page.evaluate(() => window.dayan.securityVerify('123456')), true);
    await page.waitForSelector('html[data-desktop-hosted=true]');
    assert.equal(await page.evaluate(() => window.dayanDisplaySettings.dragClock), false);
    assert.deepEqual(await page.evaluate(() => window.dayanDisplaySettings.clockPosition), position);
    editor = await openSettings();
    await editor.locator('#drag-clock-position').check();
    handle = await findHandle();
    const closed = desktop.waitForEvent('close');
    await desktop.evaluate(() => globalThis.__dayanTrayMenu.items.find(item => item.label.startsWith('退出')).click()).catch(error => { if (!/closed|destroyed/i.test(error.message)) throw error; });
    await closed; desktop = null;
    checks.push({ scope, nativeStylesUnchanged: true, physicalDisplays: { before: beforeCaptures, enabled: enabledCaptures }, nativeHitTest: true, nativeMouseDrag: !syntheticDrag, syntheticPointerDrag: syntheticDrag, position, styles: 14, closeEscapeMinimizeExitRestart: true, lockUnlock: true });
  }
  fs.writeFileSync(path.join(output, 'validation.json'), JSON.stringify({ result: 'passed', packaged, checks }, null, 2));
  console.log(JSON.stringify({ result: 'passed', packaged, checks, output }, null, 2));
})().catch(error => { console.error(error.stack); console.error(output); process.exitCode = 1; }).finally(async () => { if (desktop) await desktop.close(); });
