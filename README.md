<div align="center">
<img src="images/logo-hd.png" alt="Na We Farm Logo" width="110" />
<h1>Na We Farm</h1>
<p><strong>From Salone Soil, To Your Door</strong></p>
<p>
<em>A lightweight, mobile-first e-commerce platform connecting rural Sierra Leonean farmers directly with Freetown homes, students, and cookeries.</em>
</p>

<p>
<img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
<img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
<img src="https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="Vanilla JS" />
<img src="https://img.shields.io/badge/Hosting-GitHub_Pages-1A5D1A?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages" />
<img src="https://www.google.com/search?q=https://img.shields.io/badge/Backend-Zero_Database\_(localStorage)-4CAF50%3Fstyle%3Dfor-the-badge" alt="Zero Backend" />
</p>
</div>

## Project Overview

**Na We Farm** was designed and engineered by a 5-student team at **Limkokwing University of Creative Technology, Freetown, Sierra Leone** for **Demo Week** and **A3 Portfolio** presentation.

* **The Problem:** Farmers in **Waterloo, Makeni, Bo, and Kenema** harvest fresh produce daily but lose most of their profit to middlemen and transport barriers. Meanwhile, Freetown buyers pay inflated prices for imported food and spend hours in crowded markets without knowing how fresh their food is.

* **The Solution:** A fast, zero-database web application optimized for low-data connections and **Tecno / Infinix** smartphones. Buyers browse fresh Salone produce, filter by district or food category, calculate Freetown area delivery fees, and submit orders via **Cash on Delivery**, **Orange Money**, or **WhatsApp**.

## Key Features

* **8 Responsive Pages:** Home, Shop Produce, Our Farmers, How It Works, Basket / Checkout, About Us, Contact, and Demo Account.

* **Live Shop Search & Dual Filtering (`shop.html`):** Filter **19+ Salone items** in real time by keyword, food category (`Vegetables`, `Fruits`, `Rice & Grains`, `Fish`), and farming district (`Waterloo`, `Makeni`, `Bo`, `Kenema`).

* **Farmer Directory with Search (`farmers.html`):** Search **8 partner farmers** by name, area, or crop and jump directly to their district's produce.

* **Persistent Basket & Delivery Calculator (`checkout.html`):** Saves cart items in `localStorage`, updates quantities live, calculates area delivery fees (`Waterloo NLe 20`, `Lumley NLe 25`, `Congo Town NLe 25`, `Aberdeen NLe 30`, `Kissy NLe 35`), and validates `+232` Sierra Leone phone numbers.

* **Login-Free 3-Role Demo Account (`account.html`):**

  * **Shopper Mode:** Default Freetown delivery area + saved Order History with 1-tap Reorder.

  * **Business / Cookery Mode:** Automatic **10% bulk discount** on 5+ units per item + 1-click Weekly Cookery Bundle.

  * **Farmer Mode:** Publish new produce listings with client-side compressed **photo uploads** straight to `shop.html`.

* **Live Contact, Email & WhatsApp (`contact.html`):** Interactive **Google Maps** hub view (Wilkinson Road, Freetown), **Formspree** email delivery, and pre-filled **WhatsApp (`wa.me`)** messaging.

* **Bonus Dark Mode Toggle:** Persists user theme preference across all pages via `localStorage`.

## Brand & Design System

| Token | Hex Value | Usage | 
| ----- | ----- | ----- | 
| **Deep Green** | `#1A5D1A` | Primary brand, sticky header accents, primary buttons, footer | 
| **Fresh Green** | `#4CAF50` | Secondary highlights, active nav underline, WhatsApp CTA, bulk savings | 
| **Warm Yellow** | `#FFC107` | `"Fresh Today"` badges, star ratings, district pills | 
| **Page Background** | `#F8F9F5` | Clean light green-white page canvas | 
| **Body Text** | `#1E1E1E` | High-contrast readable body copy | 
| **Error Red** | `#D32F2F` | Checkout & contact form validation errors | 

* **Typography:** `Poppins` Bold (headings & NLe prices) + `Inter` Regular (body copy)

## Project Structure

