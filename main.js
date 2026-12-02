const { app, BrowserWindow } = require('electron');
const https = require("https");
const { execFile } = require("child_process");
const fs = require("fs");
const path = require("path");

// גרסה נוכחית של המשחק
const CURRENT_VERSION = "1.0.8";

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
                nodeIntegration: true,
                contextIsolation: false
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
    https.get("https://raw.githubusercontent.com/steinberguriel-ctrl/not-no/main/version.json", res => {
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
    showUpdateWindow("מוריד עדכון…");

    const file = fs.createWriteStream("update.exe");
    const url = `https://github.com/steinberguriel-ctrl/not-no/releases/download/v${version}/AGAME.Setup.${version}.exe`;

    https.get(url, res => {
        res.pipe(file);

        file.on("finish", () => {
            file.close(() => {
                showUpdateWindow("מתקין עדכון…");
                installUpdate();
            });
        });
    });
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

