# The Little Things We Became — phone-friendly starter

## What is included
- `index.html`: the responsive interactive website.
- `Code.gs`: optional Google Apps Script response inbox for a Google Sheet.

## First preview
Open `index.html` in a browser or upload it to a static host. The page works as a preview without a backend, but answers will only be saved in that browser's local storage until the response inbox is connected.

## Connect a free Google Sheets inbox
1. In Chrome, open `https://sheets.google.com` and create a blank spreadsheet.
2. Open **Extensions → Apps Script**.
3. Replace the starter code with the contents of `Code.gs`.
4. Change `ADMIN_KEY` to a long private password. Do not share it.
5. Save. Choose **Deploy → New deployment → Web app**.
6. Set **Execute as: Me** and **Who has access: Anyone**, then deploy and approve Google's prompts.
7. Copy the Web app URL.
8. In `index.html`, find `const endpoint=window.RESPONSE_ENDPOINT||'';` and replace it with `const endpoint='PASTE_YOUR_WEB_APP_URL_HERE';`.
9. Save and re-upload the updated `index.html` to your host.

The site sends the form answers to the spreadsheet. Keep the spreadsheet private. The Apps Script URL is public, so do not put private credentials in the website. The `ADMIN_KEY` is only for reading responses with a browser URL of the form `YOUR_WEB_APP_URL?key=YOUR_ADMIN_KEY`; keep that URL private.

## Free hosting from Android
You can use GitHub Pages with a public repository:
1. Sign in at `https://github.com` in Chrome.
2. Create a new public repository named `little-things-we-became`.
3. Upload `index.html` (and optionally `Code.gs` and this README).
4. In the repository, open **Settings → Pages**.
5. Under Build and deployment, select **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
6. Wait for the Pages URL to appear in Settings → Pages.

Do not upload your Google Sheet or private admin key. The site source is public when using a public GitHub repository.

## Important
This is a starter build. Add real photos only after you choose and upload them. The form clearly tells Crisilu that her answers are sent to you. Test with a dummy response before sharing the link.
