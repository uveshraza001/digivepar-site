# Digi Vepar website

Static site. No build step needed on GitHub.

## Publish on GitHub Pages
1. Create a public repository and upload everything in this folder (index.html must be at the top level).
2. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. Settings > Pages > Custom domain: enter your domain and save.
4. At your domain provider add:
   - A records for `@`: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - CNAME for `www`: YOUR-GITHUB-USERNAME.github.io
5. When the DNS check passes, tick "Enforce HTTPS".
6. Run `sh set-domain.sh yourdomain.com` once. It fills your domain in og:image, canonical, sitemap.xml, robots.txt and 404.html.
7. Submit `https://yourdomain.com/sitemap.xml` in Google Search Console.

Tip: verify your domain in GitHub account settings (Pages) before adding it.

## Edit
- Add-ons, add-on prices, package prices, offer end date: `assets/data.js`.
  Also update the same prices and dates written in the HTML text, terms and brochure.
- Phone numbers appear in the HTML files too: use find and replace.
- After 31 May 2027 the site shows the regular price automatically.
- Page text: edit the .html files.

## Before changing prices
Edit `assets/data.js`, the HTML text and the brochure, then run `python3 check-prices.py` to confirm all three match.

## New features (how to switch them on)
All in `assets/data.js`:
- `email`: your business email. Shows in the footer and contact section when filled.
- `reviewUrl`: your Google review link. Adds a "Review us on Google" link in the footer.
- `testimonials`: add client reviews as `{ name, business, area, text }`. The "What our clients say" section appears when there is at least one.
- `analyticsToken`: Cloudflare Web Analytics token. Turns on analytics and shows the matching line on the Privacy page.
- Demo video: put your video at `assets/demo.mp4` (under 20 MB, H.264). The "See how it works" section appears automatically.
- Languages: EN / Gujarati / Hindi buttons are in the top bar. Text is in `assets/i18n.js`. If you change English text on the homepage, change the same line there.
- Refund terms are on `terms.html` and in the brochure. Please confirm they match what you want to offer.
