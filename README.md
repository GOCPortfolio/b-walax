# Benita & Dede Walax: wedding invitation website

Tuesday, 22nd December 2026 · 10:00 AM · Owerri, Imo State

## 1. What is in this folder

| File | What it is |
|---|---|
| `index.html` | The page structure and link-preview tags |
| `styles.css` | Colours (variables at the top) and layout |
| `script.js` | **CONFIG at the top holds ALL your text and settings.** Edit only that part |
| `google-apps-script.gs` | RSVP sheet + QR check-in (paste into Google Apps Script) |
| `assets/` | Photos, flowers, music, icons, link-preview image |

## 2. Editing text (CONFIG)
Open `script.js` and edit the `CONFIG` block at the top (names, date, venues, FAQ, gallery captions, toast, vendors, bank details, etc.). Do not edit below the line that says *APP CODE*.

### Still to fill in (placeholders)
- `bride.parents` and `groom.parents` (hidden until filled). Note: the number 08039321330 you gave as the groom's parents line was used as the WhatsApp/RSVP number instead
- `tagline` ("Two Hearts, One Covenant" is a placeholder)
- `father` (Father of the Day), hidden until filled
- `story` (intro, moments, closing line), hidden until filled
- `gifts` (bank, account name, account number), hidden until filled
- `rsvp.call` (a separate "call to RSVP" number; currently the same as WhatsApp) and `rsvp.contactName`
- FAQ answers for parking and accommodation (currently generic)
- `siteUrl` if your web address is not https://gocportfolio.github.io/b-walax/

## 3. Photos
- Hero slider (3 photos): `assets/photos/hero-1.webp`, `hero-2.webp`, `hero-3.webp`. Add more in `CONFIG.hero.slides`.
- Envelope photo: `assets/envelope-card.webp` (about 6:7, 900px wide).
- Gallery: `g01.webp` … `g13.webp` (full size) and `g01-sm.webp` (thumbnail). Replace both with the same name, or add entries in `CONFIG.gallery`.
- Flowers: `assets/florals-warm.webp` (your flowers recoloured gold/olive to match your colours). To use the original blue ones, set `florals.variant` to `"original"`.

## 4. RSVP + QR pass (Google Sheet)
1. Create a Google Sheet. **Extensions → Apps Script**.
2. Delete everything, paste all of `google-apps-script.gs`.
3. Change `STAFF_PIN` to your own PIN (share it only with door staff).
4. **Deploy → Manage deployments → pencil → Version: New version → Deploy** (access: *Anyone*). If you make a brand-new deployment instead, paste the new URL into `rsvp.endpoint`.
5. Test: open the site, RSVP "Joyfully accept", check a row appears in the **RSVPs** sheet with a pass code.

**How the QR works.** Each guest who accepts gets a unique code (e.g. `BW-K7M2Q9XP`) written to the sheet and shown as a QR pass they can download or screenshot. On the day, scan it with any phone camera: a page opens showing **VALID / ALREADY CHECKED IN / NOT FOUND**, with the guest's name and number of guests. Staff enter the PIN and tap **Check in**, which fills the "Checked in" and "Checked in at" columns. Declines get no code.
Important: the old script you already deployed does not know about codes. You must paste the new script and deploy a **New version**.

## 5. Link preview (WhatsApp / Facebook)
`assets/og-image-2.jpg` is the preview picture. The 4 absolute addresses are in `index.html` (`og:url`, `og:image`, `twitter:image`, `canonical`). If your address changes, update those 4 and `siteUrl` in CONFIG. WhatsApp caches previews: rename the image (e.g. `og-image-3.jpg`, and update the 2 image tags) or share with `?v=2`, then use the Facebook Sharing Debugger → *Scrape Again*.

## 6. Music
`assets/music.mp3` is the song you supplied, compressed (about 1.7 MB). Make sure you have the right to use it publicly. To compress another file:
`ffmpeg -i song.mp3 -ac 1 -ar 32000 -b:a 56k assets/music.mp3`
Music starts when a guest taps the seal; the speaker button (top right) mutes it and remembers the choice.

## 7. Hosting
- **GitHub Pages** (your repo `GOCPortfolio/b-walax`): upload all files so `index.html` is in the root → Settings → Pages → Deploy from branch → `main` / root. Address: `https://gocportfolio.github.io/b-walax/`.
- **Netlify:** drag the folder onto app.netlify.com/drop.
- **Vercel:** import the repo; no build settings needed.
- **Custom domain:** add it in the host's settings, create the A and CNAME records they show, then update the 4 absolute URLs and `siteUrl`.

## 8. Personal guest links
Add `?guest=Name` to the link: `https://gocportfolio.github.io/b-walax/?guest=Mr%20and%20Mrs%20Okoro` (space = `%20`, & = `%26`). The envelope and card greet "Dear …" and the RSVP name is pre-filled. Add `?nointro` to skip the envelope (testing).
