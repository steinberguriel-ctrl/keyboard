# Contributing to KeyConvert

Thanks for your interest in KeyConvert, a free open-source Hebrew ↔ English keyboard layout converter. Bug reports, ideas, translations, and code contributions are all welcome.

## Run the app locally

Requirements: Node.js 20 or later and npm.

```bash
npm ci
npm start
```

Run the tests before and after your change:

```bash
npm test
```

## Report a bug

Open a GitHub issue and include:

- What you typed, what you expected, and what you got instead (an example like `akuo` → `שלום` helps a lot).
- Your operating system and whether you used the desktop app or the web version.
- The app version, if you know it.

## Suggest an improvement

Open an issue describing the problem you hit and how the improvement would help. For bigger changes, please open an issue first so we can agree on the direction before you write code.

## Pull requests

- Keep changes focused: one fix or feature per pull request.
- Add or update tests when you change conversion logic.
- Make sure `npm test` passes.
- Describe what changed and why in the pull request description.

Good first contributions: interface translations, more tests for the conversion engine, accessibility improvements, and packaging help.

---

<div dir="rtl" lang="he">

# תרומה ל-KeyConvert

תודה על ההתעניינות ב-KeyConvert, ממיר מקלדת עברית↔אנגלית חינמי ופתוח. דיווחי באגים, רעיונות, תרגומים ותרומות קוד מתקבלים בברכה.

## הרצה מקומית

דרושים Node.js 20 ומעלה ו-npm.

```bash
npm ci
npm start
```

לפני ואחרי השינוי, הריצו את הבדיקות:

```bash
npm test
```

## דיווח באג

פתחו issue ב-GitHub וכללו:

- מה הקלדתם, מה ציפיתם לקבל ומה קיבלתם בפועל (דוגמה כמו `akuo` ← `שלום` עוזרת מאוד).
- מערכת ההפעלה, והאם השתמשתם באפליקציה או בגרסת הווב.
- גרסת האפליקציה, אם ידועה.

## הצעת שיפור

פתחו issue שמתאר את הבעיה ואיך השיפור יעזור. לשינויים גדולים, פתחו issue קודם כדי שנסכים על הכיוון לפני כתיבת קוד.

## Pull requests

- שינוי אחד ממוקד בכל pull request.
- הוסיפו או עדכנו בדיקות כשמשנים את מנוע ההמרה.
- ודאו ש-`npm test` עובר.
- תארו מה השתנה ולמה בתיאור ה-pull request.

תרומות טובות להתחלה: תרגום ממשק, בדיקות נוספות למנוע ההמרה, שיפור נגישות ועזרה באריזה למערכות שונות.

</div>
