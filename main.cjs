const { app, BrowserWindow, dialog, shell } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');
let win;
function createWindow() {
  win = new BrowserWindow({
    width: 1360, height: 900, minWidth: 900, minHeight: 650,
    title: '佳多宝排版',
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
}
app.whenReady().then(() => {
  createWindow();
  autoUpdater.autoDownload = false;
  autoUpdater.autoInstallOnAppQuit = true;
  autoUpdater.on('update-available', async info => {
    const answer = await dialog.showMessageBox(win, {
      type: 'info', buttons: ['下载更新', '暂不更新'], defaultId: 0, cancelId: 1,
      title: '发现新版本', message: `佳多宝排版发现新版本 ${info.version}，是否现在下载？`
    });
    if (answer.response === 0) autoUpdater.downloadUpdate().catch(err => dialog.showErrorBox('更新下载失败', err.message));
  });
  autoUpdater.on('update-not-available', () => {});
  autoUpdater.on('download-progress', p => { if (win) win.setProgressBar(p.percent / 100); });
  autoUpdater.on('update-downloaded', async () => {
    if (win) win.setProgressBar(-1);
    const answer = await dialog.showMessageBox(win, { type: 'info', buttons: ['立即重启安装', '稍后'], defaultId: 0, cancelId: 1, message: '更新已下载，重启后完成安装。' });
    if (answer.response === 0) autoUpdater.quitAndInstall();
  });
  autoUpdater.on('error', err => { console.error('自动更新检查失败：', err); });
  // 首次启动延迟检查，避免影响窗口显示；正式更新依赖 GitHub Release 和 latest.yml。
  setTimeout(() => autoUpdater.checkForUpdates().catch(() => {}), 5000);
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
