# empty glass

A wine-ranking app prototype: rank every wine you drink against wines from the same country, then the same grape, and watch region maps fill in.

**Try it on an iPhone:** open https://qwahnkent.github.io/empty-glass/ in Safari, tap Share, then **Add to Home Screen**. It opens full screen and works offline.

- `index.html`: the whole app
- `lwin-gz-b64.txt`: about 185,000 wines from the LWIN database (gzip, base64), searched when adding a wine
- `sw.js`: keeps the app and wine list on the phone for offline use. Bump `VERSION` when anything changes.

Tastings are stored on the device only.
