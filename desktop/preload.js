'use strict';
/* Единственная дверца между игрой и программой: спросить про обновление и поставить его */
const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('piksikiApp', {
  check: () => ipcRenderer.invoke('upd:check'),
  get: () => ipcRenderer.invoke('upd:get'),
  site: () => ipcRenderer.invoke('upd:site'),
  onPart: f => { ipcRenderer.on('upd:part', (e, n) => f(Number(n))); }
});
