const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  setMasterPassword: (password) => ipcRenderer.invoke('set-master-password', password),
  checkMasterPassword: (password) => ipcRenderer.invoke('check-master-password', password),
  loadEntries: () => ipcRenderer.invoke('load-entries'),
  saveEntries: (entries) => ipcRenderer.invoke('save-entries', entries),
});
