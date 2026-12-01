# Alberto Clocks — Read Me

## Run the website
1. Extract the ZIP.
2. Open a terminal in this folder.
3. Run `python -m http.server 8000`.
4. Visit `http://localhost:8000`.

You can also use VS Code Live Server. Do not open the HTML by double-clicking if the browser blocks JSON fetch requests.

## Files
- `index.html` — single-page website
- `style.css` — responsive styling and animations
- `app.js` — filtering, modal, visitor counter, ticker and contact form
- `assets/products.json` — sample product catalogue and price data
- `PROJECT_REPORT.md` — project documentation, diagrams and tests
- `TESTING_CHECKLIST.md` — quick verification list

## Assumptions to confirm before submission
- The assignment brief describes Alberto Watch Company, so this project is a watch and clock website (not a clothing website).
- The brief does not supply verified email, telephone, branch address, actual inventory or prices. Current contact details and PKR prices are demonstration placeholders. Replace them with authorized, correct information.
- The displayed store area is Clifton, Karachi, Pakistan. The Google Maps link is a general search link, not a verified company pin.
- Product images are remotely loaded from Unsplash. Internet access is required for images and Google Fonts.
- The visitor counter is local to each browser. It is not a central visitor analytics system.
- The location ticker asks for geolocation permission. If permission is denied, date/time and the store city still display.
- Contact submission prepares an email using the visitor's default email client. It does not submit to a company server.
- The product names, descriptions and prices are sample catalogue content and must be verified.

## Suggested submission checks
Test desktop and mobile layouts, category filters, every product popup, price list, contact form, ticker and visitor counter. The assignment brief also asks for a demonstration video; record a short walkthrough after testing this project and include it separately if required by your instructor.
