# Changelog — ICTD Daily Check Report

## v5.1 — 2026-12-07 — Arabic interface (عربي) and dark mode
### Arabic
- **عربي / English** button in the header. It switches the whole interface to Arabic with a right-to-left layout:
  - menus, labels, hints, placeholders and tooltips
  - dropdown labels (statuses, reasons, phone statuses, roles)
  - dashboard tiles and detail lists, the Daily Report, the Users & Permissions panel
  - pop-up notices and confirmation messages
  - dates (weekdays and months)
- Switching translates the page **in place**, so a half-filled form isn't lost, and switching back restores the English exactly.
- **Data is unchanged:** service names, notes and people's names stay as typed, and the values saved to the Sheet stay in English (e.g. `Critical`, `Late`, `Not charging`). Reports, the 08:15 e-mail and history work the same in both languages.
- E-mails, URLs and the account chip stay left-to-right inside the Arabic layout.
- The choice is remembered in this browser.
### Dark mode
- **🌙 / ☀️** button in the header. The first visit follows the computer's own light/dark setting; after that the choice is remembered.
- Full dark palette for cards, fields, tables, dashboard, report, users panel, banners and status colours, checked for readable contrast.
- The saved theme applies before the page draws, so there is no white flash.
- **Printing always uses the light version.**
### Code
- New `src/i18n.js` (Arabic dictionary, patterns for dynamic text, live translation, theme). The build joins `src/AppScript.js` + `src/i18n.js` into `AppScript.html`.

## v5.0 — 2026-12-03 — Easier unit permissions per user
- **Units — can edit** is now a row of toggles (DSSC · AAU · NSU · All), and every unit can be picked directly:
  - Ticking a unit clears **All**; ticking **All** clears the units.
  - Removing the last unit falls back to All.
  - Ticking all three units becomes **All**.
- Before, the units were disabled while *All* was ticked, so a unit couldn't be chosen without unticking All first.
- **Save all changes (n)** in the toolbar saves every edited row in one step. Per-row **Save** still works.
- The same toggles are used in **Add user** and in the team-directory import. The name field is wider, so names aren't cut off.

## v4.9 — 2026-12-03 — Reminder before saving without tasks
- **Save Daily Check** now shows a large bilingual banner when **Main Tasks Today** or **Hot Issues Yesterday** is empty:
  «برجاء التأكد من إضافة مهام اليوم وأهم مهام الأمس قبل الحفظ». It lists the empty field(s).
