# KeyConvert — Hebrew ↔ English Keyboard Converter

![KeyConvert icon](icon-192.png)

Typed a whole sentence in Hebrew while your keyboard was still set to English, and got `akuo` instead of `שלום`? KeyConvert converts text typed with the wrong Hebrew/English keyboard layout back to what you meant, in both directions. It also includes a character counter.

**Try it in your browser:** https://steinberguriel-ctrl.github.io/keyboard/
**Website:** https://memir.legendswantedgame.com/

![KeyConvert demo: akuo kfuko becomes שלום לכולם](docs/keyconvert-demo.svg)

## Features

- Convert text between Hebrew and English keyboard layouts, both directions.
- Switch direction with one click; the converted text moves into the input so you can convert back.
- Count total characters and characters excluding whitespace.
- Desktop app for Windows, macOS, and Linux (Electron), plus a web version.
- Update popup: when a new version is released, the app shows its version number and asks before downloading.

## Download and install

Download the latest release from [GitHub Releases](https://github.com/steinberguriel-ctrl/keyboard/releases/latest).

- **Windows:** download the `.exe` installer, run it, and follow the setup prompts.
- **macOS:** download and open the `.dmg` file, then follow the installation instructions.
- **Linux:** download the `.AppImage` (make it executable and run) or the `.deb` package.

If no release is available for your platform, build the app from source using the instructions below.

## Run from source

Requirements: Node.js 20 or later and npm.

```bash
npm ci
npm start
```

Run the test suite with:

```bash
npm test
```

## Build

Run the command for your target platform:

```bash
npm run dist:win
npm run dist:mac
npm run dist:linux
```

Build artifacts are written to `dist/`.

The GitHub Actions workflow builds Windows, macOS, and Linux packages. It can be started manually to build artifacts, or triggered by pushing a version tag (for example, `v1.0.11`) to build and attach them to a GitHub Release:

```bash
git tag v1.0.11
git push origin v1.0.11
```

## Privacy and telemetry

Please read this before installing: the app is **not** 100% offline.

- On first launch, the desktop app sends one anonymous activation count (app version and operating system only) to `stats.legendswantedgame.com`, so the author can see how many installations are active. No name, age, IP address or user identifier is stored.
- The display name you enter for the greeting is stored only on your device and is never sent anywhere. The app does not ask for your age.
- On startup, the app checks GitHub for a newer release and shows a popup with the new version number. Nothing is downloaded or installed without your approval in that popup.
- Text you type or convert in the app is **not** collected, logged, or transmitted. Conversion happens locally.
- The anonymous activation totals are never sold, shared with third parties, or used for advertising.

For details, see the [Privacy Policy](PRIVACY.md).

## Code signing

Release builds are currently **unsigned**, so Windows SmartScreen or macOS Gatekeeper may warn you on first run. Code signing is planned; this section will be updated once signed builds are available. Until then, only download releases from this repository's Releases page.

## Contributing

Bug reports, ideas, and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for how to run the app, report a bug, or suggest an improvement. Questions and ideas can also go in GitHub Discussions once enabled, or in an issue.

## License

MIT. See [`LICENSE`](LICENSE).

## Trademarks & Assets

While the source code of this project is licensed under the MIT License, the **KeyConvert** name, logo, and custom visual assets (`assets/` or `icon.*`) are not covered by the MIT License and remain the exclusive property of the author.

---

<div dir="rtl" lang="he">

# KeyConvert — ממיר מקלדת עברית ↔ אנגלית

הקלדתם משפט שלם בעברית כשהמקלדת הייתה על אנגלית, ויצא `akuo` במקום `שלום`? KeyConvert ממיר טקסט שהוקלד במצב מקלדת שגוי, עברית↔אנגלית, בשני הכיוונים, וכולל גם מונה תווים.

**לנסות בדפדפן:** https://steinberguriel-ctrl.github.io/keyboard/
**אתר:** https://memir.legendswantedgame.com/

## מה יש באפליקציה

- המרת טקסט בין פריסות מקלדת עברית ואנגלית, בשני הכיוונים.
- החלפת כיוון בלחיצה אחת; הטקסט המומר עובר לשדה הקלט כדי שאפשר יהיה להמיר חזרה.
- ספירת תווים, עם ובלי רווחים.
- אפליקציה ל-Windows, macOS ו-Linux, וגם גרסת ווב.
- הודעת עדכון: כשיוצאת גרסה חדשה, האפליקציה מציגה את מספר הגרסה ושואלת לפני הורדה.

## הורדה והתקנה

הורידו את הגרסה האחרונה מ-[GitHub Releases](https://github.com/steinberguriel-ctrl/keyboard/releases/latest).

- **Windows:** מורידים את קובץ ה-`.exe`, מריצים ועוקבים אחרי ההוראות.
- **macOS:** מורידים ופותחים את קובץ ה-`.dmg`.
- **Linux:** מורידים `.AppImage` (נותנים הרשאת הרצה ומריצים) או חבילת `.deb`.

## פרטיות

חשוב לדעת לפני ההתקנה: האפליקציה **לא** עובדת 100% בלי אינטרנט.

- בהפעלה ראשונה, אפליקציית המחשב שולחת ספירת הפעלה אנונימית אחת (רק גרסה ומערכת הפעלה) ל-`stats.legendswantedgame.com`, כדי שהמחבר יראה כמה התקנות פעילות יש. לא נשמרים שם, גיל, כתובת IP או מזהה משתמש.
- שם התצוגה שמזינים לברכה נשמר רק במכשיר ולא נשלח לשום מקום. האפליקציה לא מבקשת גיל.
- בהפעלה, האפליקציה בודקת ב-GitHub אם יצאה גרסה חדשה ומציגה הודעה קופצת עם מספר הגרסה. שום דבר לא מורד ולא מותקן בלי אישור שלכם בהודעה הזאת.
- הטקסט שאתם מקלידים או ממירים **לא** נאסף, לא נשמר ולא נשלח. ההמרה נעשית במכשיר.
- סכומי ההפעלות האנונימיים לא נמכרים, לא משותפים עם צד שלישי ולא משמשים לפרסום.

לפרטים: [מדיניות הפרטיות](PRIVACY.md).

## חתימה דיגיטלית

הגרסאות הנוכחיות **אינן חתומות דיגיטלית**, ולכן Windows SmartScreen או macOS Gatekeeper עלולים להציג אזהרה בהפעלה ראשונה. חתימה דיגיטלית מתוכננת; הסעיף הזה יעודכן כשיהיו גרסאות חתומות. בינתיים, הורידו רק מדף ה-Releases של המאגר הזה.

## תרומה לפרויקט

דיווחי באגים, רעיונות ו-pull requests מתקבלים בברכה. ראו [CONTRIBUTING.md](CONTRIBUTING.md).

## רישיון

MIT. ראו [`LICENSE`](LICENSE).

</div>
