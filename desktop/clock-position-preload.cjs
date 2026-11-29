const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('clockPosition', {
  pointer: value => ipcRenderer.send('dayan:position-pointer', value),
  done: () => ipcRenderer.send('dayan:position-done')
});
