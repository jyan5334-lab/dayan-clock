const workspacePaths = require('./workspace-paths.cjs');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { chromium, _electron } = require(process.env.DAYAN_PLAYWRIGHT_MODULE || 'playwright');
const { checkBackgroundSwitching } = require('./check-background-switching.cjs');
const { checkIslandWallpaper } = require('./check-island-wallpaper.cjs');
const { checkIslandWeather } = require('./check-island-weather.cjs');
const root = path.resolve(__dirname, '..');
const packaged = process.argv.includes('--packaged');
const output = process.env.DAYAN_DYNAMIC_OUTPUT || workspacePaths.output('dynamic-backgrounds');
fs.mkdirSync(output, { recursive: true });
if (packaged) {
  const asar = require('@electron/asar');
  const archive = path.join(process.env.DAYAN_RELEASE_DIR, 'win-unpacked/resources/app.asar');
  for (const item of asar.listPackage(archive)) {
    const relative = item.replaceAll('\\', '/').replace(/^\//, '');
    if (!relative.startsWith('assets/backgrounds/dynamic/') && !['renderer/timer.js', 'renderer/backgrounds.js'].includes(relative)) continue;
    const file = path.join(root, relative);
    if (fs.statSync(file).isFile()) assert.deepEqual(asar.extractFile(archive, path.normalize(relative)), fs.readFileSync(file), `Packaged runtime differs from tested source: ${relative}`);
  }
}
const scenes = [
  { id: 'pelican-bike', file: 'pelican_bike.html', oldBars: [253, 246, 227] },
  { id: 'pelican-seaside', file: 'pelican_bike_seaside.html', oldBars: [43, 29, 58] }
];
const canvasScenes = [
  { id: 'fox-quest', file: 'fox_quest_wallpaper.html' }
];
assert.match(fs.readFileSync(path.join(root, 'assets/backgrounds/dynamic/derived/fox_quest_wallpaper.html'), 'utf8'), /function drawHUD\(\) \{\s+return;/, 'Fox wallpaper adapter must suppress HUD and progress bar');
let browser, desktop;
(async () => {
  browser = await chromium.launch({ headless: true, args: ['--allow-file-access-from-files'], ...(process.platform === 'win32' ? { executablePath: process.env.DAYAN_BROWSER_EXE || 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' } : {}) });
  const context = await browser.newContext({ viewport: { width: 800, height: 500 } });
  const pixelReader = await context.newPage();
  const data = fs.mkdtempSync(workspacePaths.temp('dayan-dynamic-'));
  const videoPath = path.join(data, 'test-cover.webm');
  fs.copyFileSync(path.join(__dirname, 'fixtures/wallpaper-cover.webm'), videoPath);
  await context.addInitScript(() => {
    let seed = 1;
    Math.random = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    let callbacks = [];
    performance.now = () => 0;
    window.requestAnimationFrame = callback => callbacks.push(callback);
    window.stepAnimation = time => { const pending = callbacks; callbacks = []; pending.forEach(callback => callback(time)); };
  });
  const results = [];
  for (const scene of scenes) {
    const source = await context.newPage(), adapted = await context.newPage();
    await source.goto(pathToFileURL(path.join(root, 'assets/backgrounds/dynamic/originals', scene.file)).href);
    await adapted.goto(pathToFileURL(path.join(root, 'assets/backgrounds/dynamic/animation.html')).href + '?scene=' + scene.id);
    await adapted.waitForSelector('html[data-ready=true]');
    const animation = adapted.frames().find(frame => frame.url().endsWith('/originals/' + scene.file));
    assert.ok(animation);
    let previous;
    const times = [0, 16.67, 33.34, ...Array.from({ length: 90 }, (_, index) => 50.01 + index * 50.01)];
    for (const time of times) {
      for (const frame of [source, animation]) await frame.evaluate(time => window.stepAnimation(time), time);
      const actual = await animation.locator('body > svg').evaluate(svg => svg.outerHTML);
      assert.equal(actual, await source.locator('body > svg').evaluate(svg => svg.outerHTML), `${scene.id}: SVG changed at ${time}`);
      if (previous && time > 0) assert.notEqual(actual, previous, 'Animation must advance');
      const clipped = await animation.locator('#pelican, #wheelR, #wheelF').evaluateAll(nodes => nodes.some(node => {
        const box = node.getBoundingClientRect();
        return box.left < 0 || box.top < 0 || box.right > innerWidth || box.bottom > innerHeight;
      }));
      assert.equal(clipped, false, `${scene.id}: subject clipped during animation at ${time}`);
      previous = actual;
    }
    const road = scene.id === 'pelican-bike' ? '#road' : '#waves line';
    const extendedRoad = await animation.locator('[data-scene-extension] line[stroke-dasharray]').first().getAttribute('stroke-dashoffset');
    assert.equal(extendedRoad, await animation.locator(road).first().getAttribute('stroke-dashoffset'), 'Extended road/waves must follow the original animation phase');
    assert.equal(await animation.locator('body > h1').isVisible(), false);
    assert.equal(await animation.locator('.ctrl').isVisible(), false);
    await adapted.screenshot({ path: path.join(output, `preview-${scene.id}.png`) });
    if (process.argv.includes('--update-previews')) fs.copyFileSync(path.join(output, `preview-${scene.id}.png`), path.join(root, 'assets/backgrounds/dynamic', `preview-${scene.id}.png`));
    const coverage = [];
    for (const [width, height] of [[800, 600], [1920, 1080], [1920, 1200], [3440, 1440], [5120, 1440], [1080, 1920], [800, 500]]) {
      await adapted.setViewportSize({ width, height });
      await animation.waitForFunction(() => {
        const box = document.querySelector('body > svg').getBoundingClientRect();
        const sky = document.querySelector('[data-extension-sky]').getBoundingClientRect();
        const expected = Math.min(innerWidth / 800, innerHeight / 500);
        return Math.abs(box.width - 800 * expected) < .1 && Math.abs(box.height - 500 * expected) < .1
          && Math.abs(box.bottom - innerHeight) < .1 && Math.abs(box.x - (innerWidth - box.width) / 2) < .1
          && sky.x <= .1 && sky.y <= .1 && sky.right >= innerWidth - .1 && sky.bottom >= innerHeight - .1;
      }, null, { polling: 50 });
      const box = await animation.locator('[data-extension-sky]').boundingBox();
      assert.ok(box.x <= .1 && box.y <= .1 && box.x + box.width >= width - .1 && box.y + box.height >= height - .1, `Extended scenery does not cover ${width}x${height}: ${JSON.stringify(box)}`);
      const subjects = await animation.locator('body > svg > circle, #pelican, #wheelR, #wheelF').evaluateAll(nodes => nodes.map(node => {
        const rect = node.getBoundingClientRect(); return { id: node.id || 'sun', x: rect.x, y: rect.y, right: rect.right, bottom: rect.bottom };
      }));
      assert.equal(subjects.length, 4);
      for (const subject of subjects) assert.ok(subject.x >= 0 && subject.y >= 0 && subject.right <= width && subject.bottom <= height, `Cropped subject at ${width}x${height}: ${JSON.stringify(subject)}`);
      const scale = await animation.locator('body > svg').evaluate(svg => { const m = svg.getScreenCTM(); return { x: m.a, y: m.d }; });
      assert.ok(Math.abs(scale.x - scale.y) < .001, 'Artwork must not stretch');
      assert.equal(await animation.locator('body > svg').getAttribute('viewBox'), '0 0 800 500');
      const screenshot = await adapted.screenshot({ path: path.join(output, `${scene.id}-${width}x${height}.png`) });
      const edges = await pixelReader.evaluate(async ({ png, bars }) => {
        const image = new Image(); image.src = `data:image/png;base64,${png}`; await image.decode();
        const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
        const ctx = canvas.getContext('2d'); ctx.drawImage(image, 0, 0);
        let oldBarPixels = 0, transparentPixels = 0;
        for (const fraction of [.05, .15, .25, .4, .55, .7, .85, .95]) {
          for (const [x, y] of [[1, Math.floor(image.height * fraction)], [image.width - 2, Math.floor(image.height * fraction)], [Math.floor(image.width * fraction), 1], [Math.floor(image.width * fraction), image.height - 2]]) {
            const pixel = ctx.getImageData(x, y, 1, 1).data;
            if (bars.every((value, index) => value === pixel[index])) oldBarPixels++;
            if (pixel[3] !== 255) transparentPixels++;
          }
        }
        return { samples: 32, oldBarPixels, transparentPixels };
      }, { png: screenshot.toString('base64'), bars: scene.oldBars });
      assert.equal(edges.oldBarPixels, 0, `${scene.id}: original demo background is exposed at the screen edges`);
      assert.equal(edges.transparentPixels, 0);
      coverage.push({ width, height, painted: box, scale, subjects, edges });
    }
    assert.equal(await animation.locator('body > svg').evaluate(svg => svg.outerHTML), previous, 'Resize must preserve the running animation document');
    results.push({ scene: scene.id, originalSvgIdentical: true, animationAdvances: true, animationFramesChecked: times.length, coverage });
    await source.close(); await adapted.close();
  }
  for (const scene of canvasScenes) {
    const adapted = await context.newPage();
    await adapted.goto(pathToFileURL(path.join(root, 'assets/backgrounds/dynamic/animation.html')).href + '?scene=' + scene.id);
    await adapted.waitForSelector('html[data-ready=true]');
    const animation = adapted.frames().find(frame => frame.url().endsWith('/derived/' + scene.file));
    assert.ok(animation);
    const canvas = animation.locator('#cv');
    assert.equal(await animation.locator('#bar').isVisible(), false, `${scene.id}: controls must be hidden`);
    assert.equal(await animation.locator('body').innerText(), '', `${scene.id}: source text must be hidden`);
    const rect = await canvas.boundingBox();
    assert.deepEqual({ x: rect.x, y: rect.y, width: rect.width, height: rect.height }, { x: 0, y: 0, width: 800, height: 500 });
    assert.equal(await canvas.evaluate(node => getComputedStyle(node).objectFit), 'fill', `${scene.id}: canvas adapter must fill the wallpaper viewport without side bars`);
    let previous = await canvas.evaluate(node => node.toDataURL());
    for (const time of [0, 16.67, 33.34, 50.01, 100.02, 200.04, 400.08, 700.14]) {
      await animation.evaluate(time => window.stepAnimation(time), time);
      const actual = await canvas.evaluate(node => node.toDataURL());
      if (time > 0) assert.notEqual(actual, previous, `${scene.id}: animation must advance at ${time}`);
      previous = actual;
    }
    await adapted.screenshot({ path: path.join(output, `preview-${scene.id}.png`) });
    if (process.argv.includes('--update-previews')) fs.copyFileSync(path.join(output, `preview-${scene.id}.png`), path.join(root, 'assets/backgrounds/dynamic', `preview-${scene.id}.png`));
    const coverage = [];
    for (const [width, height] of [[800, 600], [1920, 1080], [1920, 1200], [3440, 1440], [5120, 1440], [2048, 845], [1080, 1920], [800, 500]]) {
      await adapted.setViewportSize({ width, height });
      await animation.evaluate(time => {
        window.stepAnimation(time);
        window.stepAnimation(time + 16.67);
      }, 1000 + width + height);
      const box = await canvas.boundingBox();
      assert.deepEqual({ x: box.x, y: box.y, width: box.width, height: box.height }, { x: 0, y: 0, width, height }, `${scene.id}: canvas must cover ${width}x${height}`);
      assert.equal(await canvas.evaluate(node => getComputedStyle(node).objectFit), 'fill', `${scene.id}: canvas fit changed at ${width}x${height}`);
      const sceneBounds = await canvas.evaluate(node => JSON.parse(node.dataset.scene));
      assert.ok(Math.abs(sceneBounds.width / sceneBounds.height - 480 / 270) < .001, `${scene.id}: artwork must retain its original aspect ratio`);
      assert.ok(sceneBounds.x >= -.1 && sceneBounds.y >= -.1 && sceneBounds.x + sceneBounds.width <= width + .1 && sceneBounds.y + sceneBounds.height <= height + .1, `${scene.id}: original scene must remain fully visible`);
      assert.ok(await canvas.evaluate(node => Math.abs(node.width / node.height - innerWidth / innerHeight) < .002), `${scene.id}: CSS must not stretch the drawing buffer`);
      const screenshot = await adapted.screenshot({ path: path.join(output, `${scene.id}-${width}x${height}.png`) });
      const edges = await pixelReader.evaluate(async png => {
        const image = new Image(); image.src = `data:image/png;base64,${png}`; await image.decode();
        const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
        const ctx = canvas.getContext('2d'); ctx.drawImage(image, 0, 0);
        return Array.from({ length: 16 }, (_, index) => ctx.getImageData(index % 2 ? image.width - 2 : 1, Math.floor(image.height * (index / 16 + .03)), 1, 1).data[3]).every(alpha => alpha === 255);
      }, screenshot.toString('base64'));
      assert.equal(edges, true, `${scene.id}: transparent pixels at ${width}x${height}`);
      const painted = await canvas.evaluate(node => {
        const sample = document.createElement('canvas'); sample.width = 32; sample.height = 32;
        const sampleContext = sample.getContext('2d'); sampleContext.drawImage(node, 0, 0, 32, 32);
        const pixels = sampleContext.getImageData(0, 0, 32, 32).data;
        return new Set(Array.from({ length: pixels.length / 4 }, (_, index) => `${pixels[index * 4]},${pixels[index * 4 + 1]},${pixels[index * 4 + 2]}`)).size > 8;
      });
      assert.equal(painted, true, `${scene.id}: canvas was not painted after resizing to ${width}x${height}`);
      coverage.push({ width, height, painted: box, edges });
    }
    results.push({ scene: scene.id, sourcePreserved: true, controlsHidden: true, animationAdvances: true, coverage });
    await adapted.close();
  }
  results.push(await checkIslandWallpaper(browser, output));
  results.push({scene:'island-weather',...await checkIslandWeather(browser,path.join(output,'weather'))});
  await browser.close(); browser = null;
  fs.writeFileSync(path.join(data, 'preferences.json'), JSON.stringify({ settingsGuideVersion: 1, autoStart: false, style: 1 }));
  const env = { ...process.env, DAYAN_TEST: '1', DAYAN_TEST_DATA: data };
  delete env.ELECTRON_RUN_AS_NODE;
  desktop = await _electron.launch({ executablePath: packaged ? path.join(process.env.DAYAN_RELEASE_DIR, 'win-unpacked/DAYANClock.exe') : require(path.join(root, 'node_modules/electron')), args: packaged ? [] : [root], env });
  const page = await desktop.firstWindow();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') console.error(message.text()); });
  await page.waitForSelector('html[data-ready=true]');
  const selectionChecks = [];
  for (const scope of ['current', 'all']) selectionChecks.push(...await checkBackgroundSwitching(desktop, page, scope));
  const active = page.locator('#simple-timers > section:not([hidden])');
  assert.deepEqual(await page.evaluate(() => window.timerBackgrounds.filter(item => item.group === '动态背景').map(item => item.id).sort()), [...scenes, ...canvasScenes, { id: 'pelican-island' }].map(item => item.id).sort(), 'Every registered dynamic scene needs rendering coverage; new scenes must not be silently skipped');
  for (const scene of scenes) {
    await active.locator('[data-background-toggle]').click();
    assert.ok(await active.locator('.background-group-heading', { hasText: /^动态背景$/ }).isVisible());
    await active.locator(`[data-background="${scene.id}"]`).click();
    assert.equal(await active.locator('.timer').evaluate(timer => getComputedStyle(timer, '::before').display), 'none', 'Original colors must not be dimmed by wallpaper overlays');
    await active.frameLocator('.wallpaper-media > iframe').locator('html[data-ready=true]').waitFor();
    const wallpaper = await (await active.locator('.wallpaper-media > iframe').elementHandle()).contentFrame();
    assert.ok(wallpaper);
    await wallpaper.waitForSelector('html[data-ready=true]');
    const original = wallpaper.childFrames().find(frame => frame.url().endsWith('/originals/' + scene.file));
    const svgBefore = await original.locator('body > svg').evaluate(svg => svg.outerHTML);
    await original.waitForFunction(before => document.querySelector('body > svg').outerHTML !== before, svgBefore);
    await page.screenshot({ path: path.join(output, `${scene.id}-clock.png`) });
    await page.waitForTimeout(200);
    const state = await page.evaluate(() => window.dayan.load());
    assert.equal(state.widget.privateContent.simpleTimers[0].background, scene.id);
  }
  await page.evaluate(src => window.timerBackgrounds.push({ id: 'test-video', label: 'Video fixture', kind: 'video', src }), pathToFileURL(videoPath).href);
  const layouts = [
    { scope: 'all', area: { x: -1920, y: -1080, width: 5360, height: 2520 }, content: { x: 0, y: 0, width: 3440, height: 1440 }, displays: [{ id: 1, scaleFactor: 1.5, bounds: { x: 0, y: 0, width: 3440, height: 1440 } }, { id: 2, scaleFactor: 1, bounds: { x: -1920, y: -1080, width: 1920, height: 1080 } }] },
    { scope: 'all', area: { x: -1080, y: -1200, width: 3640, height: 3120 }, content: { x: 0, y: 0, width: 2560, height: 1440 }, displays: [{ id: 1, scaleFactor: 1.5, bounds: { x: 0, y: 0, width: 2560, height: 1440 } }, { id: 2, scaleFactor: 1, bounds: { x: -1080, y: 0, width: 1080, height: 1920 } }, { id: 3, scaleFactor: 2, bounds: { x: 0, y: -1200, width: 1920, height: 1200 } }] },
    { scope: 'all', area: { x: -1080, y: -900, width: 4280, height: 2820 }, content: { x: 0, y: 0, width: 1920, height: 1080 }, displays: [{ id: 1, bounds: { x: 0, y: 0, width: 1920, height: 1080 } }, { id: 2, bounds: { x: -1080, y: 0, width: 1080, height: 1920 } }, { id: 3, bounds: { x: 0, y: -900, width: 1600, height: 900 } }, { id: 4, bounds: { x: 1920, y: 0, width: 1280, height: 1024 } }] },
    null
  ];
  const multiDisplayChecks = [];
  const items = await page.evaluate(() => window.timerBackgrounds.map(item => ({ id: item.id, tag: item.kind === 'html' ? 'IFRAME' : item.kind === 'video' ? 'VIDEO' : 'IMG' })));
  for (const item of items) {
    await page.evaluate(id => document.querySelector('[data-variant]:not([hidden]) [data-background="' + (id === 'test-video' ? 'mountains' : id) + '"]').dataset.background = id, item.id);
    await active.locator(`[data-background="${item.id}"]`).evaluate(button => button.click());
    for (const layout of layouts) {
      await page.evaluate(layout => {
        const root = document.getElementById('simple-timers');
        root.dispatchEvent(new CustomEvent('dayan:presentation-layout', { detail: layout }));
        root.dispatchEvent(new Event('dayan:refresh'));
      }, layout);
      const expected = (layout?.displays || [null]).map(display => ({ tag: item.tag, id: display ? String(display.id) : null, left: display ? `${display.bounds.x - layout.area.x}px` : '', top: display ? `${display.bounds.y - layout.area.y}px` : '', width: display ? `${display.bounds.width}px` : '', height: display ? `${display.bounds.height}px` : '' }));
      const tiles = await active.locator('.wallpaper-media > *').evaluateAll(frames => frames.map(frame => ({ tag: frame.tagName, id: frame.dataset.display || null, left: frame.style.left, top: frame.style.top, width: frame.style.width, height: frame.style.height })));
      assert.deepEqual(tiles, expected, `${item.id}: per-display media geometry`);
      if (item.tag !== 'IFRAME') {
        await page.waitForFunction(() => {
          const media = document.querySelector('[data-variant]:not([hidden]) .wallpaper-media > *');
          if (media.error) throw new Error(media.error.message);
          return media.tagName === 'IMG' ? media.complete && media.naturalWidth > 0 : media.readyState >= 2;
        });
        assert.equal(await active.locator('.wallpaper-media > *').first().evaluate(media => getComputedStyle(media).objectFit), 'cover');
      } else if (scenes.some(scene => scene.id === item.id)) {
        for (const handle of await active.locator('.wallpaper-media > iframe').elementHandles()) {
          const adapter = await handle.contentFrame(); await adapter.waitForSelector('html[data-ready=true]');
          const original = adapter.childFrames().find(frame => frame.url().includes('/originals/'));
          await original.waitForFunction(() => {
            const rect = document.querySelector('body > svg').getBoundingClientRect();
            const scene = document.querySelector('[data-extension-sky]').getBoundingClientRect();
            return rect.left >= -.1 && rect.top >= -.1 && rect.right <= innerWidth + .1 && rect.bottom <= innerHeight + .1 && scene.left <= .1 && scene.top <= .1 && scene.right >= innerWidth - .1 && scene.bottom >= innerHeight - .1;
          });
        }
      } else if (item.id === 'pelican-island') {
        await desktop.evaluate(({BrowserWindow})=>{for(const window of BrowserWindow.getAllWindows())window.webContents.send('dayan:weather-state',{ok:true,condition:'rain',temperatureC:18,cloudCover:90,moonIllumination:70});});
        for (const handle of await active.locator('.wallpaper-media > iframe').elementHandles()) {
          const frame = await handle.contentFrame();
          await frame.waitForSelector('html[data-ready=true]');
          await frame.waitForFunction(()=>window.__pelican.getState().weather?.condition==='rain');
          await frame.waitForFunction(() => {
            const p=window.__pelican, c=document.querySelector('canvas'), r=c.getBoundingClientRect();
            return p.getState().frames>2 && Math.abs(r.width-innerWidth)<.1 && Math.abs(r.height-innerHeight)<.1 && Math.abs(p.camera.aspect-innerWidth/innerHeight)<.001;
          });
          const allowed=await handle.getAttribute('data-greetings');
          await frame.waitForFunction(allowed=>window.__pelican.getState().greetingsAllowed===(allowed==='true'),allowed);
        }
        assert.equal(await active.locator('.wallpaper-media > iframe[data-greetings="true"]').count(), 1, 'Only the primary display may show greetings');
      } else if (canvasScenes.some(scene => scene.id === item.id)) {
        for (const handle of await active.locator('.wallpaper-media > iframe').elementHandles()) {
          const adapter = await handle.contentFrame(); await adapter.waitForSelector('html[data-ready=true]');
          const animation = adapter.childFrames().find(frame => frame.url().includes('/derived/'));
          await animation.waitForFunction(() => {
            const canvas = document.getElementById('cv'), rect = canvas.getBoundingClientRect();
            const scene = JSON.parse(canvas.dataset.scene);
            return Math.abs(rect.width - innerWidth) < .1 && Math.abs(rect.height - innerHeight) < .1
              && Math.abs(scene.width / scene.height - 480 / 270) < .001
              && scene.x >= -.1 && scene.y >= -.1 && scene.x + scene.width <= innerWidth + .1 && scene.y + scene.height <= innerHeight + .1;
          });
          const pixels = await animation.locator('#cv').evaluate(canvas => {
            const ctx = canvas.getContext('2d');
            return [1, canvas.width - 2].every(x => [1, Math.floor(canvas.height / 2), canvas.height - 2].every(y => ctx.getImageData(x, y, 1, 1).data[3] === 255));
          });
          assert.equal(pixels, true, `${item.id}: packaged display tile must have painted edges`);
        }
      }
      multiDisplayChecks.push({ id: item.id, displays: tiles.length, tiles });
    }
  }
  assert.deepEqual(errors, []);
  const report = { result: 'passed', packaged, results, selectionChecks, multiDisplayChecks, errors, data };
  fs.writeFileSync(path.join(output, 'validation.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify({ result: report.result, packaged, scenes: results.length, renderedCoverageChecks: results.reduce((sum, result) => sum + (result.coverage || result.cameras || []).length, 0), mediaLayoutChecks: multiDisplayChecks.length, errors, output }, null, 2));
})().catch(error => { console.error(error.stack); process.exitCode = 1; }).finally(async () => { if (browser) await browser.close(); if (desktop) await desktop.close(); });
