# Mori-PMS website (single-file version)

The whole website is **one file: `index.html`**. The logo, the pictures, the styles, the settings and the scripts are all inside it, so there are no image files or folders to upload. (`privacy.html` is a second, also self-contained page. `robots.txt` is optional.)

## Put it online (GitHub Pages)
1. Create a new public repository on github.com, for example `moripms-site`.
2. **Add file, Upload files**, then upload `index.html` and `privacy.html` (and `robots.txt` if you like). Commit changes.
3. **Settings, Pages**: Source **Deploy from a branch**, branch **main**, folder **/(root)**, Save.
4. After a minute or two the address shows at the top of the Pages screen. Open it. The footer shows **Site version 28 Dec 2026** so you can tell you are looking at the new page.

## Add your contact details
Open `index.html` in the repository (pencil icon). Press Ctrl+F (or use the browser's Find) and search for `SETTINGS`. Fill in `EMAIL`, `PHONE` and `WHATSAPP` (digits only with country code), check `APP_URL`, and commit.

## If the repository or the page does not seem to update
1. **Check the file name.** A file downloaded twice is saved as `index (1).html`, `index (2).html` and so on. GitHub shows those as new, different files and the page keeps using the old `index.html`. Rename the file to exactly `index.html` before uploading, or delete the extra copies from the repository.
2. **Upload to the top level** of the repository, not inside a folder, and upload the file itself, not the `.zip`.
3. After uploading, press **Commit changes** and look at the repository's file list: the file's date should say "now" or "1 minute ago".
4. Open **Actions** (top menu of the repository). The latest "pages build and deployment" should have a green tick. A yellow dot means wait a minute; a red cross means open it and read the message.
5. In **Settings, Pages** make sure the source is the **main** branch and the **/(root)** folder.
6. Phones and browsers keep old copies. Reload with a hard refresh (Ctrl+Shift+R on a computer), or open the address in a private window, or add `?v=2` to the end of the address.
7. Compare the footer text ("Site version ...") with this README to confirm which copy you are seeing.

## Website and app are separate
The website is for prospects; the app is what clients use daily. The Sign in buttons open `APP_URL`. Quote requests and chat messages arrive in the app's Platform Admin screens (Quote requests and Chat inbox).

## Before you launch
Keep the Supabase project on a paid plan so it never pauses (chat and quotes stop while it is paused), and have a lawyer review `privacy.html`.
