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
The contact form posts to [FormSubmit](https://formsubmit.co), which forwards each enquiry to `info@gemmis.org`.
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
- Edit **`findme/data.js`** to set the address, phone, WhatsApp, opening hours, social links and team members. Empty fields are hidden.
- Each team member gets their own card, link (`findme.gemmis.org/#their-id`) and "Save contact" button that downloads a vCard.
- `featured` names the person whose full card the page opens on (currently Ayotunde Oso); set it to `''` to open on the company card.
- The "Share this card" QR code is generated in the browser with the MIT-licensed [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (`findme/vendor/qrcode.js`).
- `findme.gemmis.org` is served by the Vercel project; `vercel.json` routes that hostname's home page to `findme/index.html`.

## ⚖️ License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
*Developed by Antigravity AI for GEMMIS LIMITED.*
