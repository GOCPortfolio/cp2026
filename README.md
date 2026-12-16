# Gift & Nnanna wedding invitation (#GN2027)

## Files
- `index.html` – page structure and link-preview tags
- `styles.css` – design; colours are variables at the top
- `script.js` – ALL text and settings are in the `CONFIG` object at the top. Edit only that.
- `google-apps-script.gs` – saves RSVPs to a Google Sheet
- `assets/` – photos (WebP), music, icons, `og-image-2.jpg` (link preview)

## Still to fill or confirm (in CONFIG in script.js)
1. `bride.title` is set to "Miss". Change it if needed.
2. `father.role` is empty (nothing is shown for it). Add a role or company if you want one.
3. `contact.person` is "Our wedding coordinator". Put the real name.
4. Story, moment 3 ("We said yes") is a short placeholder line. Write your own.
5. `venues[].mapQuery`: paste each address exactly as Google Maps shows it so the pin lands correctly. You can also paste a Google Maps link into `mapsUrl`.
6. `rsvp.endpoint`: empty until you finish the RSVP setup below. Until then the form tells guests to use WhatsApp or Call.

## Photos
Each gallery photo has a full file (`name.webp`) and a thumbnail (`name-sm.webp`). To replace one, save a new WebP with the same name, or change the entry in `CONFIG.gallery`: [file name, width, height, description]. The hero is `hero.webp`; the photo that slides out of the envelope is `envelope-card.webp` (about 6:7).
Note: the `trad` photo has a very small photographer mark on the left side. Crop it out or credit the photographer if you want.

## RSVP to a Google Sheet
1. Create a new Google Sheet. 2. Extensions, then Apps Script. 3. Paste `google-apps-script.gs`. 4. Deploy, New deployment, type Web app, "Execute as: Me", "Who has access: Anyone". 5. Copy the Web app URL into `rsvp.endpoint`. 6. Send a real test RSVP and check the "RSVPs" tab. After any script change, deploy a New version.

## Link preview (WhatsApp, Facebook)
The tags in `index.html` point to `https://gocportfolio.github.io/gn2027/assets/og-image-2.jpg`. Places to change if your address changes: `og:url`, `og:image`, `twitter:image`, `canonical` in `index.html`, plus `site.url` in CONFIG. To bust old caches, rename the image (e.g. `og-image-3.jpg`, update both tags) or share the link with `?v=2`, then use the Facebook Sharing Debugger and press "Scrape Again".

## Music
`assets/music.mp3` is the file you supplied. It is about 1.9MB. Please make sure you have the right to use it publicly. To shrink it: `ffmpeg -i music.mp3 -b:a 48k -ac 1 assets/music.mp3`

## Hosting on GitHub Pages
Upload everything in this folder to the root of your repo `GOCPortfolio/gn2027` (main branch), then Settings, Pages, Source: main / root. The site will be at `https://gocportfolio.github.io/gn2027/`. Netlify: drag the folder onto app.netlify.com/drop. Vercel: import the repo. Custom domain: add the A records your host gives you (or a CNAME for `www`), then update the URLs listed above.

## Personal guest links
Add `?guest=Name` to the link, e.g. `.../gn2027/?guest=Ada%20Obi` (use %20 for spaces and %26 for &). `?nointro` skips the envelope (for testing).
