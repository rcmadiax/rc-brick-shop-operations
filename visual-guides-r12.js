window.RC_GUIDES = [
  {
    "slug": "profit-analyzer",
    "title": "Profit Analyzer",
    "desc": "Connect to eBay, review costs, compare performance and interpret the forecast.",
    "count": 5,
    "chapters": [
      {
        "title": "Daily review checklist",
        "intro": "The Profit Analyzer is a read-only reporting tool. Use the installed desktop Management extension; the Operations Manual is only a reference.",
        "steps": [
          {
            "n": 1,
            "title": "Open Management",
            "body": "Open the authorized desktop Chrome profile and RC BRICK SHOP Management; confirm v1.0.102. Select Profit (pie-chart icon)."
          },
          {
            "n": 2,
            "title": "Check connection",
            "body": "Open Connection settings. Enter the private connection key issued by the administrator, or use a saved key on a trusted workstation."
          },
          {
            "n": 3,
            "title": "Review cost assumptions",
            "body": "Open Cost settings. Verify LEGO piece cost, packaging, postage fallback, external shipping, and any item-specific overrides before calculating profit."
          },
          {
            "n": 4,
            "title": "Run a manual sync",
            "body": "Click Sync all periods once. Wait for all three reporting windows. Do not assume the annual period has finished when the 30-day cards appear."
          },
          {
            "n": 5,
            "title": "Check data quality",
            "body": "Read period dates, quality labels and Last updated. If a report is incomplete or retained from an earlier sync, do not present it as current verified performance."
          },
          {
            "n": 6,
            "title": "Review and record",
            "body": "Compare profit per pack, profit per piece, margin, order mix and shipping on the historical scorecards. Read the separate eBay-only marketplace earnings forecast after annual history finishes. Record reporting dates and data quality."
          }
        ],
        "expected": "30-, 90- and 365-day periods each show their own data quality, reporting dates and last update.",
        "screens": [
          {
            "file": "screens/profit-start.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Connection controls before a live sync. No credentials entered.",
            "numbers": [
              2,
              3,
              4
            ]
          }
        ]
      },
      {
        "title": "Connection & cost settings",
        "intro": "These settings are local to the desktop Chrome extension, not the iPhone/iPad manual.",
        "steps": [
          {
            "n": 1,
            "title": "Private connection key",
            "body": "Click Connection settings. Enter the authorized private key. This is not an eBay password. Expand Save connection key on this device (optional) and click Save / update key only if authorized. Forget saved key removes it from local storage."
          },
          {
            "n": 2,
            "title": "COGS / LEGO piece ($)",
            "body": "COGS means cost of goods sold. The shipped default is $0.10 per regular LEGO piece; quantity comes from the QTY suffix unless a special rule or mapping applies."
          },
          {
            "n": 3,
            "title": "Packaging / order ($)",
            "body": "Default $0.15. Enter the cost of packaging for each order, not the cost of each part or pack."
          },
          {
            "n": 4,
            "title": "Fallback postage / order ($)",
            "body": "Default $6.00. This is the reserve used when postage cannot be matched, not an instruction to overwrite posted shipping costs."
          },
          {
            "n": 5,
            "title": "External shipping ($)",
            "body": "Default $0. Enter only a verified additional shipping expense as required by the accounting procedure; confirm the reporting scope with the administrator and do not double-count posted labels."
          },
          {
            "n": 6,
            "title": "Apply changes",
            "body": "Close Cost settings when done; click Sync all periods to recalculate. Local settings are saved during sync or when saving overrides."
          }
        ],
        "expected": "Approved assumptions are visible and a subsequent sync uses them.",
        "screens": [
          {
            "file": "screens/profit-key.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Connection settings expanded; key deliberately blank.",
            "numbers": [
              1
            ]
          },
          {
            "file": "screens/profit-costs.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Default cost fields. Review approved values before synchronization.",
            "numbers": [
              2,
              3,
              4,
              5,
              6
            ]
          }
        ],
        "note": {
          "title": "Protect the connection key",
          "body": "Saved keys are stored in Chrome local storage, not encrypted or synced. Never put a key in a hosted guide, screenshot, GitHub repository or shared workstation."
        }
      },
      {
        "title": "Specialty items & overrides",
        "intro": "A listing pack is one purchasable eBay listing unit. A pack may contain multiple physical pieces. An eBay item ID is the listing number, not the LEGO part number.",
        "steps": [
          {
            "n": 1,
            "title": "Open specialty settings",
            "body": "Click Cost settings, then expand Specialty COGS and item-ID overrides. Review the standard rules: minifigure or SKU CUSTOM $0.50 per listing unit; sticker sheet $0.10; ordinary parts use the piece cost."
          },
          {
            "n": 2,
            "title": "Set a physical-piece override",
            "body": "In Physical pieces per listing pack, enter one item_id,pieces pair per line, for example 123456789012,5. Use the actual eBay item ID and a positive whole-number physical count. Click Save piece counts."
          },
          {
            "n": 3,
            "title": "Set a fixed cost override",
            "body": "In Custom fixed COGS per listing pack, enter one item_id,cost pair per line, for example 123456789012,0.75. Use a nonnegative dollar cost for one entire listing pack. Click Save unit costs; this takes priority over standard cost rules."
          },
          {
            "n": 4,
            "title": "Update CUSTOM item index",
            "body": "Download a current eBay Active Listings CSV. Choose it using Update SKU CUSTOM list from eBay Active Listings CSV. The file must include recognized listing IDs and custom labels/SKUs. A CSV over 8 MB, no CUSTOM matches, or invalid input is rejected; the prior index remains."
          },
          {
            "n": 5,
            "title": "Correct or remove overrides",
            "body": "Edit or remove the corresponding lines, click the appropriate Save button and check the count. Sync again to apply the changes. Keep a controlled record of approved overrides."
          }
        ],
        "expected": "Saved override counts match approved records; example IDs were not entered in production.",
        "screens": [
          {
            "file": "screens/profit-overrides.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Specialty settings expanded. Empty override fields, no production item IDs.",
            "numbers": [
              1,
              2,
              3,
              4,
              5
            ]
          }
        ],
        "note": {
          "title": "Examples only",
          "body": "The item number in this guide is fictitious. Do not add example overrides to production."
        }
      },
      {
        "title": "Sync & read the scorecards",
        "intro": "Sync all periods retrieves 30-, 90- and 365-day scorecards. The tool does not poll in the background or automatically sync on navigation.",
        "steps": [
          {
            "n": 1,
            "title": "Start and monitor",
            "body": "Click Sync all periods. The 30-day report is direct; longer periods use sequential historical windows (up to 14 days each, with adaptive splitting for overload). Keep the extension open and wait."
          },
          {
            "n": 2,
            "title": "Verify period status",
            "body": "Check the start/end dates, paid-order count, Complete / Incomplete provisional label and Last updated. A successful 30-day result does not establish that 90 or 365 days succeeded."
          },
          {
            "n": 3,
            "title": "Profit per pack and per piece",
            "body": "Profit per pack is profit divided by sold eBay listing units; profit per piece is divided by the calculated physical-item count. These are different denominators."
          },
          {
            "n": 4,
            "title": "Margin, packs and pieces",
            "body": "Margin measures profit relative to revenue. Packs sold counts listing units; pieces sold applies QTY/specialty/override rules. Check anomalous counts before making decisions."
          },
          {
            "n": 5,
            "title": "Order economics",
            "body": "Orders by size compares single-unit and multi-unit shares; Margins by size compares the two groups. Avg profit / order and Avg shipping / order are useful per-order measures."
          },
          {
            "n": 6,
            "title": "Trend indicators",
            "body": "30- and 90-day arrows compare with the completed 365-day baseline only after the current required periods complete. Sold volume uses per-day comparisons. Higher shipping and single-unit share are treated as unfavorable; hover over an indicator for details."
          }
        ],
        "expected": "All required periods are complete, with dates and metrics reviewed.",
        "screens": [
          {
            "file": "screens/profit-scorecards.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual scorecard layout exposed for orientation; no sync or real results. Dashes are not successful reports.",
            "numbers": [
              1,
              2,
              3,
              4,
              5
            ]
          }
        ],
        "note": {
          "title": "Interpret carefully",
          "body": "Posted postage is allocated by order count and unlinked expenses by revenue for order-size margins. Order and fee posting dates may differ. Figures are provisional, not audited accounts."
        }
      },
      {
        "title": "Forecast & problem recovery",
        "intro": "The red 12-Month Forecast is a read-only statistical projection based only on synchronized eBay financial and sales aggregates. It is not net business profit or a guarantee. No manual cost, inventory growth or profit goal assumptions enter this projection.",
        "steps": [
          {
            "n": 1,
            "title": "Review forecast dates",
            "body": "Click Sync all periods and allow the 365-day report and extra completed-day check to finish. The forecast normally uses 363 complete historical days (26 non-overlapping windows), excludes the current partial day, and projects from today through the next 12 months. Check the dates and API-driven · provisional label."
          },
          {
            "n": 2,
            "title": "Interpret the forecast",
            "body": "Read annual and monthly marketplace earnings, the monthly line chart, revenue, paid orders, listing units (packs), posted postage, fees/refunds/other charges and marketplace margin. Earnings are revenue less the reported matched fees and refunds and posted charges; they exclude COGS, packaging, off-eBay postage and other external costs. Do not compare earnings directly with historical profit. Physical piece projections are omitted because counts can be manually overridden."
          },
          {
            "n": 3,
            "title": "Check model and data quality",
            "body": "Read the selected model, complete days, earnings trend, active listings and roughly 42-day backtest error. The model is chosen automatically from six candidates using historical 14-, 42- and 84-day errors; the displayed error is a separate rolling-origin evaluation using latest-synced historical records. It is not 12-month accuracy. Annual range and recurring seasonality are not validated with one year of history. Active listing trend is observational, not a growth assumption."
          },
          {
            "n": 4,
            "title": "Connection or authorization failure",
            "body": "Reopen Connection settings, verify the correct private key and ask the administrator to check Worker and eBay authorization. Never share keys or repeatedly retry access denied. If the previous forecast is shown as stale, do not treat it as current."
          },
          {
            "n": 5,
            "title": "Historical window failure",
            "body": "Record the failed period or forecast status and reason. Overload windows are automatically split; incomplete, discontinuous or invalid financial data are not accepted. The previous valid forecast remains marked stale, including after reopening. If none exists the forecast is unavailable. Ask the administrator to investigate before resyncing."
          },
          {
            "n": 6,
            "title": "Finish and protect records",
            "body": "Record the dates, selected model and diagnostic status; close the extension when finished. Redact store information, order IDs and any credentials before sharing screenshots. The existing cost settings affect only historical profitability cards, not forecast amounts. Recalculate by running another successful sync; there is no manual override."
          }
        ],
        "expected": "A current provisional forecast shows 363 completed days, selected model, short-horizon validation error (when defined), and 12-month marketplace earnings. A failed sync cannot silently substitute a new forecast.",
        "screens": [
          {
            "file": "screens/profit-forecast.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual v1.0.72 forecast interface rendered with fictional training data. 1: reporting dates and quality; 2: marketplace earnings, chart and financial tiles; 3: model diagnostics and limits. Example amounts are not live business figures.",
            "numbers": [
              1,
              2,
              3
            ]
          }
        ]
      }
    ],
    "prereq": "Authorized desktop Chrome profile, installed Management v1.0.102, administrator-issued private connection key, approved cost assumptions.",
    "overviewScreens": [
      {
        "file": "screens/r12-management-toolbar.png",
        "caption": "Current v1.0.102 navigation · browser capture of the actual extension toolbar, offline.",
        "numbers": []
      },
      {
        "file": "screens/r12-profit-r12.webp",
        "caption": "Current v1.0.102 module entry screen · browser capture from extension source without a connected store or live data.",
        "numbers": []
      }
    ]
  },
  {
    "slug": "listing-builder",
    "title": "Listing Builder",
    "desc": "Create new eBay drafts, manage photographs, and recycle complete storage bins safely.",
    "count": 11,
    "chapters": [
      {
        "title": "Workflow & access",
        "intro": "Listing Builder has two tabs: New Listings and Recycle Listings. A draft is an unpublished eBay record; ending an active original listing is a separate irreversible action.",
        "steps": [
          {
            "n": 1,
            "title": "Open the correct version",
            "body": "Open the authorized Management extension and verify v1.0.102. Select Listings (clipboard icon); choose the new-listing or recycling workflow."
          },
          {
            "n": 2,
            "title": "Prepare source files",
            "body": "For new stock, save a BrickStore BSX inventory file and the matching item photographs. For recycling, export a current eBay Active Listings CSV and retain an untouched copy."
          },
          {
            "n": 3,
            "title": "Back up the current project",
            "body": "In New Listings, click Export project + photos before replacing, clearing, or migrating a batch. Confirm the downloaded ZIP exists in the approved folder."
          },
          {
            "n": 4,
            "title": "Prepare, review and send drafts",
            "body": "Import the BSX, verify identity, quantities, price, SKU and photographs, then use Send to eBay Drafts. Inspect eBay processing and Seller Hub Drafts before proceeding."
          },
          {
            "n": 5,
            "title": "Recycling is separate",
            "body": "Use only complete eligible bins. Verify the BSX in BrickStore, reconcile photos and physical inventory, create and inspect replacement drafts, then follow the separate original-listing review process."
          },
          {
            "n": 6,
            "title": "Finish in Seller Hub",
            "body": "Confirm all required eBay fields, policies, photos and quantities. Publishing is not performed by this Management build; authorized staff complete it separately under the store procedure."
          }
        ],
        "expected": "Source files are available, the correct workflow is open, and existing work is backed up.",
        "screens": [
          {
            "file": "screens/listing-start.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). New Listings toolbar, with no connected store or saved project.",
            "numbers": [
              2,
              3,
              4
            ]
          }
        ],
        "note": {
          "title": "Avoid duplicate inventory",
          "body": "Do not publish replacement listings while the same stock remains available in original listings unless an approved inventory-control procedure explicitly permits it."
        }
      },
      {
        "title": "Import BSX & set listing defaults",
        "intro": "BSX is BrickStore’s inventory XML format. Work from the verified file, not a marketplace CSV or a project backup.",
        "steps": [
          {
            "n": 1,
            "title": "Open New Listings",
            "body": "Click New Listings, then Open BSX. Select the actual .bsx file. If asked to replace the current project, cancel until a verified project backup exists."
          },
          {
            "n": 2,
            "title": "Check item identity and counts",
            "body": "Each BSX Item has an ItemID, color, Qty, Bulk, Price and Remarks. Bulk is physical pieces in one pack; available whole packs = floor(Qty / Bulk). SKU is Remarks (storage location). Check remainder stock separately."
          },
          {
            "n": 3,
            "title": "Open Listing defaults",
            "body": "Review base price, eBay category ID, optional store category ID, condition and description. Save defaults when approved. New and Used map to condition IDs 1000 and 3000."
          },
          {
            "n": 4,
            "title": "Check imported formula price",
            "body": "The v1.0.76 default is $8.95 + ROUNDUP(Bulk × (BSX piece price + $0.01), 0). For example Bulk 5 at $0.10 each yields $9.95. Check category and cost assumptions; defaults are not approval to publish."
          },
          {
            "n": 5,
            "title": "Recalculate only when appropriate",
            "body": "Click Recalculate BSX prices for eligible unreviewed formula prices after changing defaults. Manual row prices and locked draft attempts are not intended to be overwritten."
          },
          {
            "n": 6,
            "title": "Verify every row",
            "body": "Check part number, color, item type, pack quantity, price and SKU against the source and physical stock. If source identities or quantities are incorrect, correct BrickStore and reimport after backing up."
          }
        ],
        "expected": "Every imported row agrees with the approved BSX; any discrepancies are resolved upstream.",
        "screens": [
          {
            "file": "screens/listing-import.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Original Listing Studio rendering two fictional BSX rows using its own parser and price formula. Storage and marketplace calls are not exercised.",
            "numbers": [
              1,
              2,
              3,
              5,
              6
            ]
          },
          {
            "file": "screens/listing-defaults.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Listing defaults dialog. Values shown are the module defaults; review them before any real work.",
            "numbers": [
              3,
              4,
              5
            ]
          }
        ]
      },
      {
        "title": "Titles, prices & row navigation",
        "intro": "The row workspace separates editable text from fixed title components to preserve identity.",
        "steps": [
          {
            "n": 1,
            "title": "Edit the description",
            "body": "For standard titles edit only the Description (column B concept). Prefix, part number and QTY suffix remain fixed. Nonstandard titles remain editable in full. Keep the full title at or under 80 characters."
          },
          {
            "n": 2,
            "title": "Check sticker titles",
            "body": "Sticker sheets are recognized by category/type/name or supported item-number patterns. The generated format is LEGO Stickers - Sheet for Set [set number][, Sheet N] - No [part number] - QTY [pack size]. Verify actual sheet and set; no invented qualifiers."
          },
          {
            "n": 3,
            "title": "Navigate quickly",
            "body": "Press Enter to advance to the next included listing description; Shift+Enter goes back. A filter may reset to show a previously hidden next row."
          },
          {
            "n": 4,
            "title": "Edit price",
            "body": "Enter the approved price directly in the price field; there is no separate price-confirmation button. Verify the number after editing."
          },
          {
            "n": 5,
            "title": "Use search and filters",
            "body": "Use the search box and All listings, Needs attention, Title over 80, Missing photo, or Prepared for review filters. Use the row’s three-dot menu to skip or restore a listing. A skipped row is excluded from preparation."
          },
          {
            "n": 6,
            "title": "Review readiness",
            "body": "Prepared requires an included row, nonempty title at most 80 characters, positive price and quantity, SKU, and at least one photo. TEST_ONLY projects cannot be eligible for eBay. A prepared row still needs human identity and policy review."
          }
        ],
        "expected": "Included rows have valid titles, prices, quantities and SKU; only prepared rows may progress.",
        "screens": [
          {
            "file": "screens/listing-edit.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual editable description, price, SKU and pack fields on a fictional BSX project; no listings sent.",
            "numbers": [
              4,
              5,
              6
            ]
          }
        ]
      },
      {
        "title": "Photos & project storage",
        "intro": "Use original product images approved for the actual part, color, condition and pack quantity.",
        "steps": [
          {
            "n": 1,
            "title": "Add photographs",
            "body": "Click Add photos or drag supported JPG, PNG, WEBP or HEIC files into the gallery. HEIC support depends on the browser’s ability to decode it; convert an unreadable file to JPG/PNG."
          },
          {
            "n": 2,
            "title": "Assign photos",
            "body": "Drag a gallery image onto the correct listing photo area, or click an image and then the listing photo box. You can also drop files directly from Finder onto a row. Verify each thumbnail and main photo."
          },
          {
            "n": 3,
            "title": "Find and correct assignments",
            "body": "Use All photos, Unassigned photos and Assigned photos to inspect the gallery. Remove an incorrect assignment from the row, then assign the right image. Check that no unrelated images are attached."
          },
          {
            "n": 4,
            "title": "Save locally",
            "body": "Click Save locally and confirm the save status. Work and photos are stored in IndexedDB in this Chrome profile; switching profiles or clearing browser data can lose them."
          },
          {
            "n": 5,
            "title": "Export and restore",
            "body": "Click Export project + photos to download a portable .rcbsx.zip containing the project and original photos. To restore, click Import saved project, choose the archive (legacy supported JSON also works), review the replace confirmation and verify photos/rows."
          },
          {
            "n": 6,
            "title": "Clear only after backup",
            "body": "Clear Project permanently removes the local project, images, assignments and recycling state after confirmation. It does not delete downloaded backups or forget the saved Worker connection."
          }
        ],
        "expected": "Every listing has the correct assigned photos and a verified project backup exists.",
        "screens": [
          {
            "file": "screens/listing-photos.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual row photo targets and gallery; no product photos are included in the training project.",
            "numbers": [
              1,
              2,
              4,
              5,
              6
            ]
          }
        ]
      },
      {
        "title": "eBay connection & draft setup",
        "intro": "Only authorized staff should send drafts. A successful API response is not proof that eBay has created or correctly populated a draft.",
        "steps": [
          {
            "n": 1,
            "title": "Open the uploader",
            "body": "Click Send to eBay Drafts. Expand eBay connection & saved credentials. Enter the approved Worker HTTPS URL and private key. Click Test connection and confirm OAuth readiness."
          },
          {
            "n": 2,
            "title": "Remember or forget credentials",
            "body": "Remember Worker URL + private key on this computer is optional. URL is saved automatically; keys are local, unencrypted and excluded from project backups. Forget connection removes saved connection details as implemented. Use a protected profile."
          },
          {
            "n": 3,
            "title": "Check listing settings",
            "body": "Verify Category ID, Condition and Description in Upload eBay drafts. The single-draft section also shows Brand LEGO, Payment policy eBay Payments and Shipping policy Free Shipping. Treat these as desired values, not verified marketplace policy assignments."
          },
          {
            "n": 4,
            "title": "Pilot a draft",
            "body": "In Single-listing draft test, use Refresh eligible listings, choose one ready listing and check its item details and assigned images. Click Send ONE listing + ALL photos to eBay Drafts and confirm the prompt."
          },
          {
            "n": 5,
            "title": "Verify the asynchronous result",
            "body": "Click Check task status, then Download task report when available. Check Seller Hub Drafts for the exact item title, SKU, price, quantity, images, condition and specifics. Set/verify payment and shipping policies there."
          },
          {
            "n": 6,
            "title": "Decide whether to continue",
            "body": "Only proceed with the rest when the pilot is correct. FX_DRAFT is experimental/undocumented; a failed or uncertain result must be reconciled, never blindly resent."
          }
        ],
        "expected": "One pilot draft is verified in Seller Hub before further submission.",
        "screens": [
          {
            "file": "screens/listing-connection.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Draft uploader connection fields; no URL or credentials entered and no network requests allowed.",
            "numbers": [
              1,
              2
            ]
          }
        ]
      },
      {
        "title": "Batch drafts & result tracking",
        "intro": "The batch uploader creates unpublished drafts only. It uses up to two parallel photo uploads and sequential draft-only feeds (up to ten listings per feed).",
        "steps": [
          {
            "n": 1,
            "title": "Select rows",
            "body": "In Upload eBay drafts use Select all, Select first 3, individual selections or Clear. Inspect selection count and ready rows. Review the category, condition and description."
          },
          {
            "n": 2,
            "title": "Authorize the batch",
            "body": "Click Send selected listings + photos. Read the confirmation with number of drafts, photos and feed tasks. Confirm only if correct. Keep Listing Builder open during submission."
          },
          {
            "n": 3,
            "title": "Monitor sending",
            "body": "Review progress and batch history. Stop after current feed prevents additional feed submissions after the current one; it cannot undo drafts or cancel an already submitted feed."
          },
          {
            "n": 4,
            "title": "Review eBay processing",
            "body": "In Batch history & eBay results choose the Recorded batch, click Check eBay processing and Download & analyze report. Reconcile successful, failed and pending results with Seller Hub."
          },
          {
            "n": 5,
            "title": "Verify every draft",
            "body": "Check each draft externally for correct quantity, SKU, photos, title, price, category and required item specifics. eBay may ignore desired payment/shipping policy fields; apply the actual policies in Seller Hub."
          },
          {
            "n": 6,
            "title": "Preserve submission records",
            "body": "Submitted rows are locked to protect against duplicate drafts. Save the project and export a backup including photos and recorded attempts. Do not clear a project to bypass a lock."
          }
        ],
        "expected": "Each attempted draft is reconciled against Seller Hub and locks are retained.",
        "screens": [
          {
            "file": "screens/listing-batch.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Draft uploader controls with no eligible photographed items; no upload attempted.",
            "numbers": [
              1,
              2
            ]
          }
        ],
        "note": {
          "title": "No automatic retries",
          "body": "If the browser closes or the Worker times out, inspect task history and Seller Hub before another submission. A request may have succeeded even when a response was lost."
        }
      },
      {
        "title": "Draft recovery & manual fallback",
        "intro": "Use these controls only after reconciling the original attempt. They are not a shortcut around the duplicate-prevention safeguards.",
        "steps": [
          {
            "n": 1,
            "title": "Find failed feed",
            "body": "Expand Recover ONLY a failed eBay feed. Click Find failed eBay feed and choose the recorded feed to inspect. Click Inspect ONLY selected feed. Review all its item IDs and state."
          },
          {
            "n": 2,
            "title": "Verify absence in Seller Hub",
            "body": "Check that NONE of that feed’s drafts remain. If any exist, stop and reconcile with the administrator. Never release a successful or uncertain feed; do not delete drafts merely to clear a lock without approval."
          },
          {
            "n": 3,
            "title": "Release only that feed",
            "body": "After verified absence, type DELETED exactly and click Release ONLY inspected failed feed (no eBay changes). Confirm the prompt. Other feed locks remain. Reprepare and resend only with approval."
          },
          {
            "n": 4,
            "title": "Diagnostic photo test",
            "body": "Under Advanced tools, select one JPG, PNG or WEBP (10 MB maximum), click Upload ONE test photo to eBay and approve the prompt and any host permission. This uploads an image only, not a draft."
          },
          {
            "n": 5,
            "title": "Single-row CSV fallback",
            "body": "Choose the ready listing in the single-draft section. Upload THIS listing’s main photo to eBay to obtain a hosted image URL; verify it. Alternatively choose Export without a photo if adding it manually later."
          },
          {
            "n": 6,
            "title": "Export and verify",
            "body": "Click Download ONE Seller Hub draft CSV and confirm. Review the CSV before using Seller Hub Reports > Uploads. Add remaining photos and policies manually. Check draft task result / Download eBay error report for recorded diagnostic tasks if available; do not assume CSV generation created a draft."
          },
          {
            "n": 7,
            "title": "Repair an existing undersized draft photo only when necessary",
            "body": "The draft photo repair panel is hidden by default in v1.0.102. On the eBay bulk draft page, right-click and choose RCBS: Open draft photo repair. Use the approved original repair scope JSON and matching recovery ZIP; inspect the exact draft and image, export the journal before reloads, and stop on ambiguity. For manual fallback compare the replacement image before removing the original. Repair saves drafts only, never publishes."
          }
        ],
        "expected": "The exact failed feed has been reconciled; no duplicate or uncertain submissions remain.",
        "screens": [
          {
            "file": "screens/listing-recovery.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Existing failed-feed recovery controls. No feed selected or unlocked.",
            "numbers": [
              1,
              3
            ]
          }
        ]
      },
      {
        "title": "Recycle: identify complete bins",
        "intro": "A storage bin is eligible when its oldest active eBay listing is at least 365 days old. Include all active listings in that bin, even newer ones.",
        "steps": [
          {
            "n": 1,
            "title": "Import active inventory",
            "body": "Open Recycle Listings. In Import eBay Active Listings CSV, select the current original report. Review any import errors, missing SKUs or unrecognized item identities before using it."
          },
          {
            "n": 2,
            "title": "Review eligibility",
            "body": "Use All bins • oldest first, Eligible now • 365+ days, or Within 90 days of eligibility. Check counts and dates. Select only complete bins; use Select all eligible if authorized or Clear selection to reset."
          },
          {
            "n": 3,
            "title": "Preview selected listings",
            "body": "Check Bin, Color, Part #, Description, eBay units, Bulk, Color ID and Oldest listing. Physical BSX quantity = available eBay units × pieces per pack. Investigate discrepancies or missing colors."
          },
          {
            "n": 4,
            "title": "Generate verification file",
            "body": "Click Download verification BSX for the selected complete bins. Save the file and its provenance. This step does not change active eBay listings or automatically download images."
          },
          {
            "n": 5,
            "title": "Test mode only",
            "body": "For a local rehearsal with a younger bin, enable Test Mode and choose Select one test bin. Export the TEST_ONLY_ BSX. Test projects permit read-only review, never sending drafts or ending originals. Turn Test Mode off for genuine eligible bins."
          },
          {
            "n": 6,
            "title": "Reconcile current stock",
            "body": "Count physical inventory and review sales since the Active Listings report was downloaded. Stop if a report is stale, a bin is incomplete or quantities cannot be explained."
          }
        ],
        "expected": "Only complete bins with approved eligibility and reconciled stock are selected.",
        "screens": [
          {
            "file": "screens/recycle-import.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Original recycle module after loading a fictional active-listings report. TRAIN01 includes both an old listing and a newer listing; TRAIN02 is younger.",
            "numbers": [
              1,
              2,
              3,
              4,
              5
            ]
          }
        ]
      },
      {
        "title": "Recycle: retrieve photos & verify BSX",
        "intro": "Photo retrieval is read-only and supports multiple complete bins in one batch.",
        "steps": [
          {
            "n": 1,
            "title": "Select complete bins",
            "body": "In Recycle Listings, select every complete bin you want to recycle. There is no fixed photo retrieval limit; bins younger than 365 days still require Test Mode. Keep the original report and the verification BSX for the same selection together."
          },
          {
            "n": 2,
            "title": "Connect to eBay",
            "body": "Review the Worker HTTPS URL and private connection key (may be prefilled if saved in New Listings). Enter authorized credentials. Use Remember only on trusted Chrome; Forget connection removes saved access."
          },
          {
            "n": 3,
            "title": "Retrieve photos",
            "body": "Click Retrieve photos for selected bins. Review the bin and listing counts in the confirmation. Keep the tab open as the tool retrieves two listings at a time, bin by bin. Successful staging replaces the previous photo set. This is read-only: no drafts or active listings change. Review Photos needing manual review; if retrying, select the entire intended batch. Current high-resolution retrieval prefers suitable original eBay photos and validates actual image dimensions. Resolve any photo below eBay's 500-pixel longest-side minimum rather than stretching or bypassing it."
          },
          {
            "n": 4,
            "title": "Review in BrickStore",
            "body": "Open the verification BSX in BrickStore. Verify part IDs, colors, condition, quantities, pack sizes, SKU and prices against original listings and physical counts. Save the corrected BSX."
          },
          {
            "n": 5,
            "title": "Return to New Listings",
            "body": "Click Open New Listings to import verified BSX, then Open BSX and choose the verified file. Review any proposed unique photo matches from the selected bins and accept only when correct."
          },
          {
            "n": 6,
            "title": "Resolve photo and source discrepancies",
            "body": "Ambiguous or missing matches remain unassigned; inspect and attach correct images manually. Maintain the source-to-draft linkage. Do not send TEST_ONLY projects; real eligible projects follow the normal draft workflow."
          }
        ],
        "expected": "The verified BSX and matching photos are reviewed; no original listing was changed.",
        "screens": [
          {
            "file": "screens/recycle-photos.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual updated HTML rendered in isolation, without live credentials or photo requests. 2: connection settings; 3: multi-bin retrieval button.",
            "numbers": [
              2,
              3
            ]
          }
        ]
      },
      {
        "title": "Recycle: review original listings",
        "intro": "Ending originals changes live inventory availability. The tool never automatically ends originals or publishes replacement drafts.",
        "steps": [
          {
            "n": 1,
            "title": "Audit the replacement batch",
            "body": "In New Listings expand Recycling replacement checklist. Download source-to-draft checklist CSV and retain it. Use Check original IDs against current Active Listings CSV to reconcile the source identities."
          },
          {
            "n": 2,
            "title": "Check replacement drafts first",
            "body": "In Seller Hub, verify every replacement draft, assigned photos and required business policies. Confirm the current inventory and sales since BSX preparation; resolve mismatches before attempting any end action."
          },
          {
            "n": 3,
            "title": "Run live original verification",
            "body": "Expand Review and end original eBay listings. Click Verify all originals to verify every eligible original across the staged bins, or select specific rows and click Verify selected. There is no fixed bin or listing cap; eBay API quotas still apply. Select all and Clear adjust selection. Read-only verification checks current seller, title, SKU, status and quantity."
          },
          {
            "n": 4,
            "title": "Read results and select carefully",
            "body": "Check available/selected/checked/blocked counts. Do not select an unresolved, already-ended or uncertain row. Resolve every blocked item before approving the selected batch; the tool does not allow unverified items to be ended. TEST_ONLY can verify but cannot end originals."
          },
          {
            "n": 5,
            "title": "Authorize the selected batch",
            "body": "Check both acknowledgments only after real draft and inventory checks. Type the exact displayed phrase: END [BIN] [COUNT] for one bin, or END [COUNT] ORIGINALS for multiple bins. For example, END 49 ORIGINALS. Click End selected originals on eBay; read and confirm the final irreversible action prompt."
          },
          {
            "n": 6,
            "title": "Reconcile every end",
            "body": "Keep the Listing Builder tab open and do not edit or switch projects. The tool re-verifies each original before a sequential end request, saves a local uncertainty checkpoint before sending, stops at the first unconfirmed result or storage failure, and preserves confirmed successes. Verify outcomes in Seller Hub and record them. Earlier successful ends cannot be undone by canceling the remainder."
          }
        ],
        "expected": "Every end result is reconciled in Seller Hub before replacement stock is published.",
        "screens": [
          {
            "file": "screens/listing-end-batch.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Earlier screenshot of original review and confirmation controls, for training only. The confirmation phrase now supports multiple bins. No original listing is linked or verified; End remains disabled.",
            "numbers": [
              1,
              3,
              4,
              5
            ]
          }
        ],
        "note": {
          "title": "Irreversible action",
          "body": "Do not retry an uncertain end. Consult Seller Hub and the administrator’s Worker audit before any further action. Do not publish replacement stock until approved reconciliation is complete."
        }
      },
      {
        "title": "Recycle: individual fallback & closeout",
        "intro": "Use individual fallback only for a genuine eligible project when the batch approach is not appropriate.",
        "steps": [
          {
            "n": 1,
            "title": "Select an original",
            "body": "Expand End ONE original eBay listing — individual fallback. Choose the actual original item, not a replacement draft. Click Check current eBay status and review the verified details."
          },
          {
            "n": 2,
            "title": "Confirm inventory and draft",
            "body": "Inspect the replacement draft in Seller Hub, including policies, and verify physical stock and any recent sales. Tick the two acknowledgments only when both are true."
          },
          {
            "n": 3,
            "title": "Authorize exactly one end",
            "body": "Type END followed by the displayed item number. Click End this ONE original listing on eBay and review the final confirmation. TEST_ONLY projects cannot perform this action."
          },
          {
            "n": 4,
            "title": "Handle uncertainty",
            "body": "If an end fails or times out, stop. Check the original’s actual Seller Hub status and ask the administrator to inspect audit records. Never repeat a batch that partially succeeded without reconciliation."
          },
          {
            "n": 5,
            "title": "Finish the recycling record",
            "body": "Retain original CSV, verified BSX, source-to-draft checklist, reports and project backup. Confirm the actual old listings are inactive, replacement quantities are correct, and obtain approval before publishing in Seller Hub."
          },
          {
            "n": 6,
            "title": "Prepare the next project",
            "body": "Export project + photos after recording final status. Only then use Clear Project or import the next batch. If Help is needed, open the built-in Help dialog and close it with Got it."
          }
        ],
        "expected": "The original-listing audit and project backup are retained before clearing the project.",
        "screens": [
          {
            "file": "screens/listing-end-single.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Original individual fallback controls exposed for training. No original selected or checked; End remains disabled.",
            "numbers": [
              1,
              2,
              3
            ]
          }
        ]
      }
    ],
    "prereq": "Authorized desktop Chrome profile, installed Management v1.0.102, BrickStore, approved BSX and original photos (or current eBay Active Listings report for recycling), Worker connection and Seller Hub access.",
    "overviewScreens": [
      {
        "file": "screens/r12-management-toolbar.png",
        "caption": "Current v1.0.102 navigation · browser capture of the actual extension toolbar, offline.",
        "numbers": []
      },
      {
        "file": "screens/r12-listings-r12.webp",
        "caption": "Current v1.0.102 module entry screen · browser capture from extension source without a connected store or live data.",
        "numbers": []
      }
    ]
  },
  {
    "slug": "bl-bo-label-creator",
    "title": "BL/BO Label Creator",
    "desc": "Create matching 3 × 2 inch order-identification labels for Brick Owl and BrickLink.",
    "count": 4,
    "chapters": [
      {
        "title": "Prepare the daily order batch",
        "intro": "These are order-identification labels for picking and packing, NOT postage labels. The printed label has a letter, order number and lot/piece totals. It does not include a buyer address.",
        "steps": [
          {
            "n": 1,
            "title": "Gather reports",
            "body": "Export the current paid orders and item-level details for the fulfillment batch. For Brick Owl, you need both the Orders CSV and Order Items CSV. For BrickLink, use the order CSV with order headers and item rows, not a summary alone."
          },
          {
            "n": 2,
            "title": "Use the same daily ZIP",
            "body": "Keep the identical source ZIP used in Order Picker v0.9.8. It may include the two BO reports, one BL report, and optional eBay report (1–4 recognized CSV files per ZIP). eBay orders do not receive labels."
          },
          {
            "n": 3,
            "title": "Check report scope",
            "body": "Confirm the reports cover the same orders, dates and intended fulfillment batch. Exclude canceled/refunded orders through the approved marketplace procedure. Do not manually alter order totals to force an import."
          },
          {
            "n": 4,
            "title": "Open the correct tool",
            "body": "Open Management v1.0.102 and select BL/BO Labels (printer icon). The module is BL/BO Order Label Creator."
          },
          {
            "n": 5,
            "title": "Import daily orders",
            "body": "Drag the ZIP into the drop area or click Choose files and select it. Alternatively select both Brick Owl CSVs, the BrickLink CSV, or all three. BrickLink alone is valid; either Brick Owl file alone is not."
          },
          {
            "n": 6,
            "title": "Wait for validation",
            "body": "The tool identifies report types by their headers, checks counts and bin remarks, then renders the labels. It processes locally in the browser; no marketplace calls or shipping purchases occur."
          }
        ],
        "expected": "The import validates; the preview shows all orders in the identical Picker batch.",
        "screens": [
          {
            "file": "screens/orders-import.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Empty import screen before any batch is loaded.",
            "numbers": [
              5,
              6
            ]
          }
        ]
      },
      {
        "title": "Review letters & label preview",
        "intro": "Keep the exact same batch in Order Picker and Label Creator; changing its contents can change the assigned letters.",
        "steps": [
          {
            "n": 1,
            "title": "Understand ordering",
            "body": "Brick Owl orders are first, sorted by Iso Order Time from oldest to newest; order ID breaks ties. BrickLink follows, sorted by Order Date (M/D/YYYY); original report order breaks ties."
          },
          {
            "n": 2,
            "title": "Check letter assignment",
            "body": "Letters run A through Z, then AA, AB and so on. For example, if two BO and one BL orders are present, the BO orders are A/B and BL is C. Letters are unique within that exact batch, not permanent order IDs."
          },
          {
            "n": 3,
            "title": "Read the preview",
            "body": "Each 3 × 2 preview contains the large letter on the left, numeric order ID on the upper right and Lots / Pieces at bottom right. Marketplace is indicated in the preview caption, not on the printed label."
          },
          {
            "n": 4,
            "title": "Reconcile summary",
            "body": "Compare the number of labels, aggregate lots and pieces, and individual order IDs against both marketplaces and Order Picker. Lots are line/group counts; pieces are physical ordered quantities."
          },
          {
            "n": 5,
            "title": "Handle mismatches",
            "body": "If a letter or count differs, do not print or pick. Verify matching source batch and Picker v0.9.8. Correct source exports and reimport the complete batch."
          },
          {
            "n": 6,
            "title": "Clear or replace",
            "body": "Click Clear to remove the preview and current in-memory batch. Import a new batch only after saving the current PDF and completing reconciliation."
          }
        ],
        "expected": "Each order ID, lot count, piece count and letter agrees with the source batch.",
        "screens": [
          {
            "file": "screens/orders-preview.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual labels produced by importing three fictional orders: BO A/B, BL C. No customer information.",
            "numbers": [
              2,
              3,
              4,
              6
            ]
          }
        ]
      },
      {
        "title": "Download, print & use labels",
        "intro": "Print order-identification labels on 3 × 2 inch stock. These do not pay for postage, submit tracking or mark shipments shipped.",
        "steps": [
          {
            "n": 1,
            "title": "Download PDF",
            "body": "Click Download PDF after successful review. Find the downloaded file in Chrome Downloads or Finder. Save it with the original batch in the approved fulfillment folder."
          },
          {
            "n": 2,
            "title": "Open the PDF",
            "body": "Use a PDF viewer and check that page count equals order count. Each page is exactly 216 × 144 points (3 × 2 inches), borderless, one label per order."
          },
          {
            "n": 3,
            "title": "Configure the printer",
            "body": "Select the printer loaded with 3 × 2 inch labels. Choose paper size 3 × 2 inches and Actual Size / 100%. Disable Fit, shrink to printable area, headers or margins if offered. Verify orientation in preview."
          },
          {
            "n": 4,
            "title": "Print one test page",
            "body": "Print a single page and inspect the letter, order ID and lot/piece text for clipping, alignment and readability. Adjust printer media settings, not the PDF scale."
          },
          {
            "n": 5,
            "title": "Print and match the batch",
            "body": "Print remaining pages. Match each label to the correct picking container/order using both letter and ID; compare marketplace caption or order data where required. Do not confuse these with 4 × 6 shipping labels."
          },
          {
            "n": 6,
            "title": "Reprint safely",
            "body": "If a label is damaged, reprint only the matching page from the original PDF. Avoid reimporting a changed batch and using old letters; destroy incorrect or duplicate identification labels."
          }
        ],
        "expected": "One legible 3 × 2 inch identification label per order is printed and matched.",
        "screens": [
          {
            "file": "screens/orders-download.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Download after reconciliation. One generated label per order.",
            "numbers": [
              1,
              5
            ]
          }
        ]
      },
      {
        "title": "File errors & troubleshooting",
        "intro": "An import failure must be corrected before labels are downloaded. The previous batch is cleared when a new import starts.",
        "steps": [
          {
            "n": 1,
            "title": "Missing Brick Owl report",
            "body": "Provide both Orders (Order Id, Total Lots, Total Quantity and Iso Order Time) and Order Items (Order Id, Ordered Quantity, Personal Note, Name). Make sure both files are for the same orders."
          },
          {
            "n": 2,
            "title": "BrickLink format error",
            "body": "The report requires Order ID, Order Date, Buyer, Total Lots, Total Items, Item Description, My Remarks, Qty, Item Number, Item Type and Inv ID. Retain the original order header and item rows."
          },
          {
            "n": 3,
            "title": "Duplicate/unrecognized files",
            "body": "Remove duplicate report types or unsupported CSVs from the ZIP. A recognized eBay report is ignored for labels. ZIPs with no recognized BL/BO orders, CRC errors or invalid CSV quoting must be corrected."
          },
          {
            "n": 4,
            "title": "Invalid totals, refunds or missing bins",
            "body": "Check affected orders on the actual marketplace. Missing bin notes/remarks, invalid counts, refunded items and mismatching totals stop validation. Resolve upstream; never invent bin IDs or quantities."
          },
          {
            "n": 5,
            "title": "Timestamp or date error",
            "body": "Re-export rather than guessing timestamps. Brick Owl requires valid ISO order time; BrickLink requires a valid month/day/year date. Keep source formatting intact."
          },
          {
            "n": 6,
            "title": "No download or wrong print size",
            "body": "Confirm the preview is populated and Download PDF enabled; check Chrome Downloads. If print size differs, select the correct 3 × 2 stock and 100% scaling. If still unresolved, stop and contact the administrator."
          }
        ],
        "expected": "The corrected complete batch imports and reconciles without errors.",
        "screens": [
          {
            "file": "screens/orders-error.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). A real validation error when the matching Brick Owl item report is absent.",
            "numbers": [
              1,
              6
            ]
          }
        ]
      }
    ],
    "prereq": "Installed Management v1.0.102, matching Order Picker v0.9.16 batch, 3 × 2 inch thermal stock and printer.",
    "overviewScreens": [
      {
        "file": "screens/r12-management-toolbar.png",
        "caption": "Current v1.0.102 navigation · browser capture of the actual extension toolbar, offline.",
        "numbers": []
      },
      {
        "file": "screens/r12-labels-r12.webp",
        "caption": "Current v1.0.102 module entry screen · browser capture from extension source without a connected store or live data.",
        "numbers": []
      }
    ]
  },
  {
    "slug": "shipping-center",
    "title": "BL/BO Shipping Center",
    "desc": "Import mixed orders, verify marketplace status, purchase multiple selected live postage labels in one authorized batch, print and confirm dispatch safely.",
    "count": 9,
    "chapters": [
      {
        "title": "Daily shipping checklist",
        "intro": "Use this workflow after picking the Brick Owl and BrickLink orders. The handbook is a reference; all actions take place in the desktop Management extension.",
        "steps": [
          {
            "n": 1,
            "title": "Open Management",
            "body": "Open the authorized Management extension and verify v1.0.102. Select Shipping (truck icon)."
          },
          {
            "n": 2,
            "title": "Confirm the operating mode",
            "body": "LIVE is selected when Shipping Center opens. Check the red LIVE — REAL POSTAGE badge to the right of the BL/BO Shipping Center title, inside Management. A purchase is a real charge. Select TEST only for an authorized practice session."
          },
          {
            "n": 3,
            "title": "Check connection settings",
            "body": "On first use, configure the shipping-specific key, sender address and packaging allowance using section 2. Do not use the separate eBay backend key."
          },
          {
            "n": 4,
            "title": "Import the daily files",
            "body": "Click Choose Files in Upload daily order ZIP or CSV files. Use the same unmodified daily archive used by the Order Picker and BL/BO Label Creator. Wait for saved-label and Brick Owl checks."
          },
          {
            "n": 5,
            "title": "Fetch BrickLink details",
            "body": "Click Fetch BrickLink details if enabled, review the read-only prompt and wait. Match order IDs, letters, lots and pieces to the pick labels. Resolve all holds."
          },
          {
            "n": 6,
            "title": "Review and quote",
            "body": "Check recipient address, complete packaged weight, dimensions and external postage history. Click Get Shippo live rates; review service and cost for each order."
          },
          {
            "n": 7,
            "title": "Purchase selected labels",
            "body": "Review every intended order and check Include in live-label batch individually, or click Select all quoted orders after reviewing them all. Review Selected LIVE rates (count and total), click the purchase button, confirm the summary and type PURCHASE LIVE POSTAGE once. Wait until the batch completes or stops."
          },
          {
            "n": 8,
            "title": "Print and confirm dispatch",
            "body": "Download saved labels to print the completed batch, verify each label and print at actual size, apply it to the matching parcel. Confirm Shipment separately for each order only when ready to dispatch; verify marketplace status, tracking and BrickLink Drive Thru."
          },
          {
            "n": 9,
            "title": "Close the batch",
            "body": "Download saved labels if needed, verify all orders are accounted for and resolve any held attempts. Never buy a replacement simply because a response is missing."
          }
        ],
        "expected": "All intended parcels have a saved paid label, matching tracking and verified marketplace shipment status; no unexplained holds.",
        "screens": [
          {
            "file": "screens/ship-start.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual integrated Management v1.0.71 interface after recovery of the completed November 30 batch. The numbered controls show where to select Shipping Center, check LIVE mode, open settings and import files. A new batch will have different counts and enabled controls. Customer records are excluded. Historical screenshot: purchase and selection controls are updated in v1.0.76; see section 6.",
            "numbers": [
              1,
              2,
              3,
              4
            ]
          }
        ]
      },
      {
        "title": "First use & connection settings",
        "intro": "The integrated tool uses the existing Shipping Center Worker, not the Management/eBay backend. Standalone site storage is separate from extension storage.",
        "steps": [
          {
            "n": 1,
            "title": "Enter private connection key",
            "body": "Click Connection & settings. Enter the private SHIPPING connection key supplied by the administrator. It is not a marketplace password or Shippo token."
          },
          {
            "n": 2,
            "title": "Remember the key (optional)",
            "body": "Check Remember private connection key on this browser only on an authorized private workstation. This stores the key unencrypted in this Chrome extension profile. Leave unchecked on a shared machine; the key lasts only until the page closes."
          },
          {
            "n": 3,
            "title": "Set packaging allowance",
            "body": "Enter an approved nonnegative allowance in ounces. The tool adds it to contents weight and rounds postage weight up, with a 4 oz minimum. Do not count packaging twice."
          },
          {
            "n": 4,
            "title": "Complete return address",
            "body": "Enter sender name, optional company, street, apartment/suite if needed, city, two-letter state, ZIP, US country, required sender phone (10 US digits, optional country code) and required valid sender email. Confirm all details with the administrator."
          },
          {
            "n": 5,
            "title": "Test connection",
            "body": "Click Test connection. In LIVE mode, look for the accepted Shippo token and configured BrickLink and Brick Owl credentials. This is not a purchase; configured credentials alone do not prove every marketplace request will succeed."
          },
          {
            "n": 6,
            "title": "Save settings",
            "body": "Click Save settings. Correct any validation error before proceeding. Changing settings clears old rate choices; if a batch is loaded, wait for saved-label verification."
          },
          {
            "n": 7,
            "title": "Forget a key",
            "body": "To remove a remembered key, open settings and click Forget saved connection key. Accept only if intended: the current batch is cleared, but the Worker ledger remains. Reconnect and reimport before doing more work."
          }
        ],
        "expected": "Connection is accepted, sender information is approved and settings are retained locally as intended.",
        "screens": [
          {
            "file": "screens/ship-settings.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual settings dialog, with no credentials or customer information. Historical screenshot: purchase and selection controls are updated in v1.0.76; see section 6.",
            "numbers": [
              1,
              2,
              3,
              4,
              5,
              6
            ]
          }
        ],
        "note": {
          "title": "Protect the connection key",
          "body": "Never paste the key in a public repository, the manual, a screenshot, a URL or chat. On a shared profile, forget it before leaving. Contact the administrator for Worker secrets or permissions."
        }
      },
      {
        "title": "Import daily order files",
        "intro": "The tool accepts a ZIP or CSV reports from the daily picking workflow. It ignores a recognized eBay report; eBay postage is handled separately.",
        "steps": [
          {
            "n": 1,
            "title": "Prepare the archive",
            "body": "Use the current daily ZIP or select the CSV files together: Brick Owl orders and order items exports, and BrickLink ordercsv.csv as applicable. Keep both Brick Owl files from the same export. Do not edit IDs or reorder a report to force lettering."
          },
          {
            "n": 2,
            "title": "Import files",
            "body": "Click Choose Files and select the archive; confirm the file picker. Wait for the tool to parse the reports, retrieve existing saved label records and check Brick Owl orders. A missing Unit column in Brick Owl exports is interpreted as grams."
          },
          {
            "n": 3,
            "title": "Retrieve BrickLink details",
            "body": "Click Fetch BrickLink details when enabled. Accept the read-only confirmation. The current marketplace address, contents weight and order status are retrieved; unsupported or mismatched data may be held."
          },
          {
            "n": 4,
            "title": "Reconcile the counts",
            "body": "BL / BO orders must match the daily pick manifest. Ready for rates, Already shipped (no saved label), Needs review / held and Paid labels saved account for all orders. Selected LIVE rates shows selected total only, not total spend."
          },
          {
            "n": 5,
            "title": "Match physical pick labels",
            "body": "Check each letter, marketplace, order number and lot/piece count. The shipping reference includes marketplace prefix, order number and letter. Brick Owl precedes BrickLink; do not rely on letter alone if files differ."
          },
          {
            "n": 6,
            "title": "Handle import errors",
            "body": "If import stops, check required reports, recognized CSV headers, duplicate reports and matching totals. Export fresh matching files if necessary. Do not remove orders or invent data to bypass a validation error."
          }
        ],
        "expected": "All intended BL/BO orders are imported; order references match physical picks; API checks and counts are understood.",
        "screens": [
          {
            "file": "screens/ship-start.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual integrated Management v1.0.71 upload area, shown after a completed batch. Use the original daily pick archive. New orders may enable rate and purchase controls. Historical screenshot: purchase and selection controls are updated in v1.0.76; see section 6.",
            "numbers": []
          }
        ]
      },
      {
        "title": "Review holds & existing shipments",
        "intro": "A paid label or an already shipped marketplace order must never be treated as a new shipping request.",
        "steps": [
          {
            "n": 1,
            "title": "Check Brick Owl orders",
            "body": "Automatic LIVE verification runs on import. Click Check Brick Owl orders to repeat the batch check, or Check Brick Owl order on an individual order. Review paid status, tracking, store ownership and lot/piece totals."
          },
          {
            "n": 2,
            "title": "Review BrickLink checks",
            "body": "Use Fetch BrickLink details for open orders. A missing address, unpaid order, tracked or shipped order, quantity mismatch or uncertain response requires review; do not override a hold by editing the CSV."
          },
          {
            "n": 3,
            "title": "Review saved labels",
            "body": "Refresh saved labels to reconcile ledger state. Orders with a saved label stay in Paid labels saved, even when the marketplace reports Shipped. Already shipped (no saved label) counts verified Brick Owl shipped orders without an app-saved label."
          },
          {
            "n": 4,
            "title": "Investigate external postage",
            "body": "Search the marketplace and Shippo history for any label bought elsewhere, including other apps. The local ledger does not guarantee detection of external unreported postage. Do not purchase if any existing postage or uncertainty remains."
          },
          {
            "n": 5,
            "title": "Escalate errors",
            "body": "Resolve 401 by checking the shipping private key, 403 by asking the administrator to verify marketplace API permissions, and unknown/held records by checking original marketplace and Shippo evidence. Never keep clicking purchase to recover."
          }
        ],
        "expected": "Only current paid, eligible, unshipped orders with no existing postage proceed. Saved and held records are handled separately.",
        "screens": []
      },
      {
        "title": "Address, parcel weight & rates",
        "intro": "Always weigh the complete parcel. The imported weight is the contents weight, not proof of final mailing weight.",
        "steps": [
          {
            "n": 1,
            "title": "Review shipping address",
            "body": "Compare each recipient name, company/reference, street, apartment, city, state, ZIP and country with the marketplace and physical order. Domestic US only. Resolve differences before quoting."
          },
          {
            "n": 2,
            "title": "Review contents weight",
            "body": "Brick Owl and BrickLink source weight is in grams; the tool converts to ounces. Enter the appropriate weight in Contents weight (oz), accounting for how packaging allowance is set. If using a measured complete parcel weight, ensure the resulting postage weight covers it without double-counting the allowance."
          },
          {
            "n": 3,
            "title": "Confirm weight",
            "body": "Check Confirm weight / source units after verifying the measurement. A changed weight clears the confirmation and old rate selection. Missing or unsupported units need manual review."
          },
          {
            "n": 4,
            "title": "Verify dimensions",
            "body": "Measure the actual outer length, width and height in inches. Defaults such as 9 × 6 × 2 are not a substitute for measurement."
          },
          {
            "n": 5,
            "title": "Review postage weight",
            "body": "The tool rounds up contents plus allowance to whole ounces, with a 4 oz minimum. Verify the displayed weight covers the complete parcel; do not understate it."
          },
          {
            "n": 6,
            "title": "Get live quotes",
            "body": "Click Get Shippo live rates and accept the read-only quote prompt. Eligible address and parcel data go to Shippo. Wait for the completion message; no postage is purchased."
          },
          {
            "n": 7,
            "title": "Review services",
            "body": "Check USPS Ground Advantage or Show other services. For USPS padded flat rate, use the official USPS padded flat rate envelope and check the corresponding packaging confirmation only if that is true. Changing parcel data requires new quotes."
          }
        ],
        "expected": "Each intended unshipped parcel has a valid service quote matching its actual shipping requirements.",
        "screens": [
          {
            "file": "screens/ship-rate.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Original interface with fictional package and quote. Callouts correspond to the address, weight and rate controls. Detail crop of the unchanged shipping controls; the former standalone header is omitted. The integrated LIVE/TEST badge is beside the Shipping Center title (section 1). Historical screenshot: purchase and selection controls are updated in v1.0.76; see section 6.",
            "numbers": [
              1,
              2,
              3,
              4,
              5,
              6
            ]
          }
        ]
      },
      {
        "title": "Purchase selected LIVE labels",
        "intro": "Select one or more eligible, reviewed orders. A single explicit authorization purchases each label sequentially using its own verified quote. The batch stops at the first failure; earlier paid labels remain saved.",
        "steps": [
          {
            "n": 1,
            "title": "Choose a shipping service",
            "body": "Select the desired rate radio button after checking carrier, service and price. For flat-rate service verify approved packaging."
          },
          {
            "n": 2,
            "title": "Select reviewed orders",
            "body": "Check Include in live-label batch on each intended order, or click Select all quoted orders after reviewing every eligible order. Clear selection deselects all orders. Already paid, held, unquoted and ineligible orders are excluded; confirm the count matches your intentions. Editing a service, parcel or address disarms its selection."
          },
          {
            "n": 3,
            "title": "Verify selected total",
            "body": "Review Selected LIVE rates: the count in parentheses and total postage cost. Verify each included card, including service cost, complete packaged weight, address and marketplace status. Verify no existing postage in Shippo or any other app."
          },
          {
            "n": 4,
            "title": "Initiate purchase",
            "body": "Click Purchase N live labels (N is the selected count). Review the quoted total and real postage confirmation. Cancel if any item is uncertain. For more than 12 selected orders the dialog lists the first 12; review every included card before authorizing."
          },
          {
            "n": 5,
            "title": "Authorize once",
            "body": "Type exactly PURCHASE LIVE POSTAGE once to authorize the entire displayed batch. Keep Management open; progress updates show the order being processed and saved-label totals. The Worker verifies each quote and marketplace status before purchasing. Do not repeat the purchase if slow."
          },
          {
            "n": 6,
            "title": "Verify paid labels or reconcile a stopped batch",
            "body": "Check Paid labels saved and the batch result. Each successful card shows PAID label saved, price, reference, tracking and Download this paid label. If any request fails, later orders are not attempted. Refresh saved labels, reconcile against Shippo and the marketplace, then obtain fresh rates and select only genuinely unpurchased orders. Never retry an uncertain purchase. Shipment confirmation remains separate."
          }
        ],
        "expected": "Each successfully processed order has a saved paid record and tracking; no saved order is eligible for another purchase. If the batch stops, previously saved labels remain downloadable and unattempted orders require fresh rates and selection.",
        "screens": [
          {
            "file": "screens/ship-purchase.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual v1.0.76 interface with fictional quotes and three selected orders; no real postage purchased. Callouts: 1 shipping service, 2 select all quoted orders, 3 selected count and total, 4 purchase selected labels.",
            "numbers": [
              1,
              2,
              3,
              4
            ]
          }
        ],
        "note": {
          "title": "Irreversible purchase",
          "body": "LIVE purchases cost real money. The Worker checks saved records and rejects expired quotes (30 minutes), changed marketplace details or unresolved attempts. If the batch stops, do not retry uncertain purchases. Check Shippo and marketplace status before reauthorizing any remaining order."
        }
      },
      {
        "title": "Download, print & confirm shipment",
        "intro": "Postage purchase and shipment confirmation are separate. Confirm shipment only after the correct parcel is ready for dispatch.",
        "steps": [
          {
            "n": 1,
            "title": "Download individual label",
            "body": "Click Download this paid label. Open the resulting 4 × 6 label file in your browser or print viewer. Verify the recipient, service, tracking and reference match the order and physical pick label."
          },
          {
            "n": 2,
            "title": "Print and apply",
            "body": "Select your 4 × 6 shipping-label printer, correct paper size, actual size / 100% scaling and one copy. Inspect barcode and address for clipping. Attach to the matching packed parcel; never apply the wrong label or a TEST label."
          },
          {
            "n": 3,
            "title": "Confirm Shipment",
            "body": "Once ready for dispatch, click Confirm Shipment on that order. Verify order ID and tracking in the prompt. Brick Owl submits tracking and marks Shipped; BrickLink also sends Drive Thru. These are real marketplace changes, not postage purchases."
          },
          {
            "n": 4,
            "title": "Authorize dispatch",
            "body": "Type exactly CONFIRM SHIPMENT and wait. Do not confirm until the physical parcel is ready. If the outcome is ambiguous, do not repeat the action."
          },
          {
            "n": 5,
            "title": "Check shipment read-only",
            "body": "Click Check Brick Owl shipment or Check BrickLink shipment to verify current marketplace state. Brick Owl should show Shipped and tracking verified; BrickLink should show SHIPPED, tracking verified and Drive Thru sent."
          },
          {
            "n": 6,
            "title": "Repeat for remaining orders",
            "body": "Return to section 6 for each remaining genuine unshipped order. Verify the correct reference every time. Check the actual marketplace if status conflicts."
          }
        ],
        "expected": "The parcel has the matching label, the marketplace shipment and tracking are verified, and BrickLink Drive Thru is verified where applicable.",
        "screens": [
          {
            "file": "screens/ship-confirm.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Original shipping interface with fictional paid label before dispatch. No real tracking or customer data. Detail crop of the unchanged shipping controls; the former standalone header is omitted. The integrated LIVE/TEST badge is beside the Shipping Center title (section 1). Historical screenshot: purchase and selection controls are updated in v1.0.76; see section 6.",
            "numbers": [
              1,
              3,
              5
            ]
          }
        ],
        "note": {
          "title": "Stop if confirmation is uncertain",
          "body": "Use the read-only check first. Do not purchase another label or resend a notification unless the exact permitted recovery action is available."
        }
      },
      {
        "title": "Batch completion & session recovery",
        "intro": "The same paid-label ledger is shared between standalone and integrated Shipping Center. The imported order list itself is kept in memory.",
        "steps": [
          {
            "n": 1,
            "title": "Reopen and reimport",
            "body": "If interrupted or after reopening Management, select Shipping Center, check LIVE, reconnect if needed, and reimport the same daily files. Wait for saved-label and Brick Owl checks."
          },
          {
            "n": 2,
            "title": "Check saved count",
            "body": "Confirm all previously paid labels are recovered. A saved label should show its original reference and tracking. Compare with your earlier record; do not assume a new purchase is needed."
          },
          {
            "n": 3,
            "title": "Review eligible orders",
            "body": "A fully completed batch with app-saved labels should show zero Ready for rates and all labels in Paid labels saved. Already shipped (no saved label) excludes orders that have saved labels. If any unexpected order is eligible, stop and investigate. After a stopped batch, verify the not-attempted count against the original selection, reconcile every held or uncertain request, obtain fresh rates and select only remaining genuinely unpurchased orders."
          },
          {
            "n": 4,
            "title": "Download saved labels",
            "body": "Click Download saved labels. Open the combined 4 × 6 label file(s), check page count and references; the tool splits batches into groups of up to 20. Reprint only the required labels. No new label request is made."
          },
          {
            "n": 5,
            "title": "Verify shipment status",
            "body": "Use Check Brick Owl shipment and Check BrickLink shipment on completed records if necessary. Check marketplaces directly if still uncertain. Do not click Confirm Shipment for completed orders."
          },
          {
            "n": 6,
            "title": "Finish the day",
            "body": "Compare order and label totals, file the permitted records securely, clear any outstanding holds with the administrator and close the tool. Do not operate standalone and integrated views concurrently."
          }
        ],
        "expected": "Saved paid labels and confirmations are retained; completed orders cannot be selected through normal UI for new postage.",
        "screens": [
          {
            "file": "screens/ship-recovery.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Original renderer showing a fictional recovered paid label. Detail crop of the unchanged shipping controls; the former standalone header is omitted. The integrated LIVE/TEST badge is beside the Shipping Center title (section 1). Historical screenshot: purchase and selection controls are updated in v1.0.76; see section 6.",
            "numbers": [
              2,
              3,
              4,
              5
            ]
          },
          {
            "file": "screens/ship-live-dashboard.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Actual integrated Management v1.0.71 recovery dashboard, November 30, cropped above all customer records. Four saved labels, zero eligible orders and no new postage. Historical screenshot: purchase and selection controls are updated in v1.0.76; see section 6.",
            "numbers": []
          }
        ]
      },
      {
        "title": "Troubleshooting, TEST mode & administrator",
        "intro": "Resolve uncertain transactions before any action that can charge money or notify a customer.",
        "steps": [
          {
            "n": 1,
            "title": "Import fails",
            "body": "Review both Brick Owl reports and the BrickLink export; ensure a valid current batch. A missing Brick Owl Unit field is allowed in this version. Unsupported explicit units require manual weight review. Stop if the archive contains unknown or duplicate CSV reports."
          },
          {
            "n": 2,
            "title": "Connection or rates fail",
            "body": "Verify the shipping key, required sender phone, sender email/address, Worker availability and authorized marketplace access. Refresh saved labels and check status. Do not change Worker permissions or tokens unless authorized."
          },
          {
            "n": 3,
            "title": "Purchase is held or outcome unknown",
            "body": "Use Refresh saved labels and, if shown, Check transaction status. Compare the transaction ID and Shippo/marketplace history with the order. For a known USPS missing-sender-phone rejection, save the corrected return phone in Connection & settings, then click Check transaction status. If Verify failure & release hold appears, independently verify in Shippo and the marketplace that no valid postage, label or tracking exists for the order. Click it and confirm; type RELEASE FAILED LIVE LABEL. The Worker rechecks the exact failed transaction. Only after the hold is released, fetch current order details, review the parcel and get fresh rates. Select and explicitly authorize postage. All other uncertain failures remain held. Never bypass the ledger."
          },
          {
            "n": 4,
            "title": "Shipment or Drive Thru incomplete",
            "body": "Use Check BrickLink shipment or Check Brick Owl shipment. If BrickLink specifically offers Resume Drive Thru after verifying tracking, SHIPPED and no email sent, use it only to send the remaining notification with explicit confirmation. Do not resend uncertain emails or replay tracking/status writes."
          },
          {
            "n": 5,
            "title": "Use TEST mode for authorized practice",
            "body": "Switch to TEST using the Mode selector. TEST labels are not valid postage; test and live records are separate. Test mode does not update marketplaces. Generate test labels only after reviewing the test prompt; never mail them."
          },
          {
            "n": 6,
            "title": "Recover a failed TEST transaction",
            "body": "Where offered, Verify failure & allow retry checks a failed TEST transaction with no label/tracking. Retrieve fresh test rates only after verified release. TEST recovery is separate from the narrow LIVE missing-sender-phone recovery described above."
          },
          {
            "n": 7,
            "title": "Return to LIVE",
            "body": "Select LIVE, review the mode-change prompt and wait for health/ledger verification. Rates must be refreshed; no postage is purchased just by switching modes."
          },
          {
            "n": 8,
            "title": "Administrator maintenance",
            "body": "Keep existing Shipping Worker, LABEL_LEDGER binding and secrets intact. Upgrade Management in the same unpacked extension folder; v1.0.76 requires Shipping Worker v1.0.15 deployed to the existing shipping Worker name with the existing configuration. Use the release ZIP, run npm install --ignore-scripts and npx wrangler deploy --keep-vars from its extracted root. Do not create a new Worker or change migrations, secrets, bindings or the ledger. Verify the new version via Test connection. Separate shipping ADMIN_KEY, Shippo live/test tokens, live enable flag, BrickLink credentials and Brick Owl Orders permission stay on the Worker. Escalate ambiguous ledger records; never reset the ledger."
          }
        ],
        "expected": "The issue is resolved or held safely for review; no duplicate charge or notification is made.",
        "screens": [],
        "note": {
          "title": "No automatic retries",
          "body": "Do not repeatedly click a purchase or shipment button when the outcome is unknown. Read-only verification and administrator reconciliation come first."
        },
        "capturePending": "New sender-phone and LIVE hold-release screenshots can be captured after live verification; existing screenshots may show earlier labels. Additional examples of TEST prompts and external print dialogs can be captured during future authorized training. No new live transactions were created for these examples."
      }
    ],
    "prereq": "Management v1.0.102; authorized Shipping Center private key and configured Worker; daily order files; picked and packed parcels; scale, ruler, 4 × 6 thermal printer and internet access.",
    "overviewScreens": [
      {
        "file": "screens/r12-management-toolbar.png",
        "caption": "Current v1.0.102 navigation · browser capture of the actual extension toolbar, offline.",
        "numbers": []
      },
      {
        "file": "screens/r12-shipping-r12.webp",
        "caption": "Current v1.0.102 module entry screen · browser capture from extension source without a connected store or live data.",
        "numbers": []
      }
    ]
  },
  {
    "slug": "bin-label-tool",
    "title": "Bin Label Tool",
    "desc": "Generate borderless storage-location labels with Code 128 barcodes.",
    "count": 4,
    "chapters": [
      {
        "title": "Choose the label layout",
        "intro": "A bin ID is the exact storage-location identifier used in the store’s inventory records, not a product part number or order ID.",
        "steps": [
          {
            "n": 1,
            "title": "Open Management",
            "body": "Open Management v1.0.102 and select Bins (archive icon). No marketplace connection is required."
          },
          {
            "n": 2,
            "title": "Choose Standard · 3 × 2",
            "body": "Use Standard for a full-size bin label: ID above the barcode, one bin per 3 × 2 inch page."
          },
          {
            "n": 3,
            "title": "Choose Split · two 3 × 1",
            "body": "Use Split for smaller bins. Each page contains two horizontal 3 × 1 inch labels, ID on the left third and barcode to the right. Cut horizontally at the midpoint after printing."
          },
          {
            "n": 4,
            "title": "Enter exact bin IDs",
            "body": "In Bin IDs (one per line), type or paste one location per line. Leading zeros are preserved. Outer whitespace is trimmed and blank lines ignored. Use printable ASCII characters."
          },
          {
            "n": 5,
            "title": "Review automatic preview",
            "body": "The preview regenerates as you type or switch layout. Compare IDs with the actual bin naming system. Repeated IDs print repeated labels (warning); remove accidental repeats."
          },
          {
            "n": 6,
            "title": "Clear the list if needed",
            "body": "Click Clear to empty the IDs and preview. The range entry boxes may still contain earlier values; inspect them before generating more labels."
          }
        ],
        "expected": "The layout, exact ID list and preview agree with the approved bin records.",
        "screens": [
          {
            "file": "screens/bin-standard.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Standard layout with fictional bin IDs. The original module generated these barcodes locally.",
            "numbers": [
              2,
              3,
              4,
              5,
              6
            ]
          },
          {
            "file": "screens/bin-split.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Split layout: two smaller labels per sheet, with an empty half on the odd last page.",
            "numbers": [
              3,
              5
            ]
          }
        ]
      },
      {
        "title": "Generate sequential ranges",
        "intro": "Generate a range appends a set of IDs to the current list. It does not replace it or change stock records.",
        "steps": [
          {
            "n": 1,
            "title": "Enter Prefix",
            "body": "Type the exact common prefix, if any, such as ML. The tool trims surrounding whitespace; leave blank for numeric-only IDs."
          },
          {
            "n": 2,
            "title": "Enter First and Last",
            "body": "Use increasing whole-number strings, for example First 001 and Last 005. The first number’s length controls zero padding. Do not include the prefix in First or Last."
          },
          {
            "n": 3,
            "title": "Add range to list",
            "body": "Click Add range to list. The example produces ML001, ML002, ML003, ML004 and ML005. Check the confirmation count and resulting list."
          },
          {
            "n": 4,
            "title": "Combine manual and generated IDs",
            "body": "Append more ranges or edit the list directly. Check duplicates, unintended gaps and exact case. A maximum of 1,000 IDs is allowed per batch."
          },
          {
            "n": 5,
            "title": "Confirm preview and count",
            "body": "The summary lists bin-label count and PDF page count. Standard uses one page per ID; Split uses two IDs per page, leaving the bottom half blank if an odd count."
          },
          {
            "n": 6,
            "title": "Check long IDs",
            "body": "A long ID can fail legibility or barcode sizing checks. Shorten only with an approved inventory naming decision; otherwise switch to Standard if Split is too narrow. Do not truncate existing bin IDs just to make them fit."
          }
        ],
        "expected": "The generated range contains the correct number of IDs and preserves leading zeros.",
        "screens": [
          {
            "file": "screens/bin-range.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). The real Add range action generated ML001–ML005 in this training session.",
            "numbers": [
              1,
              2,
              3,
              4,
              5
            ]
          }
        ]
      },
      {
        "title": "Download, print & apply",
        "intro": "Both layouts use 3 × 2 inch PDF pages with no border or cut lines. Barcode data encodes the exact bin ID.",
        "steps": [
          {
            "n": 1,
            "title": "Review output",
            "body": "Check ID count, selected layout, and visible previews. Only the first 60 pages may be previewed for large batches; the PDF includes all pages."
          },
          {
            "n": 2,
            "title": "Download PDF",
            "body": "Click Download PDF. Locate RC-BRICK-SHOP-Bin-Labels-full.pdf or RC-BRICK-SHOP-Bin-Labels-half.pdf in Downloads. Save a named copy with the approved bin list."
          },
          {
            "n": 3,
            "title": "Set printer media",
            "body": "Open the PDF, choose the 3 × 2 thermal printer, set stock to 3 × 2 inches, Actual Size / 100%, and check orientation. Disable fit-to-page or automatic scaling."
          },
          {
            "n": 4,
            "title": "Print and scan one sample",
            "body": "Check text and barcode are sharp, not clipped or stretched. Scan the barcode and confirm the exact ID including any leading zeros against the inventory record."
          },
          {
            "n": 5,
            "title": "Cut split labels",
            "body": "If Split was selected, cut each printed label horizontally at its 1-inch midpoint. There is no printed cut line. Do not cut the barcode or leave fragments from an odd final blank half."
          },
          {
            "n": 6,
            "title": "Apply and verify",
            "body": "Place the correct label on each corresponding bin; remove obsolete labels if authorized. Scan each new label or a controlled sample and reconcile the exact ID. Reprint from the original PDF if a label is damaged."
          }
        ],
        "expected": "Labels are printed at 100%, scanned and applied to the correct locations.",
        "screens": [
          {
            "file": "screens/bin-download.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Check the preview count and download the generated label file; this does not print by itself.",
            "numbers": [
              1,
              2
            ]
          }
        ]
      },
      {
        "title": "Troubleshooting & quality checks",
        "intro": "This module generates Code 128 barcodes locally. It does not create, rename or relocate inventory bins in any marketplace.",
        "steps": [
          {
            "n": 1,
            "title": "No preview or disabled download",
            "body": "Enter at least one nonblank bin ID and select a layout. Read the validation status. Correct the specific reported problem before downloading."
          },
          {
            "n": 2,
            "title": "Invalid ID or range",
            "body": "Use printable ASCII IDs and a valid increasing numeric range. First/Last must be safe whole numbers. Split a batch exceeding 1,000 IDs into smaller groups."
          },
          {
            "n": 3,
            "title": "Barcode too long",
            "body": "If a barcode is not reliably sized in the chosen layout, switch to Standard and check again. Do not change an inventory ID without approval. Scan test output before applying it."
          },
          {
            "n": 4,
            "title": "Wrong number of labels",
            "body": "Check duplicates, blank lines, the layout and odd-count warning. A split page is not two full 3 × 2 labels; it is two 3 × 1 labels on one sheet."
          },
          {
            "n": 5,
            "title": "Printer or scanner problem",
            "body": "Check the correct paper size and 100% scale. Clean/align the printer as appropriate, inspect barcodes and test a known-good label. If a scanned value differs, do not apply the label."
          },
          {
            "n": 6,
            "title": "Keep the reference",
            "body": "Retain approved bin IDs and PDFs in the controlled location. If a new physical label is needed, generate the exact existing ID rather than creating an unapproved new location."
          }
        ],
        "expected": "The validation status is clear and a test scan returns the exact approved ID.",
        "screens": [
          {
            "file": "screens/bin-duplicate.webp",
            "caption": "Earlier training capture (before icon-first redesign; control placement or wording may differ). Duplicate IDs warning shown by the original tool. Repeated IDs would print repeated labels.",
            "numbers": [
              1,
              4
            ]
          }
        ]
      }
    ],
    "prereq": "Installed Management v1.0.102, approved bin IDs, 3 × 2 inch thermal stock, printer and barcode scanner.",
    "overviewScreens": [
      {
        "file": "screens/r12-management-toolbar.png",
        "caption": "Current v1.0.102 navigation · browser capture of the actual extension toolbar, offline.",
        "numbers": []
      },
      {
        "file": "screens/r12-bins-r12.webp",
        "caption": "Current v1.0.102 module entry screen · browser capture from extension source without a connected store or live data.",
        "numbers": []
      }
    ]
  },
  {
    "slug": "research",
    "title": "Research Tool",
    "version": "1.0.6",
    "icon": "icons/research-192.png",
    "group": "mobile",
    "desc": "Evaluate LEGO sets using BrickLink new-condition six-month sold prices and six neutral financial metrics. Make case-by-case purchase and quantity decisions across eBay, BrickLink and Brick Owl yourself.",
    "prereq": "Research Tool Home Screen app or authorized hosted URL; internet, administrator-configured BrickLink connection, LEGO set number and actual purchase price before tax. iPhone portrait and iPad mini landscape are supported.",
    "count": 4,
    "chapters": [
      {
        "title": "Open and research a set",
        "intro": "Use the standalone Research Tool to assess a set before buying inventory.",
        "steps": [
          {
            "n": 1,
            "title": "Open Research Tool",
            "body": "Tap the separate Research Tool icon on the Home Screen. On an iPad mini use landscape; on an iPhone use portrait. If not installed, ask the administrator for the existing hosted URL and open it in Safari; use Share → Add to Home Screen."
          },
          {
            "n": 2,
            "title": "Enter LEGO set number",
            "body": "Replace the example set number with the set printed on the box. Include the variant suffix if known; a number without a hyphen is looked up as variant -1."
          },
          {
            "n": 3,
            "title": "Enter price before tax",
            "body": "Type the actual per-set purchase price before tax, without a dollar sign. Include the store discount in that price. The app applies its fixed 7% sales tax. Do not leave the price blank; a blank can be interpreted as zero."
          },
          {
            "n": 4,
            "title": "Tap Research",
            "body": "Wait for BrickLink inventory and price lookups. The button is disabled while research runs; progress shows the lots checked."
          },
          {
            "n": 5,
            "title": "Check set identity",
            "body": "Confirm set number, name and release year in Set Details match the physical set. If not, correct the input and repeat the search."
          }
        ],
        "expected": "Research complete; correct set identity and six financial metrics visible. There is no automatic purchase recommendation.",
        "screens": [],
        "capturePending": "New v1.0.6 device screenshots are pending. The current control illustration is available in the overview and metric section."
      },
      {
        "title": "Read the six acquisition metrics",
        "intro": "All currency figures are USD. Sellable units are derived from the selected BrickLink inventory; they are not necessarily the piece count printed on the LEGO box.",
        "steps": [
          {
            "n": 1,
            "title": "Purchase Price and With 7% Tax",
            "body": "Confirm purchase price matches the retailer. With 7% Tax is purchase price × 1.07; it represents the acquisition cost per set."
          },
          {
            "n": 2,
            "title": "Cost / BL Unit",
            "body": "Read the exact four-decimal cost below the rounded headline. This is after-tax acquisition cost divided by BrickLink sellable inventory units."
          },
          {
            "n": 3,
            "title": "BL 6-mo Part-Out",
            "body": "This is the summed new-condition six-month sold valuation for successfully priced inventory lots. It is an estimate of sales value, not a guaranteed payout."
          },
          {
            "n": 4,
            "title": "Gross Spread",
            "body": "Part-out value minus after-tax purchase price. The percentage compares this spread with acquisition cost; it is not net margin."
          },
          {
            "n": 5,
            "title": "Part-Out / Cost",
            "body": "Divide estimated part-out value by after-tax acquisition cost. The multiplier and percentage are shown together: 0.95× is approximately 95% of cost. Fees, postage, handling and selling time are not deducted. Zero acquisition cost displays no ratio."
          },
          {
            "n": 6,
            "title": "Check coverage",
            "body": "If Pricing incomplete appears, check the valued lots and percentage. Missing lots are excluded from the displayed value; do not treat it as a full inventory valuation."
          }
        ],
        "expected": "You can explain all six metrics and the completeness of the valuation.",
        "screens": [
          {
            "file": "screens/r12-research-controls.svg",
            "caption": "Current v1.0.6 control and metric reference · source-derived illustration, not a device screenshot. Example data only.",
            "numbers": []
          }
        ]
      },
      {
        "title": "Make your own acquisition decision",
        "intro": "v1.0.6 removes the color-coded BUY/PASS and BUY QUANTITY recommendations. The six neutral metrics support case-by-case decisions across the three marketplaces.",
        "steps": [
          {
            "n": 1,
            "title": "Start with part-out / cost",
            "body": "Read the multiplier and percentage of after-tax cost. For example, 2.00× means 200% of cost, not 200% net profit."
          },
          {
            "n": 2,
            "title": "Consider all three marketplaces",
            "body": "The displayed valuation uses BrickLink six-month sold data. It is not a combined eBay, BrickLink and Brick Owl sales forecast. Consider your own inventory, demand, fees, shipping, handling and selling time."
          },
          {
            "n": 3,
            "title": "Choose the purchase quantity yourself",
            "body": "There is no automatic acquisition rating, threshold or buy-quantity matrix. Confirm coverage, actual price and available budget before choosing whether and how many sets to purchase."
          },
          {
            "n": 4,
            "title": "Research another price or set",
            "body": "Change the input and tap Research again. Do not rely on an old result after changing a field."
          }
        ],
        "expected": "You make an independent purchasing decision with all six metrics and the known valuation limitations.",
        "screens": [],
        "note": {
          "title": "Valuation is not net profit",
          "body": "Part-out value and gross spread exclude marketplace fees, postage and other selling expenses."
        },
        "checklistRevision": "r12"
      },
      {
        "title": "Updates, connectivity and troubleshooting",
        "intro": "Research requires the hosted server and BrickLink. The manual itself does not run research.",
        "steps": [
          {
            "n": 1,
            "title": "Check installed version",
            "body": "Expand the information/version disclosure below the research controls. Verify v1.0.6. iPad landscape displays a three-column metric grid; iPhone portrait uses two columns. Scroll within the result pane when needed."
          },
          {
            "n": 2,
            "title": "Check for an update",
            "body": "Tap the refresh/check control inside the version disclosure. If an update is available, tap Update now to reload and verify the displayed version."
          },
          {
            "n": 3,
            "title": "Handle a stalled search",
            "body": "The progress message may indicate BrickLink is still being checked. Wait for the active request to finish; do not repeatedly launch it."
          },
          {
            "n": 4,
            "title": "Handle errors",
            "body": "Check internet access and set number. If the error persists or credentials are unavailable, send the error text to the administrator. Do not expose API credentials in screenshots."
          },
          {
            "n": 5,
            "title": "Incomplete pricing",
            "body": "If lots are missing, retry later if appropriate. Do not substitute invented valuations."
          },
          {
            "n": 6,
            "title": "Administrator update",
            "body": "Commit the verified release to the existing Research repository and verify the Render deployment. Preserve the hosted URL and environment secrets."
          }
        ],
        "expected": "The intended version is loaded and either a successful research result or a clear error is available.",
        "screens": [],
        "capturePending": "New v1.0.6 update-disclosure device screenshot is pending."
      }
    ],
    "overviewScreens": [
      {
        "file": "screens/r12-research-controls.svg",
        "caption": "Current v1.0.6 control and metric reference · source-derived illustration, not a device screenshot. Example data only.",
        "numbers": []
      }
    ]
  },
  {
    "slug": "order-picker",
    "title": "Order Picker & Packer",
    "version": "0.9.16",
    "icon": "icons/order-picker-clean-192.png",
    "group": "mobile",
    "desc": "Pick inventory by storage bin and pack verified packages for eBay, Brick Owl and BrickLink. This is a separate mobile PWA; labels and postage are handled by Management.",
    "prereq": "Authorized Order Picker Home Screen app or hosted URL, today’s original marketplace order reports, labeled storage bins, prepared BL/BO order labels and correct shipping labels before final packing. Use the same daily ZIP on the same device throughout the session.",
    "count": 6,
    "chapters": [
      {
        "title": "Prepare the daily batch",
        "intro": "Prepare one consistent set of order reports before picking. The Order Picker does not download marketplace orders or buy labels.",
        "steps": [
          {
            "n": 1,
            "title": "Download eBay report",
            "body": "Export the Paid & Shipped CSV for the appropriate unfulfilled physical-picking batch. Use the same date selection as your normal eBay label workflow; exclude orders already physically fulfilled."
          },
          {
            "n": 2,
            "title": "Download Brick Owl reports",
            "body": "Export both brickowl_orders.csv and brickowl_orderitems.csv for the same paid/unshipped orders. They must be paired; preserve original headers and lot quantities."
          },
          {
            "n": 3,
            "title": "Download BrickLink report",
            "body": "Export ordercsv.csv for the intended paid/unshipped orders, including order headers followed by item rows. My Remarks must contain the storage bin."
          },
          {
            "n": 4,
            "title": "Create daily ZIP",
            "body": "Place the supported CSVs in a folder and compress it. A ZIP can contain one to four supported reports, with no duplicate report type. A single eBay or BrickLink CSV is also supported; Brick Owl requires both reports inside a ZIP."
          },
          {
            "n": 5,
            "title": "Prepare pick labels",
            "body": "Use Management → BL/BO Label Creator with the identical daily source files. Print and sort the lettered labels; do not independently reorder the reports."
          },
          {
            "n": 6,
            "title": "Keep the same archive",
            "body": "Store the ZIP in Files or a location accessible from your iPhone/iPad. Do not rename or edit it midway through picking. Retain it for recovery."
          }
        ],
        "expected": "One complete daily archive and matching pick labels, ready to import.",
        "screens": []
      },
      {
        "title": "Open, import and verify totals",
        "intro": "Use the separate Order Picker app; the manual has no operational controls.",
        "steps": [
          {
            "n": 1,
            "title": "Open Order Picker",
            "body": "Tap its Home Screen icon. If not installed, open the administrator-provided hosted URL in Safari and use Share → Add to Home Screen. The tablet sidebar is optimized for landscape; phone controls stack in portrait."
          },
          {
            "n": 2,
            "title": "Upload the daily batch",
            "body": "Tap the folder icon labeled ZIP / CSV and select today's file in Files. You may instead select a supported single eBay or BrickLink CSV."
          },
          {
            "n": 3,
            "title": "Verify session totals",
            "body": "Expand Session details (eye icon) to read the filename and session totals. Compare marketplace counts, packages, lines and pieces with your exports and prepared labels."
          },
          {
            "n": 4,
            "title": "Resolve import errors",
            "body": "Stop on duplicate/unknown CSVs, missing bins, malformed dates, refunded quantities or mismatched BrickLink/Brick Owl totals. Obtain corrected exports rather than guessing."
          },
          {
            "n": 5,
            "title": "Understand grouping",
            "body": "Rows are sorted by storage bin and item title, not by order date. eBay packages group by matching tracking number; when absent, by order ID. Brick Owl and BrickLink each remain separate by marketplace and order ID."
          }
        ],
        "expected": "The batch is loaded, PICK is available and counts match the source reports.",
        "screens": [
          {
            "file": "screens/picker-import.webp",
            "caption": "Earlier v0.9.8 training interface (before icon-first redesign; current control placement may differ) with fictional orders; external part images blocked in the training capture. Imported mixed batch.",
            "numbers": [
              2,
              3,
              5
            ]
          }
        ]
      },
      {
        "title": "Pick parts by bin and quantity",
        "intro": "Work through the sorted bin groups and physically separate items by order.",
        "steps": [
          {
            "n": 1,
            "title": "Select PICK",
            "body": "Pick is the initial mode. The list icon shows all items, the empty circle shows unpicked items, and the checked circle shows picked items. Filters do not change overall completion totals."
          },
          {
            "n": 2,
            "title": "Locate storage bin",
            "body": "Read the group heading (for example A01). Go to that physical inventory bin. Do not confuse the storage bin heading with the orange order letter."
          },
          {
            "n": 3,
            "title": "Identify the order and marketplace",
            "body": "Read the vertical marketplace tag and the order/lot details. Brick Owl letters start at A in oldest-first order using Iso Order Time (ties by order ID). BrickLink follows, ordered by date with report order as tie-breaker. Letters continue AA after Z; eBay has no letter."
          },
          {
            "n": 4,
            "title": "Pick the physical quantity",
            "body": "Follow PICK N, not the number of listing units. For eBay, listing units × title QTY gives physical pieces; Brick Owl Ordered Quantity and BrickLink Qty are physical pieces. Verify item identity, color and quantity physically."
          },
          {
            "n": 5,
            "title": "Use part images if present",
            "body": "Tap the thumbnail to enlarge it without marking the item picked. Close with ×. Images may be absent for unsupported parts/colors or poor connectivity; verify the actual item rather than guessing."
          },
          {
            "n": 6,
            "title": "Mark picked",
            "body": "Only after placing the correct pieces into the correct order container, tap the item card. It becomes PICKED. Tap again to undo if necessary."
          },
          {
            "n": 7,
            "title": "Repeat for every row",
            "body": "Continue bin by bin until every line is marked picked. The PACK button stays disabled until the entire batch is picked."
          }
        ],
        "expected": "All items are physically picked and correctly separated, with accurate session progress.",
        "screens": [
          {
            "file": "screens/r12-picker-controls.svg",
            "caption": "Current v0.9.16 control reference · source-derived illustration, not a device screenshot.",
            "numbers": []
          },
          {
            "file": "screens/picker-pick.webp",
            "caption": "Earlier v0.9.8 training interface (before icon-first redesign; current control placement may differ) with fictional orders; external part images blocked in the training capture. Picking workspace.",
            "numbers": [
              1,
              2,
              3,
              4,
              5,
              6,
              7
            ]
          }
        ]
      },
      {
        "title": "Track lettered order completion",
        "intro": "The order tracker monitors all Brick Owl and BrickLink lots in the batch, even when the list is filtered.",
        "steps": [
          {
            "n": 1,
            "title": "Read the tracker",
            "body": "Gray means not started; orange means some lots picked; green READY means all lots for that letter are picked. The count is lots, not pieces."
          },
          {
            "n": 2,
            "title": "Watch for completion",
            "body": "When the last lot of a lettered order is picked, an eight-second notification appears. It can be dismissed with ×. No sound is enabled."
          },
          {
            "n": 3,
            "title": "Bag the correct order",
            "body": "Match the letter and marketplace/order number to your printed pick label, then bag the order for packing. READY does not mean packed or shipped."
          },
          {
            "n": 4,
            "title": "Correct mistakes",
            "body": "Undo a picked row by tapping it again. The tracker updates automatically. Confirm the physical contents as well."
          },
          {
            "n": 5,
            "title": "Finish the entire batch",
            "body": "You can bag completed lettered orders as you go, but the PACK workflow becomes available only when all rows in the full batch are picked."
          }
        ],
        "expected": "Ready orders are separated correctly, and every lot is picked before PACK mode.",
        "screens": [
          {
            "file": "screens/picker-completion.webp",
            "caption": "Earlier v0.9.8 training interface (before icon-first redesign; current control placement may differ) with fictional orders; external part images blocked in the training capture. Completion notification and tracker.",
            "numbers": [
              1,
              2
            ]
          }
        ]
      },
      {
        "title": "Pack and verify shipping labels",
        "intro": "Use the separate packing view to verify each physical shipment before marking it packed.",
        "steps": [
          {
            "n": 1,
            "title": "Enter PACK",
            "body": "After all lines are picked, tap PACK or START PACKING. The app opens the first unpacked package."
          },
          {
            "n": 2,
            "title": "Check package identity",
            "body": "Read package number, marketplace, buyer and order number. For a combined eBay shipment verify every listed order and the shared tracking number; without tracking it is kept separate by order."
          },
          {
            "n": 3,
            "title": "Verify contents",
            "body": "Check every listed item, bin and piece quantity. Compare the total lines and physical pieces to what is in the package."
          },
          {
            "n": 4,
            "title": "Match the shipping label",
            "body": "For eBay compare tracking on the label; for Brick Owl or BrickLink compare the marketplace order number and letter to the label/reference. If tracking is missing or identity differs, stop and resolve it. BL/BO postage is purchased through Management Shipping Center, not this app."
          },
          {
            "n": 5,
            "title": "Mark package packed",
            "body": "Once contents and correct label are physically verified, tap MARK PACKAGE PACKED. The app advances to the next package when available."
          },
          {
            "n": 6,
            "title": "Navigate and correct",
            "body": "Use PREVIOUS and NEXT to inspect packages. Tap the packed button again to undo a mistaken mark. Do not mark an unverified package."
          },
          {
            "n": 7,
            "title": "Complete and dispatch",
            "body": "Confirm every package is packed. For BL/BO use Management to confirm marketplace shipment when ready for dispatch. Local packed status does not submit tracking or change marketplace status."
          }
        ],
        "expected": "All packages marked packed, with labels physically matched and any required marketplace confirmations handled separately.",
        "screens": [
          {
            "file": "screens/picker-pack.webp",
            "caption": "Earlier v0.9.8 training interface (before icon-first redesign; current control placement may differ) with fictional orders; external part images blocked in the training capture. Packing a Brick Owl order.",
            "numbers": [
              1,
              2,
              3,
              4,
              5,
              6
            ]
          }
        ]
      },
      {
        "title": "Resume, reset and troubleshoot",
        "intro": "Picking and packing status is local to the app/device; it is not synchronized to Management or the marketplaces.",
        "steps": [
          {
            "n": 1,
            "title": "Resume an interrupted session",
            "body": "Reopen the Order Picker and upload the same unmodified file. Progress is keyed to filename and file size; a renamed or changed file may not recover the same session. On reimport the app returns to PICK."
          },
          {
            "n": 2,
            "title": "Verify restored progress",
            "body": "Compare the restored picked rows and physical bags. If all rows are picked, use PACK to resume at the first unpacked package. Inspect before marking anything further."
          },
          {
            "n": 3,
            "title": "Reset only when necessary",
            "body": "Use Reset (refresh icon) only after reconciling physical work. Confirming clears both picked and packed status for that file."
          },
          {
            "n": 4,
            "title": "Handle missing photos",
            "body": "A missing image does not stop picking. Check title, item ID, color and physical storage bin; resolve ambiguities before proceeding."
          },
          {
            "n": 5,
            "title": "Update the app",
            "body": "Finish active batches before updating. Keep the same hosted URL and refresh/reopen so the service worker updates. This guide covers v0.9.16; verify the visible display version."
          },
          {
            "n": 6,
            "title": "Protect local data",
            "body": "Do not clear site data, uninstall the PWA or switch devices mid-batch unless willing to reconstruct progress. Never post buyer or tracking information in a public troubleshooting screenshot."
          }
        ],
        "expected": "Progress is restored or deliberately reset with physical inventory reconciled.",
        "screens": [
          {
            "file": "screens/picker-resume.webp",
            "caption": "Earlier v0.9.8 training interface (before icon-first redesign; current control placement may differ) with fictional orders; external part images blocked in the training capture. iPhone portrait view after restoring the same training file.",
            "numbers": []
          }
        ]
      }
    ],
    "overviewScreens": [
      {
        "file": "screens/r12-picker-controls.svg",
        "caption": "Current v0.9.16 control reference · source-derived illustration, not a device screenshot.",
        "numbers": []
      }
    ]
  }
];
