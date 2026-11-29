# ICTD Daily Check — automatic versioning & deployment (autodeploy v1.0)

```
You commit to main  ──▶  GitHub Action  ──▶  version raised + checked  ──▶  Apps Script (same /exec URL)  ──▶  Release vX.Y
```

## Every update from now on
1. Upload or edit the changed files in this repo:
   - `apps-script/*` for the app
   - `index.html` for the sign-in page
2. Write a short **commit message** describing the change. It becomes the CHANGELOG line, so make it meaningful.
3. Click **Commit changes**. About 1–2 minutes later:
   - the **version is raised by 0.1** if you didn't raise it (3.8 → 3.9 → 4.0 …) and synced in Code.gs, Index.html, the sign-in page, README and CHANGELOG;
   - the app is **deployed** to the same URL;
   - a **Release** `vX.Y` appears under *Releases*.
4. Check the run: **Actions ▸ Deploy Apps Script**. ✅ = live. The run summary shows the version.

To set the version yourself, for example for a bigger release, change `APP_VERSION` in `apps-script/Code.gs`. It must be higher than the last release; the pipeline syncs the other places.

## Manual run
**Actions ▸ Deploy Apps Script ▸ Run workflow**:
- Leave the box empty to redeploy the same version.
- Tick **"Raise the version by 0.1"** to release a new version without a code change.

## Secrets (already added)
`CLASPRC_JSON` · `SCRIPT_ID` · `DEPLOYMENT_ID`: Settings ▸ Secrets and variables ▸ Actions.

## If a run fails
| Error | Fix |
|---|---|
| `Missing repository secret(s)` | Check the three secret names, exactly as above. |
| `does not contain refresh_token` | Paste the **whole** content of `.clasprc.json` into `CLASPRC_JSON`. |
| `Code.gs says vX but vY is already released` | An older Code.gs was uploaded. Upload the newest one, or set APP_VERSION above vY. |
| `looks incomplete (END OF line missing)` | That HTML file was cut off while pasting. Re-upload it complete. |
| `User has not enabled the Apps Script API` | Turn it on at script.google.com/home/usersettings (account m.elmahdy@sr.edu.sa). |
| `Requested entity was not found` on deploy | Wrong `DEPLOYMENT_ID`. Use the ID of the web app whose URL ends in `/exec`. |

## Notes
- Each deployment **replaces** the Apps Script project's code files with the repo's copy. Edit the code only here, not in the Apps Script editor.
- The project's own `appsscript.json` (permissions, web-app access settings) is pulled from the live project before each push, so it is never overwritten.
- This repo is **public**: keep e-mail lists and IDs you consider private out of the code. The access list lives in the Sheet's **AllowedUsers** tab.
- Rollback: Apps Script ▸ Deploy ▸ Manage deployments ▸ ✏️ ▸ pick an earlier version. Or revert the commit here; the pipeline redeploys it with a new version number.
