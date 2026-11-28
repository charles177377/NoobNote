
const { app, BrowserWindow, dialog } = require('electron');
const path = require('path');

const APP_TITLE = 'Administration serveur NoobNote 2027';

function createWindow() {
  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 650,
    title: APP_TITLE,
    autoHideMenuBar: true,
    show: false,
    backgroundColor: '#ffffff'
  });

  // Conserver le nom complet dans la barre de titre
  win.webContents.on('page-title-updated', (event) => {
    event.preventDefault();
    win.setTitle(APP_TITLE);
  });

  // Charger la véritable page HTML
  const htmlPath = path.join(__dirname, 'index.html');

  win.loadFile(htmlPath);

  win.once('ready-to-show', () => {
    win.show();
    win.setTitle(APP_TITLE);
  });

  // Signaler les erreurs de chargement
  win.webContents.on('did-fail-load', (event, code, description) => {
    console.error('Erreur de chargement :', code, description);

    dialog.showErrorBox(
      APP_TITLE,
      'La page NoobNote n’a pas pu être chargée.\n' +
      description
    );
  });

  // Afficher les erreurs JavaScript dans les journaux
  win.webContents.on('console-message', (event, details) => {
    if (details.level >= 2) {
      console.error('Erreur JavaScript :', details.message);
    }
  });
}

app.whenReady().then(() => {
  app.setName(APP_TITLE);
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
