// Caisse Boutique - application de bureau (Windows / Mac)
// Embarque la caisse (app/index.html) dans une fenêtre dédiée.
// Les données restent sur l'ordinateur (IndexedDB dans le dossier de l'application) :
//   Windows : %APPDATA%\Caisse Boutique
//   Mac     : ~/Library/Application Support/Caisse Boutique
const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');

app.setName('Caisse Boutique');
let fenetre = null;

if(!app.requestSingleInstanceLock()){
  // Une seule caisse ouverte à la fois : évite deux fenêtres qui écrivent les mêmes données.
  app.quit();
} else {
  app.on('second-instance', () => {
    if(fenetre){ if(fenetre.isMinimized()) fenetre.restore(); fenetre.focus(); }
  });
  app.whenReady().then(() => { Menu.setApplicationMenu(creerMenu()); ouvrir(); });
  app.on('window-all-closed', () => app.quit());
  app.on('activate', () => { if(!fenetre) ouvrir(); });
}

function ouvrir(){
  fenetre = new BrowserWindow({
    width: 1280, height: 820, minWidth: 900, minHeight: 600, show: false,
    title: 'Caisse Boutique', backgroundColor: '#ffffff',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true, spellcheck: false }
  });
  fenetre.once('ready-to-show', () => { fenetre.maximize(); fenetre.show(); });
  fenetre.on('closed', () => { fenetre = null; });
  fenetre.on('page-title-updated', e => e.preventDefault());

  // Les liens externes (http/https/mailto/tel) s'ouvrent dans le navigateur, pas dans la caisse.
  const externe = url => /^(https?|mailto|tel):/i.test(url);
  fenetre.webContents.setWindowOpenHandler(({ url }) => { if(externe(url)) shell.openExternal(url); return { action: 'deny' }; });
  fenetre.webContents.on('will-navigate', (e, url) => { if(externe(url)){ e.preventDefault(); shell.openExternal(url); } });

  fenetre.loadFile(path.join(__dirname, 'app', 'index.html'));
}

function creerMenu(){
  const mac = process.platform === 'darwin';
  const modele = [
    ...(mac ? [{ label: 'Caisse Boutique', submenu: [
      { label: 'À propos de Caisse Boutique', click: aPropos },
      { type: 'separator' },
      { role: 'hide', label: 'Masquer Caisse Boutique' }, { role: 'hideOthers', label: 'Masquer les autres' }, { role: 'unhide', label: 'Tout afficher' },
      { type: 'separator' },
      { role: 'quit', label: 'Quitter Caisse Boutique' }
    ]}] : []),
    { label: 'Fichier', submenu: [
      { label: 'Ouvrir le dossier des données', click: () => shell.openPath(app.getPath('userData')) },
      { type: 'separator' },
      mac ? { role: 'close', label: 'Fermer la fenêtre' } : { role: 'quit', label: 'Quitter' }
    ]},
    { label: 'Édition', submenu: [
      { role: 'undo', label: 'Annuler' }, { role: 'redo', label: 'Rétablir' }, { type: 'separator' },
      { role: 'cut', label: 'Couper' }, { role: 'copy', label: 'Copier' }, { role: 'paste', label: 'Coller' },
      { role: 'selectAll', label: 'Tout sélectionner' }
    ]},
    { label: 'Affichage', submenu: [
      { role: 'reload', label: 'Actualiser' },
      { type: 'separator' },
      { role: 'zoomIn', label: 'Agrandir' }, { role: 'zoomOut', label: 'Réduire' }, { role: 'resetZoom', label: 'Taille normale' },
      { type: 'separator' },
      { role: 'togglefullscreen', label: 'Plein écran' },
      { role: 'toggleDevTools', label: 'Outils de développement', visible: false }
    ]},
    { label: 'Aide', submenu: [ { label: 'À propos', click: aPropos } ] }
  ];
  return Menu.buildFromTemplate(modele);
}

function aPropos(){
  dialog.showMessageBox(fenetre, {
    type: 'info', title: 'Caisse Boutique', message: `Caisse Boutique ${app.getVersion()}`,
    detail: `Caisse enregistreuse hors ligne.\nDonnées enregistrées sur cet ordinateur :\n${app.getPath('userData')}\n\nPensez à exporter régulièrement articles et ventes en Excel.`
  });
}
