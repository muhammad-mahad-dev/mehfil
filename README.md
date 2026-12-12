# Mehfil

A multi-page storefront for a zero-proof Pakistani botanical drinks brand, built with plain HTML, CSS and JavaScript. No frameworks and no backend.

Live site: https://muhammad-mahad-dev.github.io/mehfil/

## Pages
- `index.html` - home page, seven flavours with a switch between 250ml bottle 4-packs and 330ml cans
- `bundles.html` - build a 12, 16, 24 or 48-pack bundle, with bundle savings and a subscribe-and-save option
- `about.html` - the brand story
- `contact.html` - contact details and a message form

## Features
- Shopping bag drawer that remembers your items after a refresh (localStorage)
- Bundle savings of 10%, 15% and 20%, plus 15% off when subscribing
- Free shipping over Rs. 3,000, otherwise Rs. 250
- Responsive layout for phones and desktops

## Run it
Download the folder and open `index.html` in a browser. No install needed.

## Folder structure
```
index.html, bundles.html, about.html, contact.html
css/style.css
js/data.js      flavours, prices, bundle sizes
js/main.js      bag drawer, home page, contact form
js/bundles.js   bundle builder
images/         product photos
favicon.svg, favicon.ico, apple-touch-icon.png   site icon
```

## Notes
The design started as Google Stitch mockups, and I rebuilt it by hand in plain HTML, CSS and JavaScript. The product photos were AI-generated. Orders and the contact form are demos and do not send anything.
