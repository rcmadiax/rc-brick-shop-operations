# RC BRICK SHOP Operations Manual
Management v1.0.69 | Manual revision 1 | November 29, 2026

This is a static, read-only PWA with four source-based PDF guides, rendered page views and accessible text views. It does not contain or run the Management extension. It does not connect to eBay, BrickLink, Brick Owl, Cloudflare or Shippo; no secrets or customer data are included. The separate Shipping Center is intentionally excluded until its live testing and integration are complete.

## Publish on GitHub Pages
1. Extract the ZIP. Open the `Operations_Manual_PWA` folder.
2. Create a new GitHub repository, for example `rc-brick-shop-operations`. Before making it public, confirm that the documented internal processes and default cost/pricing assumptions can be shared publicly. Standard GitHub Pages sites are publicly accessible even if certain plans permit a private source repository; use access-controlled hosting instead if these guides are confidential.
3. Upload the **contents** of this folder to the repository root (not the containing folder). Include all files and folders, especially `guides`, `pages`, `icons`, `sw.js`, `manifest.webmanifest`, `guides.json` and `.nojekyll`. Commit to `main`. You can use GitHub Desktop or Git to preserve folders and the hidden `.nojekyll` file.
4. In repository Settings > Pages, choose Deploy from a branch, `main`, `/ (root)`, Save. Open the published HTTPS URL when GitHub reports success. Enable HTTPS if available. The URL will have the form `https://<your-account>.github.io/rc-brick-shop-operations/` (not a pre-existing link).
5. In Safari on iPhone and iPad, open that URL while online. Use Share > Add to Home Screen (enable Open as Web App if shown), confirm the name and Add. Launch the home-screen icon. Open each guide while online before relying on offline mode. The service worker preloads the four PDFs and every page image; verify offline by switching to airplane mode and opening the guides. iOS may evict offline data under storage pressure; keep PDFs in Files for a critical offline backup.
6. Tap a tool to enter the PDF page reader. Use the section menu or previous/next arrows, Text view for readable text, Open PDF for the original printable/searchable PDF, and Menu to return to the four tools. On iPad landscape the main menu uses a two-column grid; on iPhone portrait it uses a single column. PDF rendering is via pre-rendered images from the actual PDFs to avoid embedded-PDF limitations in iOS. The original PDF opens separately in the device's native viewer.

## Updating the manual
Keep the Management version and document revision separate. Replace the appropriate PDF, regenerate its page images and text/index, update the displayed version and cache asset list, and increment the cache name in `sw.js`. Preserve relative paths for GitHub project hosting. Test online and offline before release. No changes to Management or its Worker are required. Do not upload any actual project ZIP, transaction report, customer data, API key or credential to this repository.

## Source & scope
Source: `RC_BRICK_SHOP_Management_v1.0.69_BL_BO_Label_Creator.zip`, including its manifest, shell, module HTML/JS and relevant version notes. Design reference: Shipping Center Operations Manual v1.0.12. External marketplace UI export paths and live account/physical printer behavior were not tested. The guides use synthetic examples. The desktop tools themselves remain unchanged.
