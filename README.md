# Mario's Table website concept

A concept redesign for Mario's Table, the Italian restaurant at 21 W Goethe St, Suite 1-A, Chicago. Built by Jason Kemp to show what a new site could do. It is not the restaurant's live site. Nothing here books a table, takes an order or charges a card.

Every page shows this note: "Concept by Jason Kemp. Not the business's live site. Nothing here books or charges."

## What it shows

The restaurant's current site (mariostable.com, on Toast) already has online ordering, online booking for up to six, a loyalty program, a specials board and good photos. This concept keeps all of that on Toast and fixes how guests get to a table:

- A "Book a table" card on the first screen. Up to six guests opens the restaurant's own Toast booking. Seven or more becomes a large party request, which today is phone only.
- Mario up front, with his photo and the restaurant's own words about pulling up a seat at his table.
- This week's specials board and Two-fer Tuesdays on the home page.
- The restaurant's photos next to the dishes, on the home page and above the menu.
- The full dinner menu as text, with a search box. Pickup stays on Toast.
- The loyalty program on the home page.
- Catering trays with prices and an inquiry form.
- Hours, address and phone on every page, with an open or closed line that follows Chicago time.
- A bar of four buttons on phones: call, book, pickup, directions.

## Folder map

```
index.html      All pages and all page copy. One file, switched by the address hash.
css/site.css    All styles. Colors and fonts are the variables at the top.
js/site.js      Hours, links, menu data, forms, the demo inbox and the page switcher.
img/            The restaurant's photos (WebP) and favicon.svg.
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
- `phoneDisplay` and `phoneHref`: the phone number as shown and as dialed.
- `onlineMax`: the largest party that books online on Toast. Bigger groups get the large party form.
- `maxParty`: the top of the guest list in the forms.
- `links.toast`: the Toast pickup page.
- `links.reserve`: the restaurant's booking page with the Toast reservation box.
- `links.rewards`: the Toast loyalty signup.
- `links.directions`: the Google Maps link.

The script writes the phone number and links into the page on load. The same values are also typed into `index.html` as a fallback, so search and replace there too if they change. The hours sentences in the home page facts row, the footer and the pickup band are plain text in `index.html`.

## How to edit the menu

The `MENU` and `TRAYS` lists in `js/site.js` hold every dish. Each item has a name `n`, a price `p` and an optional description `d`. Leave `p` empty to show no price.

Names and prices were read from the restaurant's Toast pickup menu on December 4, 2026. Dine-in prices were not checked. Confirm all of it with the kitchen before launch.

## Photos

Every photo was taken from the restaurant's own site, mariostable.com, on December 5, 2026, so the preview looks like the restaurant. They are resized to 1400 px and saved as WebP. None should go live without the owner's sign-off. Replace each with the owner's original file before launch.

| File | Shows | Status |
| --- | --- | --- |
| `img/mario.webp` | Mario Stefanini at the bar with a glass of red wine | replace with owner-supplied photo before launch |
| `img/burrata.webp` | Burrata plate | replace with owner-supplied photo before launch |
| `img/shrimp-scampi.webp` | Shrimp scampi over angel hair | replace with owner-supplied photo before launch |
| `img/spaghetti-meatballs.webp` | Spaghetti and meatballs | replace with owner-supplied photo before launch |
| `img/pizza-bianco.webp` | White pizza | replace with owner-supplied photo before launch |
| `img/goethe-manhattan.webp` | The Goethe Manhattan cocktail | replace with owner-supplied photo before launch |
| `img/braised-polenta.webp` | A braised dish over polenta | replace with owner-supplied photo before launch |
| `img/veal-saltimbocca.webp` | Veal saltimbocca | replace with owner-supplied photo before launch |
| `img/chicken-limone.webp` | Chicken limone | replace with owner-supplied photo before launch |
| `img/mussels.webp` | Mussels in white wine | replace with owner-supplied photo before launch |
| `img/shrimp-broccoli-shells.webp` | Shells with shrimp and broccoli | replace with owner-supplied photo before launch |
| `img/eggplant-caprese.webp` | Eggplant caprese | replace with owner-supplied photo before launch |
| `img/sausage-peppers.webp` | Sausage and peppers | replace with owner-supplied photo before launch |
| `img/grilled-fish.webp` | Grilled fish with vegetables | replace with owner-supplied photo before launch |
| `img/beet-salad.webp` | Red and golden beet salad | replace with owner-supplied photo before launch |
| `img/dessert.webp` | Layered cake with a strawberry | replace with owner-supplied photo before launch |

Mario's photo shows an identifiable person. Get his OK before the concept is shared beyond the restaurant.

The wordmark is set in type. The restaurant's logo file is not used. `img/favicon.svg` is a plain letter M made for this concept.

## The forms and the demo inbox

The table request and catering forms check the entry, then save it to `localStorage` in the visitor's browser under the key `mariosTable.concept.inbox`. Nothing leaves the browser. The inbox at `#admin` lists what was saved, with buttons to mark an entry handled, delete it, add a sample or clear the list.

