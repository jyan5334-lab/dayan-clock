const path = require('node:path');
const { BrowserWindow, ipcMain } = require('electron');

function createClockPositionEditor({ active, readPosition, onPosition, onDone }) {
  let window, area, drag;
  const close = () => {
    const previous = window;
    window = null;
    drag = null;
    if (previous && !previous.isDestroyed()) previous.destroy();
  };
  const trusted = event => window && !window.isDestroyed() && event.sender === window.webContents && active();
  ipcMain.on('dayan:position-pointer', (event, pointer) => {
    if (!trusted(event) || !pointer || !Number.isFinite(pointer.x) || !Number.isFinite(pointer.y)) return;
    if (pointer.phase === 'start') {
      drag = { x: pointer.x, y: pointer.y, bounds: window.getBounds(), position: readPosition() };
      return;
    }
    if (!drag || !['move', 'end', 'cancel'].includes(pointer.phase)) return;
    if (pointer.phase !== 'cancel') {
      const dx = Math.max(area.x - drag.bounds.x, Math.min(area.x + area.width - drag.bounds.x - drag.bounds.width, pointer.x - drag.x));
      const dy = Math.max(area.y - drag.bounds.y, Math.min(area.y + area.height - drag.bounds.y - drag.bounds.height, pointer.y - drag.y));
      // Keep the input surface stationary until release. Moving it underneath
      // pointer capture can synthesize mouse moves with stale screen origins.
      const bounded = value => Math.max(-1, Math.min(1, value));
      onPosition({ x: bounded(drag.position.x + dx / area.width), y: bounded(drag.position.y + dy / area.height) });
    }
    if (pointer.phase !== 'move') drag = null;
  });
  ipcMain.on('dayan:position-done', event => { if (trusted(event)) onDone(); });
  return {
    close,
    sync() { if (!active()) close(); },
    update(rect, layout) {
      if (!active()) { close(); return; }
      if (!rect || !['x', 'y', 'width', 'height'].every(key => Number.isFinite(rect[key])) || rect.width <= 0 || rect.height <= 0) return;
      area = layout.content;
      const width = Math.min(area.width, Math.max(40, Math.ceil(rect.width) + 12));
      const height = Math.min(area.height, Math.max(40, Math.ceil(rect.height) + 12));
      const bounds = {
        x: Math.round(Math.max(area.x, Math.min(area.x + area.width - width, layout.area.x + rect.x - 6))),
        y: Math.round(Math.max(area.y, Math.min(area.y + area.height - height, layout.area.y + rect.y - 6))), width, height
      };
      if (window && !window.isDestroyed()) {
        if (!drag && Object.keys(bounds).some(key => window.getBounds()[key] !== bounds[key])) window.setBounds(bounds, false);
        return;
      }
      // Never change mouse transparency on the Explorer-hosted wallpaper. A
      // small separate window receives input without invalidating that surface.
      const created = window = new BrowserWindow({ ...bounds, frame: false, transparent: true, backgroundColor: '#00000000', resizable: false, skipTaskbar: true, show: false, webPreferences: { preload: path.join(__dirname, 'clock-position-preload.cjs'), nodeIntegration: false, contextIsolation: true, sandbox: true } });
      created.setAlwaysOnTop(true, 'floating');
      created.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
      created.webContents.on('will-navigate', event => event.preventDefault());
      created.on('closed', () => { if (window === created) { window = null; drag = null; onDone(); } });
      created.once('ready-to-show', () => { if (!created.isDestroyed() && active()) created.showInactive(); });
      created.loadFile(path.join(__dirname, 'clock-position.html')).catch(error => { console.error('Clock position editor:', error.message); if (window === created) onDone(); });
    }
  };
}

module.exports = { createClockPositionEditor };