```
na-we-farm/
├── index.html                 # 1. Home (Hero, Area Selector, Featured Produce, Farmer of the Week)
├── shop.html                  # 2. Shop Produce (Live Search, Category & District Filters)
├── farmers.html               # 3. Our Farmers (Farmer Search + District Filter + 8 Profiles)
├── how-it-works.html          # 4. How It Works (3-Step Flow, Delivery Fees, Payment Options)
├── checkout.html              # 5. Basket / Checkout (localStorage Cart, Area Fee, +232 Validation)
├── about.html                 # 6. About Us (Mission, Impact KPIs, Salone Story)
├── contact.html               # 7. Contact (Web3Forms Email, WhatsApp, Google Maps Hub)
├── account.html               # 8. Demo Account (Shopper, Business/Cookery, Farmer + Photo Upload)
├── css/
│   ├── style.css              # Global design system, sticky header, product cards, footer, dark mode
│   ├── home.css               # Home page hero & sections
│   ├── shop.css               # Shop search & filter pills
│   ├── farmers.css            # Farmer hero, search bar & profile grid
│   ├── how-it-works.css       # Steps & Freetown fee table
│   ├── checkout.css           # Cart panel, totals & form validation
│   ├── about.css              # Mission hero & KPI cards
│   ├── contact.css            # Contact grid & Google Maps container
│   └── account.css            # 3-role switcher tabs & panels
├── js/
│   ├── data.js                # 19 products, 8 farmers, delivery fees & role helpers
│   ├── main.js                # Shared cart badge, dark mode, mobile drawer, toast
│   ├── shop.js                # Live search + category & district filtering
│   ├── farmers.js             # Live farmer search + district filtering
│   ├── cart.js                # Cart CRUD, bulk discount, fee calculator & +232 validation
│   ├── contact.js             # Formspree API, WhatsApp sender & Google Maps loader
│   └── account.js             # 3-role logic, order history & client-side photo compression
├── images/
│   ├── logo.png               # Header & favicon mark (Option 4)
│   ├── logo-hd.png            # 512x512 logo for README & A3 Portfolio Boards
│   ├── heroes/                # Compressed Salone farm & market hero banners
│   ├── products/              # 19 studio produce photos
│   └── farmers/               # 8 Salone farmer portraits
├── TESTING_CHECKLIST.md       # Desktop & Tecno/Infinix mobile QA checklist
├── DEPLOYMENT_GUIDE.md        # GitHub Pages & Demo Week QR code instructions
├── A3_PORTFOLIO_CONTENT.md    # Content for Limkokwing A3 Portfolio Boards
└── README.md                  # Project documentation

```

## Installation & Usage

### Run Locally

1. Clone the repository:

   ```
   git clone https://github.com/<your-username>/na-we-farm.git
   cd na-we-farm
   
   ```

2. Open `index.html` directly in any browser, or start a local server:

   ```
   python3 -m http.server 8000
   
   ```

   Then visit `http://localhost:8000`.

### Connect Free Email & WhatsApp (Optional)

1. **Email Notifications (`js/contact.js`):** Create a free form at [formspree.io](https://formspree.io/) (50 free submissions/month) and paste your form endpoint URL (`https://formspree.io/f/YOUR_ID`) into `FORMSPREE_ENDPOINT`.

2. **WhatsApp Orders (`js/contact.js` & `js/cart.js`):** Replace `23276123456` with your Freetown business WhatsApp number.

3. **Google Maps Custom Markers (`js/contact.js`):** The embedded Google Map works out of the box; optionally add a Google Maps JavaScript API key to `GOOGLE_MAPS_API_KEY` for custom markers.

### Deploy to GitHub Pages

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for step-by-step GitHub Pages hosting and Demo Week QR code setup.

## Collaborators (Group of 5 — Limkokwing University, Freetown)

| Role | Student Name | GitHub Handle | Owned Pages & Files | Key Responsibilities | 
| ----- | ----- | ----- | ----- | ----- | 
| **Person 1 — Team Lead** | `[Student 1 Name]` | `@[github-handle-1]` | `index.html`, `about.html`, `css/style.css`, `css/home.css`, `css/about.css` | Design system, sticky header/footer, dark mode, Home & About pages | 
| **Person 2 — Shop Lead** | `[Student 2 Name]` | `@[github-handle-2]` | `shop.html`, `css/shop.css`, `js/shop.js`, `js/data.js` | 19-item Salone catalog, live search, category & district filter logic | 
| **Person 3 — Cart Lead** | `[Student 3 Name]` | `@[github-handle-3]` | `checkout.html`, `css/checkout.css`, `js/cart.js` | `localStorage` basket, delivery fee calculator, `+232` validation, bulk discount | 
| **Person 4 — Farmers Lead** | `[Student 4 Name]` | `@[github-handle-4]` | `farmers.html`, `how-it-works.html`, `css/farmers.css`, `css/how-it-works.css`, `js/farmers.js` | 8 Salone farmer profiles, farmer search & district filter, 3-step delivery guide | 
| **Person 5 — QA, Contact & Deploy** | `[Student 5 Name]` | `@[github-handle-5]` | `contact.html`, `account.html`, `js/contact.js`, `js/account.js`, `TESTING_CHECKLIST.md`, `DEPLOYMENT_GUIDE.md` | Contact form (Formspree + WhatsApp), Google Maps, Demo Account, QA testing, GitHub Pages & QR code | 

### Team Git Workflow

```
git checkout -b feature/<your-page-name>
git add .
git commit -m "Update <page-name> layout and JS logic"
git push origin feature/<your-page-name>

```

Open a Pull Request into `main` for review by **Person 1 (Team Lead)** before Demo Week deployment.

## Credits & Acknowledgments

* **Limkokwing University of Creative Technology (Freetown, Sierra Leone)** — Project Brief & Demo Week Supervision

* **Sierra Leonean Partner Farmers** across Waterloo, Makeni, Bo, and Kenema

* **Fonts:** [Poppins](https://fonts.google.com/specimen/Poppins) & [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts