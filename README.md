# Document Control services page

A one-page site for Hussein Abdallah's document control work: what he does, how it works, and a WhatsApp button that opens with a message already written.

Bilingual (English / Arabic with RTL), no build step, no external requests. Open `index.html` in a browser and it works, including offline.

## What is on the page

- **Hero** — one paragraph on the work, a WhatsApp button, and a link to the services.
- **Services** — six cards: document registers, numbering and revision control, transmittals and submittals, QA/QC documentation under ISO 9001, Aconex and SharePoint, Excel and Power BI status reports.
- **How it works** — three steps: what you have, the agreed scope, the delivered files.
- **About** — the real background: document controller since late 2021, before that data analysis and technical support. Tools listed: Aconex, SharePoint, Excel, Power BI, ISO 9001.
- **Free tools** — links to the Document Number Generator and the HoH YouTube channel.
- **Contact** — the WhatsApp button again, plus an email address in the footer.

No prices, no testimonials, no client names, no photos of people. Scope and price are agreed per project in the conversation.

## Files

```
index.html   the page
styles.css   the styling
app.js       the two languages, the WhatsApp link and the language switch
```

## The WhatsApp link

Both call-to-action buttons point to `https://wa.me/201061243670` with a prefilled message, built in `app.js` so the message matches the language being read:

- English: "Hello Hussein, I saw your document control services page and I would like to ask about working together on a project."
- Arabic: "السلام عليكم حسين، شفت صفحة خدمات ضبط المستندات وعايز أستفسر عن شغل في مشروع."

To change the number or the wording, edit `PHONE` and `WA_MESSAGE` at the top of `app.js`.

## Editing the text

All copy lives in `I18N` in `app.js`, one key per line, English in `en` and Arabic in `ar`. Change both sides of a key and the page follows. The layout is plain HTML in `index.html`; the styling is in `styles.css` with the same navy and gold as the other HoH pages.

## Hosting

Any static host works: GitHub Pages, Netlify, or a folder on an existing site. No server code, no database, nothing to install.

## Language

The switch in the header flips the whole page, including direction, and remembers the choice in the browser. `?lang=ar` or `?lang=en` forces a language, which is useful for a link in a profile or a listing.
