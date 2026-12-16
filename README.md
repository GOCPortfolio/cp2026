# Cynthia & Promise: wedding invitation website

Open `index.html` through a web server (or after hosting) to see it. Double-clicking the file also works for a quick look, but the QR pass and music need a real address.

## 1. File map
| File | What it is |
|---|---|
| `index.html` | The page structure. You rarely touch it (only the 4 link-preview addresses, see section 6). |
| `styles.css` | Colours and design. Colours are at the very top (`--main`, `--gold`...). |
| `script.js` | **CONFIG at the top holds every name, date, text, number.** Edit only that block. |
| `checkin.html` | The usher check-in page for the wedding day (scans guests' QR passes). Not linked from the site. |
| `google-apps-script.gs` | The RSVP + check-in backend for your Google Sheet. |
| `assets/` | Photos, florals, music, link-preview image. |

## 2. Editing text (CONFIG)
Open `script.js`. Everything is in the `CONFIG` block at the top: names, parents, date, venue, story, toast, bank details, FAQ, vendors. Change the text inside the quotes only. Save, upload, refresh.

### Still to fill or confirm (marked PLACEHOLDER in `script.js`)
- **Hashtag** `#CynthiaWedsPromise` and **tagline** `Worth The Wait` (my suggestions).
- **Exact venue address** as Google Maps shows it. Right now the map pin searches "Domaris Garden and Suites, Bayelsa, Nigeria". Open the venue in Google Maps, copy its full name and address into `mapQuery` (or paste the share link into `mapsUrl`).
- **Story moment 3** and the **closing line** (hidden while empty).
- **Toast**: a warm default is in, replace with your own.
- **Parking** and **Accommodation** answers (currently "details will be shared closer to the day").
- **Father of the Day** role (optional).
- **G.O.C WhatsApp number** (`developer.whatsapp`). The "Chat with us on WhatsApp" button in the FAQ stays hidden until you add it, in international format without + (e.g. `2348012345678`).
- Staff PIN in `google-apps-script.gs` (see section 4).

## 3. Photos
Photos live in `assets/`. To swap one, save a new WebP with the **same file name** (full size about 1000px wide, thumbnails ending `-sm` about 480px wide). Hero slider: `hero-1/2/3.webp` (about 800px wide). The photo that slides out of the envelope: `envelope-card.webp` (about 700x817, portrait). Florals: `rose-cluster.webp` and `rings-roses.webp` (transparent).

## 4. RSVP, QR passes and the Google Sheet
Your existing web app URL is already in `script.js` (`rsvp.endpoint`) and `checkin.html` (`ENDPOINT`). **The script has changed, so you must update the deployment once:**

1. Open the Google Sheet, then **Extensions > Apps Script**.
2. Delete the old code and paste in all of `google-apps-script.gs`.
3. Change `STAFF_PIN` near the top to a PIN of your own (only ushers should know it).
4. Click **Deploy > Manage deployments**, the pencil icon, **Version: New version**, **Deploy**. (Access must stay "Anyone". The URL does not change.)
5. Make one real test RSVP on the live site. A row appears in the **RSVPs** sheet with a pass code like `CP26-K7M2QX9A`. The sheet gains columns: *Pass code, Checked in, Checked-in at, Guests arrived*.

**How the QR works:** when a guest accepts, the site creates a unique pass code, sends it to the sheet with their RSVP, and shows them a QR code (they can save it as an image; it also reappears if they reopen the site on the same phone). Guests who decline get no QR.

**On the day:** ushers open `https://gocportfolio.github.io/cp2026/checkin.html` on a phone, enter the staff PIN, tap *Scan QR pass*, and point at the guest's QR (or type the code). The page shows green "Valid pass" with the guest's name and party size. Tap **Admit guests** to mark them as arrived in the sheet. A second scan shows amber "Already checked in", an unknown code shows red. Test it before the day with your own RSVP. Camera access needs the https address.

Note: browsers cannot read the reply from Google when the form is sent, so a guest could in rare cases see "Thank you" even if Google rejected it. Always do a live test and glance at the sheet during the RSVP period. The sheet is also your fallback at the door: press Ctrl+F and search the code.

## 5. Music
`assets/music.mp3` is the song you supplied, compressed to about 1.2MB. It plays after the guest taps the seal (browsers require a tap). Guests can mute with the speaker button, and the site remembers their choice. Make sure you have the right to use the song publicly. To replace it, keep the name `music.mp3`, and compress with:
`ffmpeg -i yoursong.mp3 -ac 1 -ar 32000 -b:a 44k assets/music.mp3`

## 6. Link preview (WhatsApp, Facebook, X)
The preview image is `assets/og-image-2.jpg` (the sealed envelope). The preview text is always "You are invited to celebrate our union in marriage." The address `https://gocportfolio.github.io/cp2026/` appears in **4 places** in `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`) and once in `script.js` (`site.url`). If you change address, update all of them.
**If WhatsApp shows an old preview:** rename the image (e.g. `og-image-3.jpg`) and update the two image lines, or share the link with `?v=2` on the end, then open the Facebook Sharing Debugger and click **Scrape Again**.

## 7. Free hosting
**GitHub Pages (your repo `GOCPortfolio/cp2026`):** upload the contents of this folder (the files inside `wedding-site/`, so `index.html` sits at the top of the repo). Then **Settings > Pages > Deploy from a branch > main / (root) > Save**. After a minute the site is live at `https://gocportfolio.github.io/cp2026/`.
**Netlify:** drag the folder onto app.netlify.com/drop. **Vercel:** import the repo, no build settings needed.
**Custom domain:** buy a domain, then at the registrar add `A` records pointing to your host's addresses (GitHub Pages: 185.199.108.153, .109.153, .110.153, .111.153) and a `CNAME` for `www`. Then update the addresses listed in section 6 and in `checkin.html` is unaffected.

## 8. Personal guest links
Add `?guest=Name` to the link: `https://gocportfolio.github.io/cp2026/?guest=Mary%20Johnson`. The envelope and card greet "Dear Mary Johnson" and the RSVP name is filled in. Spaces become `%20`, `&` becomes `%26`. Add `?nointro` (for testing) to skip the envelope.

## 9. Before you send the link
Replace all placeholders; make a real test RSVP and see it in the sheet; scan your test QR on the check-in page; check the link preview in a new WhatsApp chat; open the site on an iPhone (Safari), an Android phone (Chrome) and a laptop.
