# GEMMIS LIMITED - Institutional Financial & Strategy Consultancy

![GEMMIS LIMITED Hero](assets/img/hero.jpg)

## 🏛️ About GEMMIS LIMITED
GEMMIS LIMITED is a premier consultancy firm providing elite financial advisory, corporate finance, and strategic business solutions. We serve a diverse clientele ranging from global corporations to high-growth SMEs and startups, particularly focusing on the Nigerian and broader African markets.

## 💼 Core Service Divisions
The platform showcases 12 specialized service practices:
1.  **Financial Advisory & Strategy**: Planning, modeling, and restructuring.
2.  **Corporate Finance**: M&A, capital raising, and IPO readiness.
3.  **Accounting & Reporting**: IFRS implementation and audit readiness.
4.  **Tax Advisory**: Strategic tax planning and international structuring.
5.  **Risk & Governance**: ERM, internal audit, and fraud prevention.
6.  **Treasury Management**: Cash flow and FX risk optimization.
7.  **Performance Analytics**: KPI dashboards and profitability analysis.
8.  **Investment & Wealth**: Portfolio management and estate planning.
9.  **Digital Transformation**: ERP implementation and AI process automation.
10. **Project Finance**: Infrastructure modeling and PPP advisory.
11. **SME & Startup Advisory**: Fundraising and Nigeria market entry.
12. **Specialized Niches**: Oil & Gas, Fintech, and ESG reporting.

## 🚀 Technology Stack
- **Structure**: Semantic HTML5
- **Styling**: Vanilla CSS3 (Custom Design System)
- **Logic**: ES6+ JavaScript
- **Aesthetics**: Glassmorphism, Responsive Grid, Smooth Animations
- **Assets**: Custom AI-generated high-fidelity imagery

## ✉️ Contact Form
The contact form posts to [FormSubmit](https://formsubmit.co), which forwards each enquiry to `info@gemmis.org`. It also emails the sender an automatic confirmation; edit its text in `company.autoReply` in `findme/data.js`.

## 🗂️ Contact details: one source of truth
**`findme/data.js` holds the company's phone, emails, opening hours (with the public-holiday note) and location, plus the contact card and staff login links.** Everything else is filled in from it:
- **findme** reads it directly in the browser.
- **The main site** (`index.html`, `privacy.html`, `terms.html`) marks each spot that shows a contact detail with `<!-- data:... -->` … `<!-- /data -->`, including the search-engine data, the contact form's address and its auto-reply.

To change a detail:
1. Edit `findme/data.js`.
2. Run `node sync-data.js`. It rewrites every marked spot and rebuilds `findme/p`.
3. Commit the changed files.

Don't edit the text between markers by hand: the next sync overwrites it. A pull-request check (`node sync-data.js --check`) fails if a page doesn't match `data.js`, and the deploy runs the sync too. The list of markers is at the top of `sync-data.js`. Use one wherever you add a contact detail to a page.
The **first** submission sends an activation email to that inbox: click the link in it once, or no further enquiries will be delivered.
To use a different provider, change the form's `action` in `index.html` (and the `endpoint` line in `script.js`).

## 🛠️ Getting Started
To run this project locally:
1. Clone the repository: `git clone https://github.com/GAJETOso/GEMMIS_Website.git`
2. Navigate to the directory: `cd GEMMIS_Website`
3. Serve the folder (e.g. `python3 -m http.server`) and open http://localhost:8000.

## 🌐 Live Site & Deployment
The site is live at **[gemmis.org](https://gemmis.org)**. Every push to `main` deploys it to GitHub Pages via `.github/workflows/static.yml`, which publishes only the site files. The domain is registered with Cloudflare, and its DNS points to GitHub Pages.

## 📇 findme.gemmis.org
A mobile contact card and directions page lives in `findme/` (also at gemmis.org/findme/).
- Edit **`findme/data.js`** to set the address, phone, WhatsApp, opening hours, social links and team members. Empty fields are hidden. Then run `node sync-data.js` (see above), which also updates the main site.
- `findme.gemmis.org` opens on the company card; its QR code points to gemmis.org.
- Each team member gets their own card at **`findme.gemmis.org/<id>`** (e.g. `findme.gemmis.org/ayotunde-oso`), with its own link preview, QR code and "Save contact" button that downloads a vCard. Old `#<id>` links still work.
- **After adding, removing or renaming a person (or editing `findme/index.html`), run `node sync-data.js`** and commit `findme/p/`. It writes the page behind each `/<id>` link (by running `findme/build.js`). The pull-request check fails if you forget.
- `featured` names the person whose full card the page opens on (currently Ayotunde Oso); set it to `''` to open on the company card.
- The "Share this card" QR code is generated in the browser with the MIT-licensed [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (`findme/vendor/qrcode.js`).
- `findme.gemmis.org` is served by the Vercel project; `vercel.json` routes that hostname's home page to `findme/index.html` and `/<id>` to `findme/p/<id>.html`.

## ⚖️ License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Developed by Antigravity AI for GEMMIS LIMITED.*
