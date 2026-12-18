SAMAILA BANGALU PORTFOLIO: HOW TO USE
=====================================
Open index.html in any browser. No server or internet is needed (the Montserrat font loads online when available).

FILES
  index.html, services.html, work.html, photography.html, pricing.html, about.html, contact.html
  photography-case-study.html     the photography case study (its client feedback is a 5-second slider)
  feedback.html                   all client feedback as a slider, plus a form for visitors to add theirs
  supabase-setup.sql              run once in Supabase to create the feedback table (not needed on the live site)
  case-studies/                   one finished case study per project (each is a standalone page)
  assets/css/style.css            all styling (colours are at the top)
  assets/js/main.js               menu, accordion, logo animation, photo viewer, background
  assets/js/feedback.js           the feedback slider and the feedback form
  assets/js/config.js             your Supabase URL and publishable key (paste them here)
  assets/img/                     cover images and photos

COMMON EDITS
  Prices:     open pricing.html and change the amounts (search for the naira sign).
  Contact:    contact.html (WhatsApp, phone, email). Search "9077691118" to change the number everywhere.
  New project: copy a card in work.html, add the case-study file to case-studies/, and a cover to assets/img/covers/.
  Gold colour: change --gold in assets/css/style.css.
  Nav links:  the navigation is repeated in each of the 9 main HTML files; edit it in all of them.

PUBLISHING
  Upload the whole folder (keep the folders as they are) to Netlify, GitHub Pages or your host.
  index.html must stay at the top of the folder.

FEEDBACK PAGE
  Delete a comment: Supabase > Table Editor > feedback > tick the row > Delete.
  Change the 5-second speed: in assets/css/style.css change 5s in .qs-bar i.run.

SEO (added Dec 2026)
  sitemap.xml and robots.txt          submit sitemap.xml in Google Search Console
  Each page has its own title, description, canonical link and social preview tags (WhatsApp, LinkedIn, Facebook).
  assets/img/og-image.png             the 1200x630 preview image shown when a link is shared
  assets/img/cs/                      the case-study images (compressed WebP, loaded as you scroll)
  index.html                          structured data (JSON-LD) describing you, with your social profiles
  If you ever change the site address, replace https://samx45.github.io/samailabangalu/ in every HTML file and in sitemap.xml and robots.txt.

ABOUT PAGE: a profile card (assets/css/style.css, section "ABOUT: PROFILE CARD"). Tap the photo to switch hoodies. Social links (LinkedIn, Instagram, Facebook, YouTube, TikTok) are in every footer and on the Contact page.
