import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';
import type { ProcessOptions, ProcessProgress } from '../shared/types';

function subscribe<T>(channel: string, listener: (value: T) => void) {
  const handler = (_event: IpcRendererEvent, value: T) => listener(value);
  ipcRenderer.on(channel, handler);
  return () => ipcRenderer.removeListener(channel, handler);
}

const api: Window['electronAPI'] = {
  minimizeWindow: () => ipcRenderer.invoke('window:minimize'),
  maximizeWindow: () => ipcRenderer.invoke('window:maximize'),
  closeWindow: () => ipcRenderer.invoke('window:close'),
  isWindowMaximized: () => ipcRenderer.invoke('window:isMaximized'),
  onWindowMaximized: (listener) => subscribe<boolean>('window:maximized', listener),
  selectFolder: () => ipcRenderer.invoke('dialog:selectFolder'),
  selectOutputFolder: () => ipcRenderer.invoke('dialog:selectOutputFolder'),
  scanFolder: (folder: string) => ipcRenderer.invoke('files:scan', folder),
  readThumbnail: (file: string) => ipcRenderer.invoke('images:thumbnail', file),
  processImages: (options: ProcessOptions) => ipcRenderer.invoke('images:process', options),
  onProcessProgress: (listener) => subscribe<ProcessProgress>('images:progress', listener),
  cancelProcessing: () => ipcRenderer.invoke('images:cancel'),
  openOutputFolder: () => ipcRenderer.invoke('files:openOutput'),
  saveReport: () => ipcRenderer.invoke('files:saveReport'),
  openContact: (contact) => ipcRenderer.invoke('app:openContact', contact),
  getVersion: () => ipcRenderer.invoke('app:getVersion'),
  getCompanyInfo: () => ipcRenderer.invoke('app:getCompanyInfo'),
};

contextBridge.exposeInMainWorld('electronAPI', api);
