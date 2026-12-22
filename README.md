# empty glass

A wine-ranking app prototype: rank every wine you drink against wines from the same country, then the same grape, and watch region maps fill in.

**Try it on an iPhone:** open https://qwahnkent.github.io/empty-glass/ in Safari, tap Share, then **Add to Home Screen**. It opens full screen and works offline.

- `index.html`: the whole app
- `lwin-gz-b64.txt`: about 185,000 wines from the LWIN database (gzip, base64), searched when adding a wine
- `somm.json`: taste profiles for 184 grapes, climate classes and style tags (from Grape_profile.xlsx), grape synonyms and appellation rules, used by the Sommelier tab
- `ocr/`: Tesseract.js 5.1.1 (Apache-2.0), which reads a photo of a wine list on the phone
- `sw.js`: keeps the app, wine list and photo reader on the phone for offline use. Bump `VERSION` when anything changes.

- `supabase.js`: supabase-js 2.121.0 (MIT), used for accounts. Sign-in is an emailed 6-digit code; profiles live in Supabase
- `terms.html`, `privacy.html`: placeholder legal pages for testing

Tastings are still stored on the device only.
