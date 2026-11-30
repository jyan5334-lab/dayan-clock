const path = require('node:path');
const { BrowserWindow, ipcMain } = require('electron');

function createClockPositionEditor({ active, readPosition, onPointer, onDone, onCancel }) {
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
      const bounds = window.getBounds();
      drag = { mode: pointer.mode === 'resize' ? 'resize' : 'move', startX: pointer.x, startY: pointer.y, startWidth: bounds.width, startHeight: bounds.height };
      onPointer?.({ ...pointer, phase: 'start', mode: drag.mode, startX: drag.startX, startY: drag.startY, startWidth: drag.startWidth, startHeight: drag.startHeight });
      return;
    }
    if (!drag || !['move', 'end', 'cancel'].includes(pointer.phase)) return;
    const payload = { ...pointer, mode: drag.mode, startX: drag.startX, startY: drag.startY, startWidth: drag.startWidth, startHeight: drag.startHeight };
    if (pointer.phase === 'cancel') { drag = null; onPointer?.({ ...payload, phase: 'cancel' }); return; }
    onPointer?.(payload);
    if (pointer.phase === 'end') drag = null;
  });
  ipcMain.on('dayan:position-done', event => { if (trusted(event)) onDone?.(); });
  ipcMain.on('dayan:position-cancel', event => { if (trusted(event)) onCancel?.(); });
  return {
    close,
    sync() { if (!active()) close(); },
    update(rect, layout) {
      if (!active()) { close(); return; }
      if (!rect || !layout?.area || !['x', 'y', 'width', 'height'].every(key => Number.isFinite(rect[key])) || rect.width <= 0 || rect.height <= 0) return;
      area = layout.area;
      const width = Math.min(area.width, Math.max(120, Math.ceil(rect.width) + 24));
      const height = Math.min(area.height, Math.max(80, Math.ceil(rect.height) + 24));
      const bounds = {
        x: Math.round(Math.max(area.x, Math.min(area.x + area.width - width, layout.area.x + rect.x - 12))),
        y: Math.round(Math.max(area.y, Math.min(area.y + area.height - height, layout.area.y + rect.y - 12))),
        width, height
      };
      if (window && !window.isDestroyed()) {
        if (!drag && Object.keys(bounds).some(key => window.getBounds()[key] !== bounds[key])) window.setBounds(bounds, false);
        return;
      }
      const created = window = new BrowserWindow({ ...bounds, frame: false, transparent: true, backgroundColor: '#00000000', resizable: false, skipTaskbar: true, show: false, webPreferences: { preload: path.join(__dirname, 'clock-position-preload.cjs'), nodeIntegration: false, contextIsolation: true, sandbox: true } });
      created.setAlwaysOnTop(true, 'floating');
      created.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
      created.webContents.on('will-navigate', event => event.preventDefault());
      created.on('closed', () => { if (window === created) { window = null; drag = null; onCancel?.(); } });
      created.once('ready-to-show', () => { if (!created.isDestroyed() && active()) created.showInactive(); });
      created.loadFile(path.join(__dirname, 'clock-position.html')).catch(error => { console.error('Clock position editor:', error.message); if (window === created) onCancel?.(); });
    }
  };
}

module.exports = { createClockPositionEditor };
