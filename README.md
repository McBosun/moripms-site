# Mori-PMS website

A single-page marketing site for Mori-PMS with a **Request a quote** form and **live chat**. It is plain HTML, CSS and JavaScript, so it can be hosted anywhere (GitHub Pages, Netlify, any web host).

## Files
- `index.html`: the page. `site.js`: the quote form and chat. `privacy.html`: privacy notice. `robots.txt`.
- `config.js`: **the only file you need to edit.** Put your email, phone and WhatsApp number here, and check `APP_URL`.
- `assets/`: logo, favicon and the product screenshots (sample data).

## Put it online with GitHub Pages
1. On github.com create a **new repository**, for example `moripms-site` (public).
2. On a computer, unzip `Mori-PMS-Website.zip`. In the new repository choose **Add file, Upload files** and drag in **everything inside the folder** (`index.html`, `site.js`, `config.js`, `privacy.html`, `robots.txt` and the whole `assets` folder). Commit.
3. Go to **Settings, Pages**. Under **Build and deployment** choose **Deploy from a branch**, branch **main**, folder **/(root)**, then Save. After a minute or two the address appears at the top of that page.
4. Open `config.js` in the repository (pencil icon), fill in `EMAIL`, `PHONE` and `WHATSAPP`, and commit.
5. Test: open the site, send yourself a test quote and start a chat. Then sign in to the app as Platform Admin (organisation code `platform`) and open **Quote requests** and **Chat inbox**.

To update the page later, edit or re-upload the files in the same repository and commit; the site refreshes within a minute or two.

## Your own web address
Buy a domain (for example `moripms.com`). In the repository, **Settings, Pages, Custom domain**, enter it and tick **Enforce HTTPS**. At your domain registrar add the DNS records GitHub shows (four A records for the main address, and a CNAME for `www`). Use a subdomain such as `app.moripms.com` for the app (see below).

## Website and app are separate
- The **website** (this folder) is for prospects: it explains the product, takes quote requests and chats.
- The **app** (the Mori-PMS repository) is what clients use every day. The **Sign in** buttons on the website open `APP_URL` from `config.js`.
- Customers and prospects never need an account on the website. Quote requests and chat go to the Platform Admin screens in the app.

## Before you launch
- Keep the Supabase project on a paid plan so it never pauses; chat and quotes stop working while it is paused (the page then shows your fallback contact details).
- Have a lawyer review `privacy.html` and add your registered business details.
- Fill in `config.js` so visitors have a second way to reach you.