The inbox has no login because it is a demo. In production it would sit behind a real staff login (Jason has used Supabase auth for this), with the entries stored in a database and an email or text sent to the restaurant when a new one arrives.

The "Book online" buttons open the restaurant's real Toast booking page. The concept does not show availability itself.

## Where the facts came from

Checked on December 4, 2026:

- Address, 21 W Goethe St, Suite 1-A, Chicago, IL 60610: Toast, OpenTable, Tripadvisor.
- Phone, (312) 944-0199: the restaurant's own site, Tripadvisor, Time Out.
- Dinner hours, Monday to Saturday 4:30 pm to 10:30 pm: the restaurant's own site, OpenTable, Tripadvisor. Sunday closed: Toast, Tripadvisor.
- Pickup hours, 4:30 pm to 10:00 pm, pickup only: Toast.
- Online booking on Toast for parties up to 6, larger parties by phone, no strollers: the restaurant's own reservations page, read in a browser on December 5, 2026.
- Specials board, Two-fer Tuesdays, loyalty program, "Casual Italian, est. 1995", the About text and the 2007 NBC feature: the restaurant's own site, December 5, 2026. These come from one source, the owner's own site, so confirm them.
- Owner Mario Stefanini: the restaurant's own site and OpenTable.
- Full bar: OpenTable and Tripadvisor. Cards accepted: the restaurant's own site and OpenTable.
- First floor of a Gold Coast highrise, cross street Dearborn and Goethe: OpenTable and Tripadvisor.

Left off because they could not be confirmed: the Two-fer Tuesdays deal, private parties, gift cards, curbside pickup, delivery, corkage or BYO, parking validation, outdoor seating, awards.

## Put it on GitHub Pages

1. Create a new public repository, for example `marios-table-concept`.
2. Copy these files into it, keeping the folders, and push to the `main` branch.
3. In the repository, open Settings, then Pages. Under "Build and deployment" choose "Deploy from a branch", pick `main` and `/ (root)`, and save.
4. Keep the empty `.nojekyll` file in the root. If it is missing, add it.
5. Wait a minute or two. The site appears at `https://<account>.github.io/<repository>/`.

All paths are relative, so the site runs from a project address without changes.

## Launch checklist

- [ ] Owner confirms hours, last seating, prices, descriptions and the answers to the questions in the "About this concept" panel.
- [ ] Replace the preview photos with the owner's originals, and get Mario's OK for his photo.
- [ ] Get the Two-fer Tuesdays details and set up one place to edit the specials board.
- [ ] Remove the concept strip, the "About this concept" panel and the concept line in the footer.
- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- [ ] Change the page title and description to the restaurant's own.
- [ ] Add LocalBusiness (Restaurant) schema with name, address, phone, hours and menu link.
- [ ] Swap the demo forms for a real backend with a staff login, and send an alert on each new request.
- [ ] Move the inbox behind the login and remove the sample button.
- [ ] Point the domain at the new host and turn on HTTPS.
- [ ] Test on an iPhone and an Android phone: call, book online, large party request, pickup link, directions.
