const { app, BrowserWindow, dialog, shell } = require('electron');
const https = require("https");
const { execFile } = require("child_process");
const fs = require("fs");
const path = require("path");

// גרסה נוכחית (מ-package.json דרך Electron)
const CURRENT_VERSION = app.getVersion();
const REPO = "steinberguriel-ctrl/keyboard";
const RELEASES_URL = `https://github.com/${REPO}/releases/latest`;
// ספירת הפעלה ראשונה אנונימית: רק גרסה + מערכת הפעלה, בלי שם/גיל/מזהה.
const ACTIVATION_URL = "https://stats.legendswantedgame.com/activate";

let updateWindow = null;
let mainWindow = null;

function platformName() {
    if (process.platform === "win32") return "windows";
    if (process.platform === "darwin") return "mac";
    if (process.platform === "linux") return "linux";
    return "web";
}

// שולח אירוע הפעלה ראשונה פעם אחת בלבד. אם השרת לא זמין,
// לא מסמנים שנשלח, ובפעם הבאה שהאפליקציה נפתחת מנסים שוב.
function sendActivationOnce() {
    const flagPath = path.join(app.getPath("userData"), "activation-counted.json");
    if (fs.existsSync(flagPath)) return;

    const body = JSON.stringify({ version: CURRENT_VERSION, platform: platformName() });
    const req = https.request(ACTIVATION_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Content-Length": Buffer.byteLength(body),
            "User-Agent": `KeyConvert/${CURRENT_VERSION}`
        },
        timeout: 8000
    }, res => {
        res.resume();
        if (res.statusCode === 200) {
            try {
                fs.writeFileSync(flagPath, JSON.stringify({ version: CURRENT_VERSION, at: new Date().toISOString() }));
            } catch (err) {
                console.error("שמירת סימון ההפעלה נכשלה:", err.message);
            }
        }
    });
    req.on("error", () => { /* בלי אינטרנט או שרת למטה: ננסה שוב בהפעלה הבאה */ });
    req.on("timeout", () => req.destroy());
    req.end(body);
}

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
    if (!updateWindow || updateWindow.isDestroyed()) {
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
    } else {
        updateWindow.webContents.executeJavaScript(
            `document.getElementById("msg").innerText = ${JSON.stringify(message)};`
        );
    }
}

function closeUpdateWindow() {
    if (updateWindow && !updateWindow.isDestroyed()) updateWindow.close();
    updateWindow = null;
}

function httpsGetJson(url) {
    return new Promise((resolve, reject) => {
        const req = https.get(url, {
            headers: { "User-Agent": `KeyConvert/${CURRENT_VERSION}`, "Accept": "application/json" },
            timeout: 10000
        }, res => {
            let data = "";
            res.on("data", chunk => data += chunk);
            res.on("end", () => {
                if (res.statusCode !== 200) return reject(new Error(`HTTP ${res.statusCode}`));
                try { resolve(JSON.parse(data)); } catch (err) { reject(err); }
            });
        });
        req.on("error", reject);
        req.on("timeout", () => req.destroy(new Error("timeout")));
    });
}

// מחזיר מספר גרסה תקין מתוך מחרוזת כמו "v1.0.11", או null.
function parseVersion(value) {
    const match = String(value || "").trim().match(/^v?(\d+\.\d+\.\d+)$/);
    return match ? match[1] : null;
}

// חיובי אם a חדשה מ-b, שלילי אם ישנה יותר, 0 אם שוות.
function compareVersions(a, b) {
    const pa = a.split(".").map(Number);
    const pb = b.split(".").map(Number);
    for (let i = 0; i < 3; i++) {
        if (pa[i] !== pb[i]) return pa[i] - pb[i];
    }
    return 0;
}

// הגרסה האחרונה שפורסמה ב-GitHub Releases, עם גיבוי ל-version.json במאגר.
async function fetchLatestVersion() {
    try {
        const release = await httpsGetJson(`https://api.github.com/repos/${REPO}/releases/latest`);
        const version = parseVersion(release.tag_name);
        if (version) return version;
    } catch (err) {
        console.error("בדיקת Release אחרון נכשלה, מנסה version.json:", err.message);
    }
    const remote = await httpsGetJson(`https://raw.githubusercontent.com/${REPO}/main/version.json`);
    return parseVersion(remote.version);
}

