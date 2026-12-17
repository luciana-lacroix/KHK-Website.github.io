# KHK website (Kappa chapter, University of Michigan)

Open `index.html` to preview. Yellow-highlighted [bracketed] text still needs filling in.

## Connect Google Sheets and the application form
Use a chapter-owned Google account. A umich.edu account may not be allowed to choose "Anyone" in step 5.

1. Create a blank Google Sheet, then open **Extensions > Apps Script**.
2. Replace the code there with `google-apps-script/Code.gs`.
3. Add a script file named `Content` and paste in all of `js/content.js`.
4. Choose `setup` in the toolbar, press **Run**, and approve access. It makes the content tabs and a separate private spreadsheet, "KHK Applications (private)".
5. **Deploy > New deployment > Web app**. Execute as **Me**; access **Anyone**. Copy the URL ending in `/exec`.
6. Paste it into `js/config.js`.
7. In the Settings tab set `applications_open` to `yes`, and send a test application.

After changing Code.gs: **Deploy > Manage deployments > Edit > New version**, which keeps the same URL.

## Editing
- Share the content sheet with editors. Share the applications sheet only with people reviewing applicants.
- **Editors of the content sheet can also edit its script.** Give edit access only to trusted officers.
- Everything in the content tabs is public. Keep header names and tab names unchanged.
- **Members page:** the Leaders tab is the e-board (4 per row, so 8 rows makes 2 full rows). The Members tab lists everyone else; add or delete rows and the grid grows or shrinks. If your sheet was made before the Members tab existed, paste the new `js/content.js` into the `Content` script file and run `setup` again. It only adds missing tabs and never overwrites existing ones.
- **Events:** everything in the Events tab shows on the Rush page. Write dates as `YYYY-MM-DD`.
- Photos: put files in `images/` and enter `images/name.jpg`, or enter a direct `https://` image address.
- `chapter` in Settings sets the chapter name everywhere.
- Motion lives in `js/effects.js`. Visitors can pause it in the footer, and it respects reduced-motion settings.
- `apply_link`: optional Google Form URL that replaces the on-site form.
- The rush steps are in `rush.html`; the history timeline is in `about.html`.
- New visitors see `js/content.js` for a few seconds while the sheet loads (returning visitors see their saved copy). Copy your final text into content.js before launch so nobody sees placeholders.

## Publishing
Upload this folder to GitHub Pages, Netlify or similar. No build step.

## Sources
National facts: https://en.wikipedia.org/wiki/Kappa_Eta_Kappa and https://www.khk.org/
Crest (`images/crest.svg`): https://delta.khk.org/assets/svg/crest.svg

## Company logos
Type company names in the Companies tab and logos appear. For better results, put a free logo.dev publishable key (`pk_...`) in `js/config.js`.
Wrong logo? Add a `domain` column (`ti.com`) or a `logo` column (`images/ti.png`) and fill it in for that row. If nothing is found, the name shows.
Visitors' browsers request logos from logo.dev (when a key is set), simpleicons.org and Google.
