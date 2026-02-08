const { app, BrowserWindow } = require('electron');
const path = require('path');
const { spawn } = require('child_process');

let mainWindow;
let flaskProcess;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1024,
    height: 768,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // Wait for Flask to start
  setTimeout(() => {
    mainWindow.loadURL('http://localhost:5000');
  }, 3000); 

  mainWindow.on('closed', function () {
    mainWindow = null;
  });
}

function startFlask() {
  console.log("Starting Flask server...");
  // Try to use the system python or one from venv if available
  // Assuming 'python3' is in path and has necessary dependencies
  flaskProcess = spawn('python3', ['server/app.py'], {
    cwd: __dirname,
    stdio: 'inherit'
  });
  
  flaskProcess.on('error', (err) => {
    console.error('Failed to start flask process:', err);
  });
  
  flaskProcess.on('exit', (code) => {
      console.log(`Flask process exited with code ${code}`);
  });
}

app.on('ready', () => {
  startFlask();
  createWindow();
});

app.on('window-all-closed', function () {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('quit', () => {
    if (flaskProcess) {
        flaskProcess.kill();
    }
});

app.on('activate', function () {
  if (mainWindow === null) {
    createWindow();
  }
});