// בדיקת עדכון: אם יצאה גרסה חדשה, קופצת הודעה עם מספר הגרסה.
// שום דבר לא מורד ולא מותקן בלי שהמשתמש לוחץ על כפתור ההורדה.
async function checkForUpdates() {
    let latest = null;
    try {
        latest = await fetchLatestVersion();
    } catch (err) {
        console.error("שגיאה בבדיקת עדכונים:", err.message);
        return;
    }
    if (!latest || compareVersions(latest, CURRENT_VERSION) <= 0) return;

    const options = {
        type: "info",
        title: "גרסה חדשה של KeyConvert",
        message: `יצאה גרסה חדשה: ${latest}`,
        detail: `הגרסה שלך: ${CURRENT_VERSION}\nרוצה להוריד את הגרסה החדשה עכשיו?`,
        buttons: ["הורד עדכון", "אחר כך"],
        defaultId: 0,
        cancelId: 1
    };
    const { response } = mainWindow && !mainWindow.isDestroyed()
        ? await dialog.showMessageBox(mainWindow, options)
        : await dialog.showMessageBox(options);
    if (response !== 0) return;

    if (process.platform === "win32") {
        downloadUpdate(latest);
    } else {
        // ב-macOS/Linux פותחים את דף ההורדות לבחירת הקובץ המתאים.
        shell.openExternal(RELEASES_URL);
    }
}

// הורדת העדכון (רק אחרי אישור המשתמש בהודעה הקופצת)
function downloadUpdate(version) {
    if (!parseVersion(version)) {
        console.error("גרסת עדכון לא תקינה:", version);
        return;
    }
    showUpdateWindow(`מוריד גרסה ${version}…`);

    const installerPath = path.join(app.getPath("temp"), `KeyConvert-Setup-${version}.exe`);
    const file = fs.createWriteStream(installerPath);
    const url = `https://github.com/${REPO}/releases/download/v${version}/AGAME-Setup-win-x64.exe`;

    const fail = async (message) => {
        console.error("הורדת העדכון נכשלה:", message);
        file.close();
        closeUpdateWindow();
        const { response } = await dialog.showMessageBox({
            type: "warning",
            title: "ההורדה נכשלה",
            message: "לא הצלחנו להוריד את העדכון.",
            detail: "אפשר להוריד אותו ידנית מדף ההורדות.",
            buttons: ["פתח דף הורדות", "סגור"],
            defaultId: 0,
            cancelId: 1
        });
        if (response === 0) shell.openExternal(RELEASES_URL);
    };

    const request = (target, redirectsLeft) => https.get(target, {
        headers: { "User-Agent": `KeyConvert/${CURRENT_VERSION}` },
        timeout: 60000
    }, res => {
        // GitHub release downloads redirect to a signed URL
        if ([301, 302, 307, 308].includes(res.statusCode) && res.headers.location && redirectsLeft > 0) {
            res.resume();
            request(res.headers.location, redirectsLeft - 1);
            return;
        }
        if (res.statusCode !== 200) {
            res.resume();
            fail(`HTTP ${res.statusCode}`);
            return;
        }
        res.pipe(file);

        file.on("finish", () => {
            file.close(() => promptInstall(version, installerPath));
        });
    }).on("error", err => fail(err.message));
    request(url, 5);
}

// אחרי ההורדה שואלים שוב לפני שמפעילים את ההתקנה.
async function promptInstall(version, installerPath) {
    closeUpdateWindow();
    const { response } = await dialog.showMessageBox({
        type: "info",
        title: "העדכון מוכן",
        message: `גרסה ${version} הורדה בהצלחה.`,
        detail: "להתקין עכשיו? האפליקציה תיסגר בזמן ההתקנה.",
        buttons: ["התקן עכשיו", "אחר כך"],
        defaultId: 0,
        cancelId: 1
    });
    if (response !== 0) return;
    installUpdate(installerPath);
}

// התקנת העדכון (רק אחרי אישור המשתמש)
function installUpdate(installerPath) {
    execFile(installerPath, (err) => {
        if (err) {
            console.error("הפעלת ההתקנה נכשלה:", err.message);
            shell.openExternal(RELEASES_URL);
            return;
        }
        app.quit(); // סוגר את הגרסה הישנה כדי שההתקנה תוכל להחליף אותה
    });
}

// יצירת חלון האפליקציה
function createWindow() {
    mainWindow = new BrowserWindow({
        width: 800,
        height: 600
    });

    mainWindow.on('closed', () => { mainWindow = null; });
    mainWindow.loadFile('index.html');
}

// הפעלת האפליקציה + ספירת הפעלה ראשונה + בדיקת עדכון
app.whenReady().then(() => {
    createWindow();
    sendActivationOnce();
    checkForUpdates();
});
