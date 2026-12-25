# Hisab

A simple billing, stock and dues app for a small photo studio and gift shop in Nepal.
It is one HTML file (`index.html`), plus a few small files that make it installable. There is no server, no build step and no account.
Everything you enter is stored in your own browser.

## What it does

- **Bills and estimates** with 13% VAT, discounts (Rs or %), partial payments, advance (pesgi) from bookings, bill edit and cancel, invoice view and WhatsApp sharing
- **Dealer and customer rates** for every item, plus a photo rate for frames
- **Banner Flex and Photo Flex priced per sq.ft:** pick the item in the bill, enter height, length (in feet), the rate per sq.ft and the number of pieces. Amount = height × length × pieces × rate
- **Stock with photos**
  - Frame: frame no first, then size, type and colour
  - Cushion, T-shirt and Mug: types, sizes, shapes and colours
  - Plain items and services
- **Purchases** with average cost, real profit in Reports, and what you owe suppliers
- **Customer khata** (ledger) with old dues, and payment method (Cash, eSewa, Bank)
- **Bookings calendar**, delivery tracking, day summary and a buy list for low stock
- **Dates in AD and BS** (BS 2070 to 2090), with BS entry
- **Backup and restore** to a file, Excel import and export of items, PIN lock

## Run it

Open `index.html` in a browser. That is all.

### Host it on GitHub Pages (free)

1. Push this folder to a GitHub repository.
2. In the repository open **Settings > Pages**.
3. Under **Build and deployment** choose **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, then **Save**.
4. After a minute the app is at `https://<your-user-name>.github.io/<repository-name>/`.
5. On a phone, open that link and use **Add to Home screen**.

GitHub Pages is free for public repositories. Private repositories need a paid GitHub plan for Pages.

### Install it on a phone (works without internet)

The app can be installed like a normal app and then opens without internet.

- **Android (Chrome):** open the GitHub Pages link, then tap the **Install the app on this phone** button at the bottom of the Home screen, or the browser menu and **Install app**.
- **iPhone (Safari):** open the link, tap **Share**, then **Add to Home Screen**.

Open the app once while online so the fonts and the Excel library are saved on the phone. After that everything works offline: bills, stock, khata and reports. Only sending a WhatsApp message and the first load of the fonts need internet.

When you upload a new `index.html` to GitHub, the installed app picks it up the next time it is opened with internet. Your data is not touched.

## Your data

- The data lives in the browser's `localStorage` on each device and for each web address. A phone and a computer do **not** share data automatically, and the data at `file://` is separate from the data on GitHub Pages.
- Clearing the browser data deletes it. Use **Home > Backup & restore > Download backup** every week and keep the file safe, for example on Google Drive.
- To move to a new device or address: **Download backup** on the old one, then **Restore from file** on the new one.
- The repository contains **no business data**. Never commit a backup file if the repository is public.
- The PIN lock keeps casual people out of the app. It is not encryption.

## Moving from the Claude version

If you used this app as a Claude artifact, open it there, tap **Download backup**, then open the GitHub Pages version and tap **Restore from file**. Cloud backup (Save to cloud and Load from cloud) only works inside Claude. This standalone version shows a short note instead and uses normal file downloads.

## Items template

`hisab-items-template.xlsx` is a starter list for **Items > Import items from Excel**. Fill in the yellow cells. Photos cannot be imported, add them in the app.

## Notes for developers

- Plain JavaScript, no framework. All screens are template strings in `index.html`.
- External files: SheetJS from cdnjs (Excel import and export) and the Mukta font from Google Fonts.
- Storage key: `hisab_en`.
- `manifest.webmanifest`, `sw.js` and the `icons/` folder make it installable. `sw.js` loads the app files from the network first and falls back to the saved copy when offline. If you ever need to force every phone to drop its saved files, change `const V = 'hisab-v1'` in `sw.js` to a new name.
- The BS calendar table covers BS 2070 to 2090. Dates outside that range show AD only.
