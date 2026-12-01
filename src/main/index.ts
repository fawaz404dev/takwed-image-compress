import { app, BrowserWindow, dialog, ipcMain, IpcMainInvokeEvent, nativeImage, shell } from 'electron';
import { promises as fs } from 'fs';
import path from 'path';
import { pathToFileURL } from 'url';
import { ImageProcessor } from './imageProcessor';
import { FileManager } from './fileManager';
import { CompanyInfo, ProcessOptions, ProcessResult, validRenamePrefix } from '../shared/types';

const appId = 'net.takwed.imagecompress';
const company: CompanyInfo = {
  name: 'Takwed Technology Solutions', nameAr: 'شركة تكويد للحلول التقنية',
  website: 'www.takwed.net', email: 'info@takwed.net', phone: '+201111933193',
  address: 'شارع قناة السويس، قسم ثان المنصورة، الدقهلية، مصر',
};
const contactUrls = { website: `https://${company.website}`, email: `mailto:${company.email}`, phone: `tel:${company.phone}` };
const isDev = process.env.NODE_ENV === 'development' && !app.isPackaged;
const rendererFile = path.join(__dirname, '../renderer/index.html');
const rendererUrl = isDev ? 'http://localhost:5173/' : pathToFileURL(rendererFile).href;
const imageProcessor = new ImageProcessor();
const fileManager = new FileManager();

let mainWindow: BrowserWindow | null = null;
let inputFolder: string | undefined;
let outputFolder: string | undefined;
let lastResult: ProcessResult | undefined;
let scans = new Map<string, string>();
let scanVersion = 0;
let batch: { controller: AbortController; promise: Promise<ProcessResult> } | undefined;
let confirmingClose = false;

if (process.platform === 'win32') app.setAppUserModelId(appId);

function createWindow() {
  const iconPath = app.isPackaged
    ? path.join(process.resourcesPath, 'assets', 'window-icon.png')
    : path.join(app.getAppPath(), 'assets', 'icon-256.png');
  const icon = nativeImage.createFromPath(iconPath);
  const window = new BrowserWindow({
    width: 1360, height: 860, minWidth: 780, minHeight: 560, frame: false,
    show: false, backgroundColor: '#f9fafb', icon: icon.isEmpty() ? undefined : icon,
    webPreferences: {
      nodeIntegration: false, contextIsolation: true, sandbox: true, webSecurity: true,
      preload: path.join(__dirname, 'preload.js'),
    },
  });
  mainWindow = window;
  if (!icon.isEmpty()) window.setIcon(icon);
  window.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  window.webContents.on('will-navigate', (event, url) => {
    if (url !== rendererUrl) event.preventDefault();
  });
  window.webContents.session.setPermissionRequestHandler((_contents, _permission, callback) => callback(false));
  window.webContents.session.setPermissionCheckHandler(() => false);
  window.once('ready-to-show', () => window.show());
  window.on('maximize', () => window.webContents.send('window:maximized', true));
  window.on('unmaximize', () => window.webContents.send('window:maximized', false));
  window.on('close', (event) => {
    if (!batch) return;
    event.preventDefault();
    if (confirmingClose) return;
    confirmingClose = true;
    const running = batch;
    const arabic = app.getLocale().startsWith('ar');
    void dialog.showMessageBox(window, {
      type: 'question', cancelId: 0, defaultId: 0,
      message: arabic ? 'توجد دفعة قيد المعالجة.' : 'An image batch is in progress.',
      buttons: arabic ? ['متابعة المعالجة', 'إلغاء الدفعة والخروج'] : ['Keep processing', 'Cancel batch and quit'],
    }).then(async ({ response }) => {
      if (response !== 1) return;
      running.controller.abort();
      await running.promise.catch(() => undefined);
      if (!window.isDestroyed()) window.close();
    }).catch(console.error).finally(() => { confirmingClose = false; });
  });
  window.on('closed', () => { mainWindow = null; });
  const load = isDev ? window.loadURL(rendererUrl) : window.loadFile(rendererFile);
  void load.catch((error: Error) => {
    console.error(error);
    dialog.showErrorBox(app.getName(), error.message);
    app.quit();
  });
}

if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow?.isMinimized()) mainWindow.restore();
    mainWindow?.focus();
  });
  void app.whenReady().then(createWindow);
  app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
  app.on('activate', () => { if (!mainWindow) createWindow(); });
}

function trustedWindow(event: IpcMainInvokeEvent) {
  const frame = event.senderFrame;
  if (!mainWindow || event.sender !== mainWindow.webContents || !frame || frame !== frame.top || frame.url !== rendererUrl) {
    throw new Error('Unauthorized application request');
  }
  return mainWindow;
}

async function selectedDirectory(window: BrowserWindow, destination: boolean) {
  const result = await dialog.showOpenDialog(window, {
    defaultPath: destination ? outputFolder ?? inputFolder : inputFolder,
    properties: destination ? ['openDirectory', 'createDirectory'] : ['openDirectory'],
  });
  if (!result.canceled && result.filePaths[0]) return fs.realpath(result.filePaths[0]);
}

