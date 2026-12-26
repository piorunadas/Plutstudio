const { app, BrowserWindow } = require('electron');
app.whenReady().then(() => {
  const win = new BrowserWindow({ width: 1400, height: 900, backgroundColor: '#111111',
    title: 'Studio montażu', autoHideMenuBar: true,
    webPreferences: { backgroundThrottling: false } });
  win.loadFile('index.html');
});
app.on('window-all-closed', () => app.quit());
