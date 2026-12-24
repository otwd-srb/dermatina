# Dermatina M&J: design notes

## Brand
Leather and fur workshop in Thessaloniki, est. 1984 (date from the logo). Sells jackets, bags and fur; also repairs. The site should feel like walking up to the cutting table: material first, few words.

## Thesis
The leather is the picture. Product photos are cropped close enough to read grain, zips and stitching, then open to the whole piece.

## Colours (theme colour schemes)
| Name | Value | Role |
|---|---|---|
| White | #FFFFFF | Page |
| Ink | #1A1A1A | Text |
| Oxblood | #4B1320 | Buttons, fur section, footer |
| Gold | #D3A03A | Workshop band, buttons on oxblood. Taken from the logo |
| Photo backdrop | #F1EAE5 | Image tiles only, matches the product photography |

## Type
Commissioner (OFL), self-hosted in `assets/`, Latin and Greek. Flared cut for headings (500), plain cut for text (400, 600). One family, so Greek and English pages look the same. Any replacement must cover Greek.

## Layout
Page width 1400px. Square corners. 12px horizontal grid gap. Section spacing `--dm-block`. Text sits left; supporting copy sits bottom-right of large headings.

## Components
- **Leather rail** (`dm-leather-rail`): home opening. Each strip has its own focus point and zoom in the editor. Keep to 6 to 9 strips, ordered by colour.
- **Swing tag** (`.dm-tag`): white box with name and price on photos.
- **Stitch** : dashed underline for links and dashed rules in product accordions. Not used as decoration.
- **Other colours** (`dm-other-colours`): links products that share the `custom.model` metafield.
- **Breadcrumbs** follow the main menu.

## Do
- Use real product photos, with the same pale backdrop.
- Keep prices visible wherever a product is shown.

## Don't
- No rounded cards, shadows, badges or labels above headings.
- No claims about origin, delivery or returns without the client's confirmation.

## Motion
Only in answer to the visitor: rail strips open on hover, focus or tap. No scroll reveals. Respects reduced motion.

## Logo, mobile header, pop-up

- Logo: gold PNG on transparent, in Shopify Files (`dermatina-logo.png`). 80px wide on desktop, 64px on mobile, 150px in the footer. White, sand or oxblood behind it, never on gold.
- Mobile header (up to 989px): cart and account left, logo centred, search and menu right. The menu slides in from the right.
- Rows that scroll sideways on phones always show a progress bar, a counter and arrows (`<dm-scroller>`).
- Newsletter pop-up: dialog on desktop, bottom sheet on phones so the page stays readable. Never on cart, account or policy pages.
- Workshop photos come from the client's Facebook page, posted since 2024. No customers' faces.
