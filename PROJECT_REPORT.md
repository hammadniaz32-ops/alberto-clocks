# ALBERTO CLOCKS — PROJECT REPORT

## 1. Project overview
**Project title:** Alberto Clocks Responsive Single-Page Website  
**Project type:** Front-end web application / eProject  
**Purpose:** Present a watch and clock retailer's collections, product information, indicative pricing, technology, gallery, store details and customer support in a responsive single-page experience.

## 2. Problem definition
Alberto Watch Company is described in the supplied brief as a full-service watch repair, appraisal and retail store. The website must provide a visually appealing, responsive single-page portal with product categories (including Vintage, Luxury and Smart Watches), product details in popup windows, a price list, gallery, store locator, About Us and Contact Us information. It must also show a visitor count and a continuously scrolling date/time/location ticker.

## 3. Objectives
- Build a responsive single-page website suitable for desktop, tablet and mobile.
- Present watch and clock products grouped by collection.
- Allow visitors to filter collections and open product detail popups.
- Provide an indicative price list for all sample products.
- Present technology, gallery, store, company and support sections.
- Demonstrate visitor counting and a live scrolling ticker.
- Supply source code, data, setup instructions and test cases.

## 4. Design specifications
**Visual direction:** Editorial luxury aesthetic using deep forest green, warm ivory and muted gold; Playfair Display headings and DM Sans body copy; large product photography; hover transitions and fade-in card presentation.

**Page structure:** Header/navigation → Hero → Introduction → Product collections → Technology → Gallery → Store locator → About → Price list → Contact → Footer and ticker.

**Responsive behaviour:** Four product columns on wide screens, two on medium screens and one on narrow screens. Navigation becomes a collapsible mobile menu. Modal layout changes to a vertical layout on small screens.

## 5. Functional modules
1. **Navigation:** Anchor-based single-page navigation with active/hover states and mobile menu.
2. **Product catalogue:** Reads `assets/products.json`; category buttons filter all products.
3. **Product detail popup:** Displays product image, category, type, description and price.
4. **Price list:** Automatically renders the full catalogue and prices from JSON data.
5. **Gallery:** Responsive photo gallery.
6. **Technology:** Descriptions of automatic, light-powered and connected watch technologies.
7. **Store locator:** Store address summary and external Google Maps search link.
8. **Visitor count:** Increments a browser-local counter using localStorage. This is a per-browser demo counter, not a shared server-wide analytics count.
9. **Date/time/location ticker:** Updates local date/time every second. It requests HTML5 geolocation permission; if granted, it appends approximate coordinates. If permission is denied or unavailable, the ticker continues with Karachi as the displayed store city.
10. **Contact form:** Validates required fields and opens the visitor's default email application with a pre-filled message. It does not send or store messages on a server.

## 6. Data design
The product catalogue is stored in `assets/products.json`. Each product record contains:
- `id`: unique numeric identifier
- `name`: product name
- `brand`: displayed brand
- `category`: collection used by the category filter
- `price`: indicative price in PKR
- `type`: movement/style label
- `desc`: popup description
- `image`: product image URL
- `tag`: short catalogue label

## 7. Flowchart
```mermaid
flowchart TD
 A[Visitor opens website] --> B[Load HTML, CSS and JavaScript]
 B --> C[Read products.json]
 C --> D[Display collections and price list]
 D --> E{Visitor action}
 E -->|Choose category| F[Filter product cards]
 F --> D
 E -->|Select product| G[Open product detail popup]
 G -->|Close popup| D
 E -->|Contact form| H[Validate form]
 H --> I[Open email application]
 E -->|Navigation link| J[Scroll to selected section]
```

## 8. Data Flow Diagram (Level 0)
```mermaid
flowchart LR
 V[Website visitor] -->|Category choice / product click / enquiry| W((Alberto Clocks Website))
 W -->|Product catalogue request| P[(products.json)]
 P -->|Product data and prices| W
 W -->|Product details / price list / page content| V
 W -->|Visit count| L[(Browser localStorage)]
 L -->|Stored count| W
 W -->|Contact enquiry draft| E[Visitor email application]
```

## 9. Hardware and software requirements
**Hardware from supplied brief:** Intel Core i3/i5 or higher, 8 GB RAM or above, colour SVGA display, 500 GB disk, mouse and keyboard.

**Software:** Windows, current Chrome/Edge/Firefox/Safari; HTML5, CSS3, JavaScript and JSON. The implementation uses plain HTML/CSS/JavaScript and JSON data and does not require a build step or database.

## 10. Test data and test cases
The supplied catalogue contains eight sample products across Luxury, Vintage, Smart Watches and Clocks. Prices are demo values in PKR and must be confirmed before real business use.

| ID | Test | Expected result |
|---|---|---|
| T01 | Open `index.html` via local server | Home page and navigation load |
| T02 | Select Luxury filter | Only Luxury products display |
| T03 | Select Vintage filter | Only Vintage products display |
| T04 | Select a product card | Detail popup shows matching product |
| T05 | Close popup / press Escape | Popup closes |
| T06 | View price list | All eight products and prices appear |
| T07 | Resize to mobile width | Layout and navigation adapt |
| T08 | Reload in same browser | Visitor counter increments |
| T09 | Allow geolocation | Ticker may append coordinates |
| T10 | Deny geolocation | Site remains usable; city ticker remains |
| T11 | Submit incomplete contact form | Browser required-field validation appears |
| T12 | Submit valid contact form | Email app opens with prepared message |

## 11. Installation instructions
1. Extract the project ZIP to a folder.
2. Open a terminal/command prompt in the extracted `Alberto_Clocks_Project` folder.
3. Run `python -m http.server 8000` (Python 3 required).
4. Open `http://localhost:8000` in Chrome, Edge or Firefox.
5. Internet access is required for Google Fonts and remote Unsplash photographs. The product catalogue and website code are local.
6. Geolocation works on localhost or a secure HTTPS website and requires visitor permission.

## 12. Limitations and assumptions
- The supplied assignment does not provide confirmed company contact details, exact store address, actual stock or official prices. The address, telephone, email and product prices in this demonstration are placeholders/sample data and must be replaced with verified company information.
- Product names and catalogue items are demonstration content, not a representation of confirmed stock or brand affiliation.
- The map link searches for watch stores in Clifton, Karachi; it is not a verified pin for an Alberto branch.
- The visitor count is stored only in the current browser profile and can be reset by clearing browser storage.
- The contact form uses `mailto:`; a production website should use a secure server-side form service.
- Product photographs are loaded from Unsplash URLs and require internet access.
- A screen-recorded demonstration video and live hosted URL are not included in this source ZIP; they can be prepared after the project is opened and tested.

## 13. Conclusion
The delivered front-end prototype implements the main requirements of the Alberto Clocks eProject brief: responsive single-page layout, categorized catalogue, product popups, pricing, gallery, technology information, store section, About/Contact sections, visitor counter and continuous date/time/location ticker. Replace all placeholder business details and verify catalogue content before final academic or commercial submission.
