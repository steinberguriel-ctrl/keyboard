const { app, BrowserWindow } = require('electron');
const https = require("https");
const { execFile } = require("child_process");
const fs = require("fs");
const path = require("path");

// גרסה נוכחית (מ-package.json דרך Electron)
const CURRENT_VERSION = app.getVersion();

let updateWindow = null;

function renderUpdateHtml(message) {
    return `<!doctype html>
<html lang="he" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <title>עדכון</title>
</head>
<body style="font-family:Arial,sans-serif;text-align:center;padding-top:30px;">
    <h3 id="msg"></h3>
    <script>
        document.getElementById("msg").innerText = ${JSON.stringify(message)};
    </script>
</body>
</html>`;
}

// חלון התראות לעדכון
function showUpdateWindow(message) {
    if (!updateWindow) {
        updateWindow = new BrowserWindow({
            width: 350,
            height: 180,
            resizable: false,
            frame: true,
            alwaysOnTop: true,
            webPreferences: {
                nodeIntegration: false,
                contextIsolation: true
            }
        });

        updateWindow.on('closed', () => { updateWindow = null; });

        const html = renderUpdateHtml(message);
        updateWindow.loadURL(`data:text/html;charset=UTF-8,${encodeURIComponent(html)}`);
    } else if (!updateWindow.isDestroyed()) {
        updateWindow.webContents.executeJavaScript(
            `document.getElementById("msg").innerText = ${JSON.stringify(message)};`
        );
    }
}

// בדיקת עדכון
function checkForUpdates() {
    https.get("https://raw.githubusercontent.com/steinberguriel-ctrl/keyboard/main/version.json", res => {
        let data = "";
        res.on("data", chunk => data += chunk);
        res.on("end", () => {
            try {
                if (res.statusCode !== 200) throw new Error(`HTTP ${res.statusCode}`);
                const remote = JSON.parse(data);

                if (remote.version !== CURRENT_VERSION) {
                    showUpdateWindow("נמצא עדכון חדש!");
                    downloadUpdate(remote.version);
                }
            } catch (err) {
                console.error("שגיאה בבדיקת עדכונים:", err.message);
            }
        });
    }).on("error", err => {
        console.error("שגיאת רשת בבדיקת עדכונים:", err.message);
    });
}

// הורדת העדכון
function downloadUpdate(version) {
    if (!/^\d+\.\d+\.\d+$/.test(version)) {
        console.error("גרסת עדכון לא תקינה:", version);
        return;
    }
    showUpdateWindow("מוריד עדכון…");

    const file = fs.createWriteStream("update.exe");
    const url = `https://github.com/steinberguriel-ctrl/keyboard/releases/download/v${version}/AGAME-Setup-win-x64.exe`;

    const request = (target, redirectsLeft) => https.get(target, res => {
        // GitHub release downloads redirect to a signed URL
        if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location && redirectsLeft > 0) {
            res.resume();
            request(res.headers.location, redirectsLeft - 1);
            return;
        }
        if (res.statusCode !== 200) {
            console.error("הורדת העדכון נכשלה:", res.statusCode);
            file.close();
            return;
        }
        res.pipe(file);

        file.on("finish", () => {
            file.close(() => {
                showUpdateWindow("מתקין עדכון…");
                installUpdate();
            });
        });
    }).on("error", err => {
        console.error("שגיאת רשת בהורדת עדכון:", err.message);
        file.close();
    });
    request(url, 5);
}

// התקנת העדכון
function installUpdate() {
    const installerPath = path.join(process.cwd(), "update.exe");

    // מפעיל את ההתקנה
    execFile(installerPath, () => {

        // אחרי שההתקנה מסתיימת — מפעילים מחדש את המשחק
        const appPath = process.execPath; // הנתיב של המשחק עצמו

        execFile(appPath); // מפעיל מחדש את המשחק

        app.quit(); // סוגר את הגרסה הישנה
    });
}


// יצירת חלון המשחק
function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600
    });

    win.loadFile('index.html');
}

// הפעלת המשחק + בדיקת עדכון
app.whenReady().then(() => {
    createWindow();
    checkForUpdates();
});

