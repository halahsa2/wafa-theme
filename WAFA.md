# Wafa theme — Twilight package

The full Wafa store design as Salla Twilight templates, built on Theme Raed.
Design reference: https://claude.ai/artifact/NfjK54zQkxjK1o6vwimB9n

Nothing here has been run in a Salla store yet. Expect a short round of fixes in your demo store (see "Check in preview").

## What's in the package

```
twilight.wafa.json                     settings (34) + home components (6)  → merge into twilight.json
tailwind.wafa.js                       colours, fonts, sizes, ratios        → merge into tailwind.config.js theme.extend
src/locales/wafa.ar.json, wafa.en.json all Wafa copy, Arabic + English      → merge the "wafa" key into ar.json / en.json

src/views/components/header/header.twig   top bar + header (replaces Raed's)
src/views/components/footer/footer.twig   footer + floating WhatsApp (replaces Raed's)
src/views/components/home/wafa-*.twig      6 home sections
src/views/components/wafa/                 shared partials
  head.twig            fonts + colour variables
  topbar.twig          announcement bar, links to WhatsApp
  contact-links.twig   WhatsApp / Instagram / email / hours
  product-help.twig    "سؤال عن المقاس؟" box, message pre-filled with the product name
  whatsapp-float.twig  floating button, mobile only
  icon.twig            line icons

src/views/pages/product/index.twig     collection page (replaces Raed's)
src/views/pages/product/single.twig    product page (replaces Raed's)
src/views/pages/page-single.twig       static pages → routes About and Made-to-order by slug (replaces Raed's)
src/views/pages/wafa/about.twig        About page
src/views/pages/wafa/made-to-order.twig  Made-to-order request page (sends to WhatsApp)

src/assets/styles/wafa.css             all Wafa styles, incl. overrides for Salla's web components and the cart
```

## Install

1. Create the theme from Raed (`salla theme create`), or work in your existing Raed copy.
2. Copy `src/` over it, keeping paths. Files marked "replaces Raed's" overwrite Raed's version; keep a git commit before, so you can diff.
3. Merge `twilight.wafa.json`, `tailwind.wafa.js` and the two locale files as noted above. Make sure `.twig` files are in Tailwind's `content` paths.
4. Import `wafa.css` after Raed's main stylesheet.
5. In `layouts/master.twig`, one line inside `<head>`, right after `{% hook 'head:start' %}`:
   `{% include 'components.wafa.head' %}`
   (The top bar is included by the header and the floating WhatsApp button by the footer, so nothing else in the master changes.)
6. `salla theme preview`.

## Set up in the Salla dashboard

- **Theme settings:** WhatsApp number (international format without +), Instagram, email, reply hours, top bar text, colours, shipping note, About and Made-to-order photos, and the looks for the made-to-order page.
- **Home page:** add the six Wafa sections in the design screen and fill them in.
- **Pages (الصفحات التعريفية):** create "عن وفاء" with slug `about-us` (the designer's story goes in its content), and "تفصيل حسب الطلب" with slug `made-to-order`. If you use other slugs, set them in the theme settings.
- **Menus:** header menu: collections, evening dresses, made to order, about. Footer menu: size guide, shipping, returns, contact.
- **Products:** product code (W011) in SKU; fabric line in the subtitle; sizes and colours as product options; 3:4 photos.

## How the made-to-order form works

Salla has no form builder for custom requests, so the form sends to WhatsApp. On submit it builds a message from the chosen looks and fields and opens a chat with Wafa's number. The customer attaches inspiration photos in that chat. Nothing is stored on the site. If you later want requests saved, replace the submit handler with a call to your own endpoint or a Salla app.

## Check in preview (assumptions to confirm)

Confirmed from Raed's source: `{% extends "layouts.master" %}`, `{% component 'header.header' %}`, dot-notation includes (`pages.partials.product.options`), `theme.settings.get()`, `store.logo|cdn()`, `salla-slider type="thumbs"`, `salla-add-product-button`, `salla-quantity-input`, `salla-products-list` (source / source-value / sort-by / filters-Results), `salla-filters`, `salla-breadcrumb`, `salla-search`, `salla-user-menu`, `salla-cart-summary`, `salla-localization-modal`, `custom-main-menu`.

Not confirmed, check these first:
- Settings field formats: `color`, `number`, `image`, `textarea`, and whether `collection` works in theme settings (used for `wafa_mto_looks`). If collections aren't allowed there, move the looks to a home component and read them from a category instead.
- `link('wishlist')` for the wishlist URL, `salla.wishlist.toggle(id)`, `is_page('index')`.
- `product.subtitle`, `page.description`, `store.description`.
- `salla-payments` and `salla-menu source="footer"` in the footer.
- `salla-cart-summary` icon slot name, and the `.s-*` class names in `wafa.css` (inspect the rendered components and adjust).
- That `trans()` returns your merged `wafa.*` keys.

## Photo guidelines for Wafa

- Home hero: landscape ~2400×1000, model on the left, plain backdrop on the right.
- Products: 3:4 portrait, same backdrop across the collection.
- Evening looks: 2:3 portrait, head and hem inside the frame.
- Details: 4:5 close-ups.
