
const { app, BrowserWindow, session } = require('electron')
const path = require('path')

function createWindow() {
    const win = new BrowserWindow({
        width: 1280,
        height: 800,
        minWidth: 800,
        minHeight: 600,
        title: 'WebRTC Interview',
        autoHideMenuBar: true,

        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            sandbox: true
        }
    })

    session.defaultSession.setPermissionRequestHandler(
        (webContents, permission, callback) => {
            callback(
                webContents === win.webContents &&
                permission === 'media' &&
                webContents.getURL().startsWith('file://')
            )
        }
    )

    win.webContents.setWindowOpenHandler(() => ({
        action: 'deny'
    }))

    win.webContents.on('will-navigate', (event) => {
        event.preventDefault()
    })

    win.loadFile(
        path.join(__dirname, '../dist/index.html')
    )
}

app.whenReady().then(() => {
    createWindow()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow()
        }
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit()
    }
})
