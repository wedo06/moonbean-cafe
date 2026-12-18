# moonbean café & kitchen — website

Static site. No build step, no backend. Upload this folder anywhere.

## Before you go live (5 minutes)
1. **Edit `config.js`**: WhatsApp number (country code, no `+`), phone, email, address, hours, currency, and the whole menu (`fullMenu`). The 44 items and prices in there are sample content.
2. **Set your domain**: `./set-domain.sh yourcafe.com` (updates canonical, social preview, robots, sitemap).
3. **Deploy**: drag the folder onto Netlify Drop, or Cloudflare Pages, or `vercel` from this folder. `_headers` / `vercel.json` add security headers.
4. Test on your phone: place a test order and a test booking, both open WhatsApp with a prefilled message.

## Notes
- Orders and bookings are sent as WhatsApp messages (no payment online, pay at counter).
- 3D food is generated in code (three.js), no image files. Dishes in `config.js` `fullMenu` need a matching shape in `shapes.js` to get a 3D tile; unknown names just show no tile.
- Libraries (three.js, GSAP, Lenis) load from jsDelivr; fonts from Google Fonts. Needs internet on first load.
- Social preview image is `og.png` (1200x630) — replace with a real photo of the café if you have one.
