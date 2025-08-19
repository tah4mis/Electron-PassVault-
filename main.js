const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

const DATA_FILE = path.join(app.getPath('userData'), 'data.enc');
const ALGO = 'aes-256-cbc';

let mainWindow;
let masterKey = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  mainWindow.loadURL('http://localhost:3000');
}

app.whenReady().then(() => {
  createWindow();
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') app.quit();
});

function encrypt(text, key) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGO, key, iv);
  let encrypted = cipher.update(text, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return iv.toString('hex') + ':' + encrypted;
}

function decrypt(data, key) {
  const parts = data.split(':');
  const iv = Buffer.from(parts.shift(), 'hex');
  const encryptedText = parts.join(':');
  const decipher = crypto.createDecipheriv(ALGO, key, iv);
  let decrypted = decipher.update(encryptedText, 'hex', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

ipcMain.handle('set-master-password', async (event, password) => {
  masterKey = crypto.createHash('sha256').update(password).digest();
  // If no data file, create empty encrypted data
  if (!fs.existsSync(DATA_FILE)) {
    const encrypted = encrypt(JSON.stringify([]), masterKey);
    fs.writeFileSync(DATA_FILE, encrypted, 'utf8');
  }
  return true;
});

ipcMain.handle('check-master-password', async (event, password) => {
  const key = crypto.createHash('sha256').update(password).digest();
  if (!fs.existsSync(DATA_FILE)) return false;
  try {
    const encrypted = fs.readFileSync(DATA_FILE, 'utf8');
    decrypt(encrypted, key);
    masterKey = key;
    return true;
  } catch {
    return false;
  }
});

ipcMain.handle('load-entries', async () => {
  if (!masterKey) throw new Error('Not authenticated');
  const encrypted = fs.readFileSync(DATA_FILE, 'utf8');
  const decrypted = decrypt(encrypted, masterKey);
  return JSON.parse(decrypted);
});

ipcMain.handle('save-entries', async (event, entries) => {
  if (!masterKey) throw new Error('Not authenticated');
  const encrypted = encrypt(JSON.stringify(entries), masterKey);
  fs.writeFileSync(DATA_FILE, encrypted, 'utf8');
  return true;
});
