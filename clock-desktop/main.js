'use strict';
/* =========================================================================
   시계(Sync Clock) — Windows 데스크톱 셸
   · 저장소 루트의 clock/ (HTML·CSS·JS·sounds 86곡) 를 로컬 정적 서버(server.js)로 띄워
     http://127.0.0.1:<고정 포트>/ 에서 로드한다.
       → 서비스워커·localStorage·Web Audio·<audio> 범위 요청이 모두 정상 동작하고,
         인터넷 없이도 그대로 돌아간다.
   · 창 X 를 눌러도 종료하지 않고 트레이로 숨긴다(알람·타이머·스톱워치 계속 동작).
     진짜 종료는 트레이 아이콘 우클릭 → 종료.
   ========================================================================= */

const { app, BrowserWindow, Tray, Menu, nativeImage, shell, powerSaveBlocker, dialog } = require('electron');
const path = require('path');
const fs = require('fs');
const { startServer } = require('./server');

const APP_TITLE = '시계';

let win = null;
let tray = null;
let server = null;
let port = 0;
let isQuitting = false;
let toldAboutTray = false;
let psbId = 0;

/* ---------------------------------------------------------------- 파일 경로 */
function clockDir() {
  // 패키징된 앱: <설치 폴더>/resources/clock  ·  개발 실행: <저장소>/clock
  const packaged = path.join(process.resourcesPath || '', 'clock');
  if (app.isPackaged && fs.existsSync(path.join(packaged, 'index.html'))) return packaged;
  return path.join(__dirname, '..', 'clock');
}

/* -------------------------------------------------------------- 창 / 트레이 */
function showWindow() {
  if (!win || win.isDestroyed()) {
    createWindow();
    return;
  }
  if (win.isMinimized()) win.restore();
  win.show();
  win.focus();
}

function hideToTray() {
  if (!win || win.isDestroyed()) return;
  win.hide();
  if (process.platform === 'win32' && tray && !toldAboutTray) {
    toldAboutTray = true;
    try {
      tray.displayBalloon({
        title: '시계는 트레이에서 계속 돌아가요',
        content: '창을 닫아도 알람·타이머·스톱워치는 그대로 울립니다. 완전히 끄려면 트레이의 시계 아이콘을 우클릭 → 종료.',
        iconType: 'info'
      });
    } catch (e) {}
  }
}

function quitApp() {
  isQuitting = true;
  app.quit();
}

function createWindow() {
  win = new BrowserWindow({
    width: 420,
    height: 820,
    minWidth: 360,
    minHeight: 560,
    backgroundColor: '#000000',
    autoHideMenuBar: true,
    title: APP_TITLE,
    icon: path.join(__dirname, 'assets', 'icon.png'),
    show: false,
    webPreferences: {
      // 창을 숨기거나 최소화해도 setInterval·타이머·오디오가 느려지지 않게
      backgroundThrottling: false,
      contextIsolation: true,
      nodeIntegration: false,
      spellcheck: false,
      autoplayPolicy: 'no-user-gesture-required'
    }
  });

  win.once('ready-to-show', () => {
    win.show();
    win.focus();
  });

  win.on('close', (e) => {
    if (!isQuitting) {
      e.preventDefault();
      hideToTray();
    }
  });

  win.on('closed', () => { win = null; });

  // 바깥 링크는 기본 브라우저로
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });

  // 렌더러가 죽어도 알람이 멈추지 않도록 자동 복구
  win.webContents.on('render-process-gone', () => {
    if (!win || win.isDestroyed()) return;
    setTimeout(() => {
      if (win && !win.isDestroyed()) win.loadURL('http://127.0.0.1:' + port + '/');
    }, 800);
  });

  win.loadURL('http://127.0.0.1:' + port + '/');
}

function applyMenu() {
  // 평소엔 숨김(autoHideMenuBar) — Alt 를 누르면 '보기' 메뉴가 나온다
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    {
      label: '보기',
      submenu: [
        { role: 'reload', label: '새로고침' },
        { role: 'toggleDevTools', label: '개발자 도구' },
        { type: 'separator' },
        {
          label: '항상 위에 두기',
          type: 'checkbox',
          checked: false,
          click: (item) => { if (win && !win.isDestroyed()) win.setAlwaysOnTop(!!item.checked); }
        },
        { type: 'separator' },
        { label: '시계 열기', click: () => showWindow() },
        { label: '종료', click: () => quitApp() }
      ]
    }
  ]));
}

function createTray() {
  let image = nativeImage.createFromPath(path.join(__dirname, 'assets', 'tray-32.png'));
  if (image.isEmpty()) image = nativeImage.createFromPath(path.join(__dirname, 'assets', 'icon.png'));
  tray = new Tray(image);
  tray.setToolTip('시계 — 백그라운드로 계속 동작 중');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: '시계 열기', click: () => showWindow() },
    { type: 'separator' },
    { label: '종료', click: () => quitApp() }
  ]));
  tray.on('click', () => showWindow());
  tray.on('double-click', () => showWindow());
  tray.on('balloon-click', () => showWindow());
}

/* --------------------------------------------------------------- 앱 생명주기 */
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  // 알람 소리는 사용자 제스처 없이도 나야 한다
  app.commandLine.appendSwitch('autoplay-policy', 'no-user-gesture-required');
  app.setAppUserModelId('com.chojab0.sync.clock');

  app.on('second-instance', () => showWindow());

  app.on('before-quit', () => { isQuitting = true; });

  // 창을 숨겨도 앱은 살아 있어야 한다
  app.on('window-all-closed', () => {
    if (isQuitting) app.quit();
  });

  app.whenReady().then(async () => {
    try {
      const started = await startServer(clockDir());
      server = started.server;
      port = started.port;
    } catch (err) {
      dialog.showErrorBox(
        '시계를 열 수 없어요',
        '내부 서버를 띄우지 못했습니다.\n' + (err && err.message ? err.message : String(err))
      );
      app.exit(1);
      return;
    }

    // 창이 숨겨져 있어도 타이머가 제때 돌도록 앱 중단(절전)을 막는다 — 화면 끄기는 그대로 허용
    try { psbId = powerSaveBlocker.start('prevent-app-suspension'); } catch (e) {}

    createWindow();
    createTray();
    applyMenu();
  });

  app.on('will-quit', () => {
    try { if (psbId && powerSaveBlocker.isStarted(psbId)) powerSaveBlocker.stop(psbId); } catch (e) {}
    try { if (server) server.close(); } catch (e) {}
    try { if (tray) { tray.destroy(); tray = null; } } catch (e) {}
  });
}
