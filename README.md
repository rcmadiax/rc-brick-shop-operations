# RC BRICK SHOP Operations Manual — Visual Edition 4

Management v1.0.71 · Shipping Center v1.0.14 · November 30, 2026

Five native web guides. All 33 sections, 203 step IDs, guide routes and existing bookmark/checklist/reading-position storage keys retained. The Shipping Center toolbar and recovery screenshots now show the real integrated Management layout, cropped above all order records. The annotated fictional training detail images retain the unchanged shipping controls, with the obsolete standalone header cropped off.

## Publish directly from Edition 2 or Edition 3

1. Extract this ZIP and upload its root contents to the existing `main` branch of https://github.com/rcmadiax/rc-brick-shop-operations. Preserve `icons/` and `screens/`; replace matching files, including `index.html`, `sw.js` and the two updated shipping dashboard images. Ensure `.nojekyll` is present.
2. Include the three `visual-*-r4` files. After they are present, remove obsolete `visual-app-r2.js`, `visual-guides-r2.js`, `visual-styles-r2.css` (or the equivalent `-r3` files if previously uploaded). A single commit is ideal. Do not remove the new R4 assets.
3. After Pages deployment succeeds, open https://rcmadiax.github.io/rc-brick-shop-operations/ online in Safari and reopen the home-screen app. If the old edition appears initially, close/reopen after the updated service worker activates. Verify **Management v1.0.71 · Visual edition 4**.
4. Check the five guides, open the Shipping Center daily checklist and recovery section, enlarge a screenshot, and verify existing bookmarks/checkmarks remain. Test offline after “Offline library prepared” appears. Do not clear website data unless willing to lose locally saved preferences. Offline storage can be evicted by the OS.

Reference-only application: do not upload extension code, Worker credentials, labels, order files or customer records to GitHub Pages. Review business procedures before public publishing. Physical Apple-device and live deployed service-worker testing are still required.
