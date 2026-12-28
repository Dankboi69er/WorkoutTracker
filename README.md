# Six Weeks — v1.0.0

A self-contained, mobile-first Progressive Web App. No server-side code, account, analytics or third-party scripts are required. Workout data is stored on the device.

## Publish on GitHub Pages (free)

1. Sign in to GitHub and create a new **public** repository, for example `six-weeks`.
2. Extract this ZIP. Upload the **contents** of the extracted folder to the repository root (including the assets directory and `.nojekyll`). Do not upload the ZIP itself. Commit the files.
3. In the repository, select **Settings → Pages**.
4. Under Build and deployment, choose **Deploy from a branch**. Select `main` and `/ (root)`, then Save.
5. Wait for GitHub Pages to publish. Open the URL shown under Pages. It should resemble `https://YOUR-USERNAME.github.io/six-weeks/`.

The repository and website are public. Do not upload personal workout backups, contact information or other private files. No personalised information is included in the app.

## Install on iPhone

Open the published HTTPS link in Safari, tap Share, choose **Add to Home Screen**, enable **Open as Web App** if offered, and tap Add. Open the installed icon while connected to the internet at least once to let the offline cache finish installing. Install before entering results because Safari and home-screen app storage can be distinct.

Test offline by turning on Airplane Mode after installation and reopening the app. No network connection is required to log cached sessions. The exercise images are bundled.

## Use

- Three full-body, 30-minute sessions per week for six weeks; aim for a rest day between sessions.
- All 18 sessions are available. The home page shows the next incomplete session.
- Week 1 uses RPE 6. Subsequent weeks target RPE 7. Exercises initially use bodyweight only.
- Record actual repetitions (or seconds), resistance when applicable, and RPE for each set. Targets adjust conservatively from preceding comparable results, with a 15-rep or 45-second prescription cap. Use a lower or higher target or an appropriate variation when needed.
- Knee push-ups remain the starting variation for the first two weeks; from week 3 regular push-ups may be selected when ready.
- Settings enables optional resistance-band and dumbbell variants. Replace a glute bridge with an appropriate band row if suitable bands are available.
- Use the rest timer between sets. Rest longer when required, and finish a session early if necessary.
- Use Progress to compare best sets at an equivalent movement variation and resistance. The data export has one row per recorded or skipped set, including target, actual values and effort.
- Images are generated instructional references and show the base exercise. Always read the variation-specific cues.

## Back up and restore

Settings → Export backup produces a JSON file containing the programme state and results. Save it in Files or another personal storage location regularly. The CSV is suitable for spreadsheets and PivotTables; JSON is the restorable application backup. The Restore option replaces local app data only after confirmation.

Data is local to the browser/installed web app and origin. There is no cross-device synchronisation. Clearing website data, reinstalling, OS storage eviction, or changing domains can result in lost data; retain backups. No workout data is sent to GitHub.

## Update

Commit updated files to the same repository/branch. Preserve the local storage key and migrate existing data if changing its schema. Increment the service-worker cache version in `sw.js` and the displayed app version when releasing changes. The app will fetch updates on subsequent connected launches. Export a backup before major updates.

## Local test on a PC

From the extracted folder, run `python -m http.server 8000`, then visit `http://localhost:8000/` in a browser. Installability and caching are supported on localhost, or on a deployed HTTPS site. Opening index.html directly can show the interface but cannot install the offline service worker.

This is a general training log. It is not a medical programme. Stop if a headache, dizziness, unusual pain or other concerning symptoms develop and seek medical advice before resuming.