- Two choices:
  1. **تمت الإضافة — قم بالحفظ** (Already added — save now): saves straight away.
  2. **سأقوم بإضافتها الآن** (I'll add them now): closes the banner, scrolls to **Daily Summary & Team**, highlights the empty field(s) and puts the cursor in the first one. *Esc* does the same.
- When both lists have entries, saving works exactly as before.
- Permission errors from the server, e.g. a viewer trying to save, are now shown as they are instead of "Could not save".

## v4.8 — 2026-12-03 — Users & Permissions panel (لوحة المستخدمين والصلاحيات)
### Roles (checked on the server for every action)
| Role | Can do |
|---|---|
| **Admin** | Everything for all units, plus the **Users & Permissions** tab |
| **Editor** | Submit, edit, delete and attach files **only for the units ticked** (DSSC · AAU · NSU · All); Dashboard and Report |
| **Viewer** | Dashboard and Daily Report only (read-only) |
- The owner account (`OWNER_EMAILS`) is always Admin for all units and can't be changed or removed in the panel. An admin can't demote, deactivate or remove their own account.
- **No one loses access:** existing AllowedUsers rows with role `user` (or blank) count as **Editor for all units**.
### Users & Permissions tab (admins only)
- A table of every user: name, e-mail, role, units, an Active switch, last sign-in (from AccessLog), notes, **Save** and **Remove**. Changed rows are highlighted until saved.
- Search, role filter, and counts by role. **Add user** takes an e-mail (@sr.edu.sa only), name, role, units and notes.
- **Import team directory:** choose the *ITOC Team Directory* file (.md with its JSON block, or .json) to get a review table.
  - Suggested role and units come from each member's sector: ITOC → Admin · ICTD → Viewer · DSSC → Editor (DSSC) · AAU → Editor (AAU) · NOC → Editor (NSU).
  - Names are matched to the platform's team list, e.g. "Shath Albusyli" → Shatha Albusayli.
  - New members are pre-ticked. Members already listed change only if you tick them. Members without an e-mail are shown but can't be added.
  - E-mails go straight into the Sheet and are never stored in this public repo.
### Screens follow the role
- Editors see only their units in the *Unit* list, and **Open / edit** on the dashboard appears only for their units.
- Viewers don't get the Submit tab and start on the Dashboard.
- The account chip in the header shows the role.
### Sheet
- AllowedUsers gets a 6th column, **units**, added automatically. The role column now accepts `admin / editor / viewer`.

## v4.7 — 2026-12-03 — Clickable dashboard numbers
- Every KPI tile on the Dashboard is now clickable. It opens a detail list under the tiles; click it again or press **Close** to hide it.
  - **Units Reported:** each unit's status, item count, submitter and saved time. Missing units are marked "No report", and **Open card** jumps to that unit's card.
  - **Items Checked:** every item checked that day, by unit and group.
  - **Normal / Minor / Major / Critical:** only the items in that status, with the note. Non-Normal items also show how many report-days they have been in that status.
  - **SSL ≤ 60 days:** the certificates, with service, URL, expiry date and days left, soonest first.
- The open list follows the day you pick (◀ ▶, Today, date picker). It works with the keyboard and is hidden when printing.

## v4.6 — 2026-12-03 — Overall status at the top
- The **Overall (automatic)** bar (overall status, Normal / Minor / Major / Critical counts and the **All Normal** button) moved from above the checklist to the top of the form, right under Day-Date / Unit / Check Time. Behaviour is unchanged.

## v4.5 — 2026-12-03 — Absence reason "Late"
- *Team Members Not Available Today*: added **Late** as the last option in the reason list. Use the note for the expected arrival time, e.g. "arriving 10:00".

## v4.4 — 2026-12-02 — Atef Elnadi removed from the team lists
- Removed **Atef Elnadi** from the team list (`TEAM_NAMES`), so he no longer appears in any dropdown: Submitted by, Morning Support, Not Available Today, extra phone rows.
- Removed his e-mail from the sign-in name map, so his name is no longer filled in automatically.
- The **NSU** unit's default owner is now **Mohamed Nawaz**, matching the NOC & SOC owner in the 08:15 e-mail.
- Reports saved earlier keep his name as recorded.

## v4.3 — 2026-12-02 — Team list: three members added
- Added **Shatha Albusayli**, **Asma Alolayan** and **Inshrah Almutairi** to the team list (`TEAM_NAMES`). They now appear in every team dropdown:
  - Submitted by
  - Events / 7 AM Morning Support
  - Team Members Not Available Today
  - Extra rows in Cisco Handheld Phones
- Rows saved earlier with these names typed under "Other" now show them as normal list entries.

## v4.2 — 2026-12-02 — New phone status "Not charging"
- Cisco Handheld Phones: added **Not charging** to the status list, after *Battery / charging issue*. It is shown in amber as an issue and is counted under "issue" in the summary, on the dashboard, in the Daily Report and in the 08:15 e-mail.

## v4.1 — 2026-11-29 — DSSC phone extensions corrected
- Mohamed Hassanein: **1414** (was 1430)
- Suraj: **1428** (was 1425)

## v4.0 — 2026-11-29 — Fixed DSSC phone roster with extensions
- **Cisco Handheld Phones** now always lists the fixed DSSC roster, with each extension filled in and locked:

  | Member | Ext. |
  |---|---|
  | Mohamed Hassanein | 1430 |
  | Ammar Al Rowedan | 1418 |
  | Nayed Alrashidi | 1419 |
  | Abd Alazez Al Awaji | 1417 |
  | Azzam Al Aqeel | 1415 |
  | Asma Alolayan | 7951 |
  | Shatha Albusayli | 7953 |
  | Inshrah Almutairi | 7952 |
  | **Suraj** (new) | 1425 |
  | **Moustfa** (new) | 1444 |
- Roster rows show a 🔒 instead of ✕, and their name and extension can't be edited. Change them in `DSSC_PHONE_TEAM` (`src/AppScript.js`).
- Saved reports keep their statuses and notes; new roster members appear automatically. **Add team member** still adds an extra, editable row.

## v3.9 — 2026-11-29 — Cisco Handheld Phones (DSSC)
### Submit form (DSSC only)
- New **Cisco Handheld Phones** section below *Team Members Not Available Today*. There is one row per DSSC team member, with:
  - Name
  - Extension / device ID
  - **Phone status** (colour-coded)
  - Note
- Statuses: Working · Battery / charging issue · No signal / registration issue · Damaged / not working · Under repair / replacement · Not checked — member absent · No device assigned.
- **All working** sets every row that has no status yet to Working in one click.
- Members listed under *Not available today* are set to **Not checked — member absent** automatically.
- A live summary shows "6 working · 1 issue … of 8 phones".
- **Save** requires a status for every phone; missing rows are highlighted.
- The roster carries forward from the last report: names and extensions are kept and statuses start empty each day. Add or remove members in the form.
- Starting roster (`DSSC_PHONE_TEAM` in `src/AppScript.js`): Mohamed Hassanein, Ammar Al Rowedan, Nayed Alrashidi, Abd Alazez Al Awaji, Azzam Al Aqeel, Asma Alolayan, Shatha Albusayli, Inshrah Almutairi.
### Dashboard, Daily Report, e-mail
- DSSC card: "Cisco handheld phones: 6/8 working · issues…".
- Daily Report: a table with member, extension, status and note.
- n8n e-mail v1.9 (design v1.7): a "Cisco handheld phones" line on the DSSC card. Paste it into n8n, because n8n isn't auto-deployed.
### Storage
- New Sheet column **CiscoPhones** (JSON), added automatically on the first save.
### Repo / pipeline
- The readable page logic is now in **`src/AppScript.js`**. The pipeline encodes it into `apps-script/AppScript.html` on every run (`.github/scripts/build_appscript.py`), so edit `src/AppScript.js` only.

## v3.8 — 2026-11-29 — Automatic versioning and deployment from GitHub
### Pipeline (`.github/workflows/deploy-apps-script.yml`, autodeploy v1.0)
- Every push to `main` that changes `apps-script/`, `index.html` or `assets/` is deployed to Apps Script automatically. It updates the **same /exec URL**, using the `CLASPRC_JSON`, `SCRIPT_ID` and `DEPLOYMENT_ID` secrets.
- **Automatic version number:** if the version wasn't raised since the last release, the pipeline raises it by 0.1 (x.9 → (x+1).0). The new number goes into Code.gs, Index.html, the sign-in page and README, plus a new CHANGELOG entry taken from the commit message. A version you raise yourself is kept, but it must be higher than the last release.
- **Checks before deploying:**
  - All version markers agree.
  - `Code.gs` syntax is valid.
  - `Index`, `AppStyles` and `AppScript` are complete (END OF line present).
- **Release:** each deployment creates tag `vX.Y` and a GitHub Release with that version's notes.
- Manual run: Actions ▸ Deploy Apps Script ▸ Run workflow. Optionally tick "Raise the version by 0.1".
- Helper script: `.github/scripts/version.py` (`current` · `next` · `set` · `check`).
### Repo layout
- Server files are now in `apps-script/`: `Code.gs`, `Index`, `AppStyles`, `AppScript`, `Logos`, `Denied`.
- The old root `Code.gs` (v2.5) and the old n8n workflow were moved to `archive/`.
- `n8n/` updated to reminder v1.8 · email design v1.6. `sheet-headers.csv` now includes `SavedBy` and `Files`.
### Privacy
- `DEFAULT_ALLOWED` in `Code.gs` is now empty because this repo is public. The live access list stays in the **AllowedUsers** tab of the Sheet, so nobody's access changes.
### App
- Same features as v3.7 (Documents for DSSC · AAU · NSU). The version shown in the app and on the sign-in page is now 3.8.

## v3.7 — 2026-11-18 — Documents (PDF · Word · Excel) for every unit
### Submit form
- New **Documents** panel below *Screenshots / Images*, shown for **DSSC, AAU and NSU**. Images remain NSU-only.
- **Add document** opens a multi-file picker. You can also drag files anywhere onto the panel.
- Accepted types:
  - `.pdf`
  - `.doc` / `.docx`
  - `.xls` / `.xlsx` / `.xlsm`
  - `.csv`
- Other file types are refused with a message.
- Each document has a colour-coded icon (PDF red · Word blue · Excel green), an editable description (defaults to the file name), its size, an open link, **Replace** and **✕ remove**.
- Upload limit is 10 MB per file (2 MB in browser-only mode).
- **Save** waits while a document is still uploading.
- **Open / edit** and **Copy to today** keep the documents. A new day starts with none.
### Dashboard & Daily Report
- The unit card shows **Documents (n)** as clickable chips.
- The Daily Report has an **Attached Documents** block for each unit that attached files. The chips print in colour.
- Links open the Drive preview, shared view-only inside sr.edu.sa.
### Storage (Apps Script)
- New Sheet column **Files** (JSON: title, name, id, url, mime, size). It is added automatically to the existing *Daily* tab on the first save.
- `apiUpload` accepts `kind: 'file'`. The MIME type is set on the server from an allow-list by file extension, so other file types are rejected even if a browser sends them.
- Files are stored in the same Drive folder as the images: **ICTD Daily Check - Attachments/<date>/**.
- `APP_VERSION` is 3.7.
### Unchanged
- GitHub sign-in page (v3.6), n8n reminder (v1.8), `Logos.html`.

## v3.6 — 2026-10-24 — SRU Brand Kit v1.0 applied
Linked (not copied) from `https://ictsru.github.io/brand/`, so future kit updates restyle the platform automatically.
### App (Apps Script — `Index`, `AppStyles`, `Code.gs`)
- **White brand bar** (`.sru-brandbar`) with the ICTD and SRU logos at 40 px. The logos moved out of the purple header.
- **Header band** now uses `.sru-tech-bg`: the animated network on a purple → blue gradient, with a blue bottom line. It shows the title, version, date and signed-in account.
- **Footer** now uses `.sru-footer .sru-tech-bg-dark`: the "For Support: Dial * or servicedesk@sr.edu.sa" box, the version line and the ITOC badge.
- Logos load from the kit. If the kit can't be reached, the page falls back to the embedded copies in `Logos.html` and its own plain purple.
- On phones, extra space under the footer keeps the back-to-top button from covering the ITOC badge.
- Printing is unchanged: the bands and footer are hidden and the Daily Report prints clean.
- `APP_VERSION` is 3.6, so the AccessLog records v3.6.
- **Not changed:** `AppScript.html` (page logic) and `Logos.html`. They don't need re-pasting.
### GitHub sign-in page (`github-landing/index.html`)
- Same brand bar, network header band (title + version) and brand footer (support box + ITOC badge), plus the copyright line.
- Logos load from the kit, with `assets/` as fallback.
- Fixed: the kit bands no longer collapse in the page's full-height layout.
### E-mail (n8n reminder v1.8 · email design v1.6)
- Logos come from the kit (`brand/logos/`) at 40 px.
- The header uses the kit gradient (#501e8c → #2b3f9e) with a solid #501e8c fallback and a blue bottom line.
- New dark brand footer with the support box and ITOC badge.
- No external CSS or animation, as the kit advises for e-mail.

## v3.5 — 2026-10-22
### n8n reminder v1.7 · email design v1.5
- **New e-mail section "👥 Today's team availability & morning support"**: one card for each unit that has already saved today's report, showing:
  - **Events / 7 AM support** (only when filled in)
  - **Not available today**: name (reason), or "All team members available"
  - **Submitted by … · saved DD Mon, HH:MM** (Riyadh time)
- The text uses the same wording and format as the dashboard unit card.
- Reads the existing `MorningSupport`, `NotAvailable` and `Timestamp` columns. No Sheet or Apps Script change.
- The saved time is correct whether Google Sheets returns the timestamp as text or as a date serial number.
- The section is hidden when no unit has submitted yet.
### Unchanged
- Apps Script (`Code.gs`, HTML files) and GitHub landing page stay at **v3.4**. **No redeploy needed.**

## v3.4 — 2026-10-12
### Fixed
- "Uncaught SyntaxError: Failed to execute 'write' on 'Document': Unexpected token 'class'": Apps Script was altering the page script before it ran, most likely by converting HTML codes such as `&#39;` inside the JavaScript. **AppScript.html now carries the logic Base64-encoded** (letters and digits only, 900-character lines), so nothing can change it. The browser decodes and runs it unchanged, with errors reported against `AppScript.js` and its line numbers.
### Added
- `AppScript.js` (readable source of the page logic) in the package root, for review only; it is not pasted into Apps Script.

## v3.3 — 2026-10-12
### Fixed
- The error reporter showed the general "did not load completely" message and hid the real script error. It now keeps and shows the **first real error, with line:column and stack**. The watchdog adds to it instead of replacing it.
- Failed image or font loads are no longer reported as page errors.
### Changed
- Index.html split into **Index** (13 KB), **AppStyles** (29 KB) and **AppScript** (65 KB), joined by `include()`. Smaller files are much less likely to be cut off when pasting, and each ends with an `<!-- END OF … -->` line to check.

## v3.2 — 2026-10-12
### Fixed
- Page stuck on "Checking connection…" with empty Day-Date and Unit: the main script didn't run, most likely because the very large Index.html (about 160 KB, with logos embedded on extremely long lines) didn't paste completely into the Apps Script editor.
- **Index.html is now about 4× smaller**: the logos come from the kit's `Logos.html` (`<?!= include('Logos') ?>`). Header: ICTD directorate logo left, SRU logo right; ITOC logo in the footer.
### Added
- Built-in error reporter: any script error, or a page that didn't load completely, now shows a red message in the status bar instead of hanging.
- Clear message if the page is opened outside the Apps Script Web App.

## v3.1 — 2026-10-12
### Fixed
- `setup` stopped with Google's generic "An unknown error has occurred". It now runs **five separate steps** (Daily tab · AllowedUsers · AccessLog · Drive folder · signed-in e-mail) and logs ✓ / ✗ with the reason for each, so one failing step no longer stops the rest.
- Drive folder: if the Sheet's folder can't be read, the folder is created in My Drive instead. The folder ID is remembered (Script Properties), so it isn't looked up again on every upload.
### Added
- `setupDrive()`: retry only the Drive step.
- `ATT_FOLDER_ID`: optional fixed Drive folder for screenshots.
### n8n reminder v1.6
- CC now: m.elmahdy@sr.edu.sa, **nabounar@sr.edu.sa** (CIO).
### n8n reminder v1.5
- Owner e-mails filled in: DSSC → m.omar@sr.edu.sa · AAU → m.saleh@sr.edu.sa · NOC & SOC → n.nawaz@sr.edu.sa (the earlier `OWNER_EMAIL_…` placeholders bounced).
- Guard: the run stops with a clear message if any owner e-mail is a placeholder or not an @sr.edu.sa address, so nothing is sent to a bad address.

## v3.0 — 2026-10-12 — Secure access (SRU Secure Access Kit v1.4)
### Security
- The app is now served by **Apps Script** with *Who has access: Anyone within Sulaiman Al Rajhi University*, plus a server-side **access list** (`AllowedUsers`, `ACCESS_MODE = 'LIST'`, owner always allowed).
- **Public JSON API removed** (no more `doGet` JSON / `doPost`). The page calls `apiList`, `apiSave`, `apiDelete` and `apiUpload` through `google.script.run`, and each call checks the user first (`requireSruUser_()`).
- **Sign-in log** (`AccessLog`): e-mail, date, time (Asia/Riyadh), day and result (دخول / مرفوض / غير مدرج), with 30-minute de-duplication, plus a sheet menu for the summary and purge.
- New **SavedBy** column: the server stamps the signed-in account on every save.
- Screenshots are shared **inside sr.edu.sa** (`DOMAIN_WITH_LINK`), no longer "anyone with the link".
- Saved keys are validated (`YYYY-MM-DD|UNIT`).
### Added
- **GitHub landing page** (`ictsru.github.io/daily/`): branded ITOC sign-in screen before Google's login, a "skip next time" option, and `#dashboard` / `#report` deep links (used by the reminder e-mail).
- Header shows the signed-in e-mail; the connection bar shows "🔒 Secure access — signed in as …".
- **Submitted By** defaults to the signed-in user (e-mail → team-name map).
- `setup()` now prepares everything in one run: Daily tab, Drive folder (fixes the DriveApp permission error), AllowedUsers and AccessLog.
- Clear message when Drive permission is missing.
### Changed
- 08:15 reminder (n8n v1.4) reads the `Daily` tab through a Google Sheets node, because the Web App is no longer public.
