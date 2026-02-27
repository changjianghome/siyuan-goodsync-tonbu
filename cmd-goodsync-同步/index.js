module.exports = class CmdGoodSyncButton extends require('siyuan').Plugin {
  pluginName = 'cmd-goodsync-同步';

  async onLayoutReady() {
    this.addIcons(`
      <symbol id="iconCmd" viewBox="0 0 32 32">
        <rect x="3" y="6" width="26" height="20" rx="2" fill="#1f1f1f"></rect>
        <path d="M8 16l4-4-1.4-1.4L4.2 16l6.4 5.4L12 20z" fill="#fff"></path>
        <rect x="16" y="19" width="8" height="2" fill="#fff"></rect>
      </symbol>
    `);
    this.addTopBar({
      icon: 'iconCmd',
      title: 'cmd-goodsync-同步',
      position: 'right',
      callback: () => this.openCmd(),
    });
  }

  openCmd() {
    try {
      let cp = null;
      try {
        cp = require('child_process');
      } catch (e) {
        console.log('无法获取子进程模块');
        return;
      }
      const platform = process.platform;
      if (platform === 'win32') {
        const normalCmd = 'start "" /wait "C:\\Program Files\\Siber Systems\\GoodSync\\gsync.exe" sync siyuan_data';
        cp.exec(normalCmd, { windowsHide: false }, (err) => {
          if (err) {
            const shortCmd = 'start "" /wait C:\\Progra~1\\SiberS~1\\GoodSync\\gsync.exe sync siyuan_data';
            cp.exec(shortCmd, { windowsHide: false }, () => {
              this._confirmRestart();
            });
          } else {
            this._confirmRestart();
          }
        });
      } else if (platform === 'darwin') {
        const script1 = 'osascript -e \'tell application "Terminal"\' -e \'do script "gsync sync siyuan_data; exit"\' -e \'activate\' -e \'end tell\'';
        cp.exec(script1, (err) => {
          if (err) {
            const script2 = 'osascript -e \'tell application "Terminal"\' -e \'do script "/Applications/GoodSync.app/Contents/MacOS/gsync sync siyuan_data; exit"\' -e \'activate\' -e \'end tell\'';
            cp.exec(script2, () => {
              this._waitMacTerminalIdleThenConfirm(cp);
            });
          } else {
            this._waitMacTerminalIdleThenConfirm(cp);
          }
        });
      } else {
        console.log('当前系统未实现该操作');
      }
    } catch (e) {
      console.log('打开命令行异常：', e?.message || e);
    }
  }

  _confirmRestart() {
    const overlay = document.createElement('div');
    overlay.style.position = 'fixed';
    overlay.style.inset = '0';
    overlay.style.background = 'rgba(0,0,0,0.35)';
    overlay.style.zIndex = '9999';

    const box = document.createElement('div');
    box.style.position = 'absolute';
    box.style.left = '50%';
    box.style.top = '50%';
    box.style.transform = 'translate(-50%, -50%)';
    box.style.background = '#fff';
    box.style.borderRadius = '8px';
    box.style.boxShadow = '0 8px 24px rgba(0,0,0,0.2)';
    box.style.padding = '20px';
    box.style.minWidth = '280px';

    const title = document.createElement('div');
    title.textContent = '是否重启思源笔记？';
    title.style.fontSize = '16px';
    title.style.fontWeight = '600';
    title.style.marginBottom = '12px';

    const btns = document.createElement('div');
    btns.style.display = 'flex';
    btns.style.justifyContent = 'flex-end';
    btns.style.gap = '12px';
    btns.style.marginTop = '8px';

    const noBtn = document.createElement('button');
    noBtn.textContent = '否';
    noBtn.style.padding = '6px 12px';
    noBtn.onclick = () => document.body.removeChild(overlay);

    const yesBtn = document.createElement('button');
    yesBtn.textContent = '是';
    yesBtn.style.padding = '6px 12px';
    yesBtn.style.background = '#3b82f6';
    yesBtn.style.color = '#fff';
    yesBtn.style.border = 'none';
    yesBtn.style.borderRadius = '4px';
    yesBtn.onclick = () => {
      document.body.removeChild(overlay);
      this._restartApp();
    };

    btns.appendChild(noBtn);
    btns.appendChild(yesBtn);
    box.appendChild(title);
    box.appendChild(btns);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
  }

  _restartApp() {
    try {
      let cp = null;
      try {
        cp = require('child_process');
      } catch (_) {}

      const platform = typeof process !== 'undefined' ? process.platform : 'unknown';

      if (platform === 'win32' && cp) {
        const exe = (typeof process !== 'undefined' && process.execPath) ? process.execPath : '';
        if (exe) {
          const ps = `powershell -NoProfile -Command "Start-Sleep -Seconds 2; Start-Process -FilePath '${exe.replace(/'/g, "''")}'"`;
          cp.exec(ps, { windowsHide: true }, () => {});
        }
        try { window.close(); } catch (_) {}
        return;
      }

      if (platform === 'darwin' && cp) {
        cp.exec(`sh -c 'sleep 2; open -na "SiYuan"'`, () => {});
        cp.exec(`osascript -e 'tell application "SiYuan" to quit'`, () => {});
        return;
      }

      try { location.reload(); } catch (_) {}
    } catch (_) {
      try { location.reload(); } catch (_) {}
    }
  }

  _waitMacTerminalIdleThenConfirm(cp) {
    const check = () => {
      try {
        cp.exec(
          `osascript -e 'tell application "Terminal" to count (tabs of windows whose busy is true)'`,
          (err, stdout) => {
            if (err) {
              setTimeout(check, 1500);
              return;
            }
            const n = parseInt(String(stdout || '0').trim(), 10);
            if (!isNaN(n) && n === 0) {
              this._confirmRestart();
            } else {
              setTimeout(check, 1500);
            }
          }
        );
      } catch (_) {
        setTimeout(check, 2000);
      }
    };
    setTimeout(check, 1500);
  }
};
