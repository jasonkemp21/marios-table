# Mario's Table website concept

A concept redesign for Mario's Table, the Italian restaurant at 21 W Goethe St, Suite 1-A, Chicago. Built by Jason Kemp to show what a new site could do. It is not the restaurant's live site. Nothing here books a table, takes an order or charges a card.

Every page shows this note: "Concept by Jason Kemp. Not the business's live site. Nothing here books or charges."

## What it shows

- A table request form on the site. The request lands in a staff inbox and the restaurant confirms by phone.
- The full dinner menu as text, with a search box.
- One pickup button that opens the restaurant's existing Toast ordering page. Toast keeps the orders and payments.
- Catering trays with prices and an inquiry form.
- Hours, address and phone on every page, with an open or closed line that follows Chicago time.
- A bar of four buttons on phones: call, table, pickup, directions.

## Folder map

```
index.html      All pages and all page copy. One file, switched by the address hash.
css/site.css    All styles. Colors and fonts are the variables at the top.
js/site.js      Hours, links, menu data, forms, the demo inbox and the page switcher.
img/            favicon.svg today. Photos go here (see the photo list below).
.nojekyll       Empty file that tells GitHub Pages to serve the folder as is.
README.md       This file.
```

There is no build step and no framework. Open `index.html` in a browser, or serve the folder with any static server.

## Pages

| Address | Page |
| --- | --- |
| `#home` or no hash | Home |
| `#menu` | Menu |
| `#reserve` | Table request |
| `#catering` | Catering trays and inquiry |
| `#visit` | Hours, address, sketch map |
| `#admin` | Demo staff inbox. Not linked in the menu. |

The older style `#/menu`, `#/visit` and so on works too.

## How to edit hours, phone and links

Open `js/site.js`. The `SITE` block at the top holds:

- `hours`: one entry per day, Sunday first. `[16.5, 22.5]` means 4:30 pm to 10:30 pm. `null` means closed. This drives the open or closed line, the hours table on the Visit page and the form checks.
- `lastRequest`: the latest time the table form offers (21.5 is 9:30 pm).
- `maxParty`: the largest party the form accepts before it tells people to call.
- `phoneDisplay` and `phoneHref`: the phone number as shown and as dialed.
- `links.toast`: the Toast pickup page.
- `links.directions`: the Google Maps link.

The script writes the phone number and links into the page on load. The same values are also typed into `index.html` as a fallback, so search and replace there too if they change. The hours sentences in the home page facts row, the footer and the pickup band are plain text in `index.html`.

## How to edit the menu

The `MENU` and `TRAYS` lists in `js/site.js` hold every dish. Each item has a name `n`, a price `p` and an optional description `d`. Leave `p` empty to show no price.

Names and prices were read from the restaurant's Toast pickup menu on December 4, 2026. Dine-in prices were not checked. Confirm all of it with the kitchen before launch.

## Photos

This concept ships with no photos. No photos from the restaurant's pages were available to the build, and stock photos would misrepresent the room. The three marked slots on the home page need real photos:

| Slot | Suggested file | Status |
| --- | --- | --- |
| A plated dish, shot at the table | `img/dish.webp` | replace with owner-supplied photo before launch |
| The dining room, set for dinner | `img/room.webp` | replace with owner-supplied photo before launch |
| The entrance on Goethe Street | `img/front.webp` | replace with owner-supplied photo before launch |

To place a photo, swap the `<figure class="slot">` block in `index.html` for an image, for example:

```html
<img src="img/room.webp" alt="The dining room at Mario's Table set for dinner" width="800" height="1000" loading="lazy">
```

Save photos as WebP, about 1600 px on the long side, under 250 KB each. Write alt text that says what is in the photo.

The wordmark is set in type. The restaurant's logo file is not used. `img/favicon.svg` is a plain letter M made for this concept.

## The forms and the demo inbox

The table request and catering forms check the entry, then save it to `localStorage` in the visitor's browser under the key `mariosTable.concept.inbox`. Nothing leaves the browser. The inbox at `#admin` lists what was saved, with buttons to mark an entry handled, delete it, add a sample or clear the list.

The inbox has no login because it is a demo. In production it would sit behind a real staff login (Jason has used Supabase auth for this), with the entries stored in a database and an email or text sent to the restaurant when a new one arrives.

Availability is not shown anywhere. The concept is not connected to the restaurant's reservation book.

## Where the facts came from

Checked on December 4, 2026:

- Address, 21 W Goethe St, Suite 1-A, Chicago, IL 60610: Toast, OpenTable, Tripadvisor.
- Phone, (312) 944-0199: the restaurant's own site, Tripadvisor, Time Out.
- Dinner hours, Monday to Saturday 4:30 pm to 10:30 pm: the restaurant's own site, OpenTable, Tripadvisor. Sunday closed: Toast, Tripadvisor.
- Pickup hours, 4:30 pm to 10:00 pm, pickup only: Toast.
- Reservations by phone: the restaurant's own site. OpenTable's page says "Not available on OpenTable".
- Chef Mario Stefanini: the restaurant's own site and OpenTable.
- Full bar: OpenTable and Tripadvisor. Cards accepted: the restaurant's own site and OpenTable.
- First floor of a Gold Coast highrise, cross street Dearborn and Goethe: OpenTable and Tripadvisor.

Left off because they could not be confirmed with two sources: opening year, private parties, gift cards, curbside pickup, delivery, corkage or BYO, parking validation, outdoor seating, awards.

## Put it on GitHub Pages

1. Create a new public repository, for example `marios-table-concept`.
2. Copy these files into it, keeping the folders, and push to the `main` branch.
3. In the repository, open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. Keep the empty `.nojekyll` file in the root. If it is missing, add it.
5. Wait a minute or two. The site appears at `https://<account>.github.io/<repository>/`.

All paths are relative, so the site runs from a project address without changes.

## Launch checklist

- [ ] Owner confirms hours, last seating, prices, descriptions and the answers to the questions in the "About this concept" panel.
- [ ] Replace the three photo slots with owner-supplied photos.
- [ ] Remove the concept strip, the "About this concept" panel and the concept line in the footer.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- [ ] Change the page title and description to the restaurant's own.
- [ ] Add LocalBusiness (Restaurant) schema with name, address, phone, hours and menu link.
- [ ] Swap the demo forms for a real backend with a staff login, and send an alert on each new request.
- [ ] Move the inbox behind the login and remove the sample button.
- [ ] Point the domain at the new host and turn on HTTPS.
- [ ] Test on an iPhone and an Android phone: call, table request, pickup link, directions.
