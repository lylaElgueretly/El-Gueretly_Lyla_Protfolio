# Portfolio setup

Everything you change is in one place: the **SETTINGS** block near the bottom of `index.html` (search for `SETTINGS`).

```
contactEmail: "lylaelgueretly@gmail.com",
sheetCsvUrl:  "",
goatcounter:  ""
```

## 1. Put the site online (GitHub Pages)

1. Create a repository, for example `portfolio`, and upload `index.html` and the `images` folder.
2. Settings › Pages › Deploy from a branch › `main` › Save. GitHub shows your address, for example `https://yourname.github.io/portfolio`.
3. In `index.html`, replace both `SITE_URL` near the top with that address. This makes WhatsApp show the preview card.
4. Share the **link**, not the file.

## 2. Contact form (FormSubmit)

Nothing to sign up for.

1. After the site is online, send yourself a test message from the form.
2. FormSubmit emails you once asking you to **confirm**. Click the button in that email.
3. From then on, every message arrives in your inbox.

Your phone number is no longer on the site.

## 3. Edit samples without code (Google Sheet)

1. In Google Sheets: File › Import › Upload `samples.csv`.
2. Keep the five column names exactly: **Skill, Sample, Link, Number, Label**.
   - Skill must match a card name on the site, for example `Learning design`.
   - Link: paste the sample's address. With a link, the sample becomes a button.
   - Number and Label: for example `250` and `participants`. Leave both empty if you have no number yet.
3. File › Share › **Publish to web** › choose the sheet › **Comma-separated values (.csv)** › Publish. Copy the link.
4. Paste it into `sheetCsvUrl` in `index.html` and upload the file again.

From then on, edit the Google Sheet and the site updates by itself within a few minutes. You never touch `index.html` again for samples. The "Samples" count at the top updates too. If the sheet can't be reached, the site shows the built-in samples.

## 4. Visitor statistics (GoatCounter)

1. Sign up free at goatcounter.com and pick a code, for example `lyla`.
2. Put that code in `goatcounter` in `index.html`.
3. Your dashboard at `https://lyla.goatcounter.com` shows visits, where visitors came from, which samples were clicked, and messages sent. No cookies, so no cookie banner is needed.

## Sample pop-ups
A sample whose Link is `#g:` plus a name (for example `#g:rufus`) opens a pop-up of close-up pictures instead of a link. Available names: rufus, canterville, homework, classwork, behaviour, invisible. The pictures are the `sample-*.jpg` files; upload them next to index.html.