function validateOptions(value: unknown): asserts value is ProcessOptions {
  if (!value || typeof value !== 'object') throw new Error('Invalid processing options');
  const options = value as ProcessOptions;
  const validDimension = (size?: number) => size === undefined || (Number.isInteger(size) && size > 0 && size <= 32000);
  if (!inputFolder || options.inputFolder !== inputFolder ||
      (options.outputFolder !== inputFolder && options.outputFolder !== outputFolder) ||
      !Array.isArray(options.files) || options.files.length === 0 ||
      options.files.some((file) => typeof file !== 'string' || !scans.has(file)) ||
      new Set(options.files).size !== options.files.length ||
      !['compress', 'convert', 'both'].includes(options.operation) ||
      (options.operation !== 'compress' && (!options.outputFormat || !['jpg', 'png', 'webp', 'avif'].includes(options.outputFormat))) ||
      (options.quality !== undefined && (!Number.isInteger(options.quality) || options.quality < 10 || options.quality > 100)) ||
      (options.renamePattern !== undefined && !['keep', 'uuid', 'prefix', 'date'].includes(options.renamePattern)) ||
      (options.renamePrefix !== undefined && (typeof options.renamePrefix !== 'string' || !validRenamePrefix(options.renamePrefix))) ||
      (options.removeExif !== undefined && typeof options.removeExif !== 'boolean') ||
      (options.createSubfolders !== undefined && typeof options.createSubfolders !== 'boolean') ||
      (options.resize !== undefined && (!options.resize || typeof options.resize !== 'object' ||
        !validDimension(options.resize.width) || !validDimension(options.resize.height) ||
        (options.resize.fit !== undefined && !['cover', 'contain', 'fill'].includes(options.resize.fit))))) {
    throw new Error('Invalid processing options');
  }
}

ipcMain.handle('window:minimize', (event) => trustedWindow(event).minimize());
ipcMain.handle('window:maximize', (event) => {
  const window = trustedWindow(event);
  if (window.isMaximized()) window.unmaximize();
  else window.maximize();
});
ipcMain.handle('window:isMaximized', (event) => trustedWindow(event).isMaximized());
ipcMain.handle('window:close', (event) => trustedWindow(event).close());

ipcMain.handle('dialog:selectFolder', async (event) => {
  const folder = await selectedDirectory(trustedWindow(event), false);
  if (folder && folder !== inputFolder) {
    scanVersion++;
    inputFolder = folder;
    outputFolder = undefined;
    scans = new Map();
  }
  return folder;
});
ipcMain.handle('dialog:selectOutputFolder', async (event) => {
  const folder = await selectedDirectory(trustedWindow(event), true);
  if (folder) outputFolder = folder;
  return folder;
});

ipcMain.handle('files:scan', async (event, folder: unknown) => {
  trustedWindow(event);
  const selected = inputFolder;
  if (!selected || folder !== selected) throw new Error('Select the input folder again');
  const currentScan = ++scanVersion;
  scans = new Map();
  if (await fs.realpath(selected) !== selected) throw new Error('Select the input folder again');
  const files = await fileManager.scanFolder(selected);
  if (currentScan === scanVersion) scans = new Map(files.map((file) => [file.name, file.path]));
  return files;
});

ipcMain.handle('images:thumbnail', async (event, filePath: unknown) => {
  trustedWindow(event);
  if (typeof filePath !== 'string' || scans.get(path.basename(filePath)) !== filePath ||
      !inputFolder || await fs.realpath(inputFolder).catch(() => undefined) !== inputFolder) return null;
  return fileManager.readThumbnail(filePath);
});

ipcMain.handle('images:process', async (event, options: unknown) => {
  const window = trustedWindow(event);
  if (batch) throw new Error('A batch is already running');
  validateOptions(options);
  const controller = new AbortController();
  const promise = (async () => {
    if (await fs.realpath(options.inputFolder) !== options.inputFolder ||
        await fs.realpath(options.outputFolder) !== options.outputFolder) throw new Error('Select the folders again');
    return imageProcessor.processImages(options, (progress) => {
      if (!window.isDestroyed()) window.webContents.send('images:progress', progress);
    }, controller.signal);
  })();
  batch = { controller, promise };
  try {
    const result = await promise;
    lastResult = result;
    return result;
  } finally {
    batch = undefined;
  }
});

ipcMain.handle('images:cancel', (event) => { trustedWindow(event); batch?.controller.abort(); });
ipcMain.handle('files:openOutput', async (event) => {
  trustedWindow(event);
  if (!lastResult) return;
  const error = await shell.openPath(lastResult.outputFolder);
  if (error) throw new Error(error);
});

ipcMain.handle('files:saveReport', async (event) => {
  const window = trustedWindow(event);
  const result = lastResult;
  if (!result) return false;
  const target = await dialog.showSaveDialog(window, {
    defaultPath: path.join(result.outputFolder, `takwed-report-${new Date().toISOString().replace(/[:.]/g, '-')}.json`),
    filters: [{ name: 'JSON', extensions: ['json'] }],
  });
  if (target.canceled || !target.filePath) return false;
  const reportPath = path.extname(target.filePath).toLowerCase() === '.json' ? target.filePath : `${target.filePath}.json`;
  await fs.writeFile(reportPath, `${JSON.stringify(result, null, 2)}\n`, { flag: 'wx' });
  return true;
});

ipcMain.handle('app:getVersion', (event) => { trustedWindow(event); return app.getVersion(); });
ipcMain.handle('app:getCompanyInfo', (event) => { trustedWindow(event); return company; });
ipcMain.handle('app:openContact', async (event, contact: unknown) => {
  trustedWindow(event);
  if (contact === 'website' || contact === 'email' || contact === 'phone') await shell.openExternal(contactUrls[contact]);
});
