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
<img src="https://img.shields.io/badge/Hosting-Netlify-00C7B7?style=for-the-badge&logo=netlify&logoColor=white" alt="Netlify" />
<img src="https://img.shields.io/badge/Forms-Formspree-E5122E?style=for-the-badge&logo=formspree&logoColor=white" alt="Formspree" />
</p>
</div>

## QR LINKS
<img width="1960" height="785" alt="QR" src="https://github.com/user-attachments/assets/2602f0e8-258a-4922-9258-41cd8fdd6c0b" />
 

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

 
 
## Collaborators (Group of 5 — Limkokwing University, Freetown)

| Role | Student Name | GitHub Handle | Owned Pages & Files | Key Responsibilities | 
| ----- | ----- | ----- | ----- | ----- | 
| **Person 1 — Team Lead** | `SEPTIMUS MOHAMED KAMARA` | [@0l0-5](https://github.com/0l0-5) | `index.html`, `about.html`, `css/style.css`, `css/home.css`, `css/about.css` `did the A3 documentation` | Design system, sticky header/footer, dark mode, Home & About pages `did the A3 documentation` | 
| **Person 2 — Shop Lead** | `MARIAN NGOBEH` | [@marianngobeh200-web](https://github.com/marianngobeh200-web) | `shop.html`, `css/shop.css`, `js/shop.js`, `js/data.js` `figma design` | 19-item Salone catalog, live search, category & district filter logic ` did figma design` | 
| **Person 3 — Cart Lead** | `BINTA JALLOH` | [@jallohbintas959-hash](https://github.com/jallohbintas959-hash) | `checkout.html`, `css/checkout.css`, `js/cart.js` | `localStorage` basket, delivery fee calculator, `+232` validation, bulk discount | 
| **Person 4 — Farmers Lead** | `EDWINA NICOLE` | [@blessedbbyedn247-tech](https://github.com/blessedbbyedn247-tech) | `farmers.html`, `how-it-works.html`, `css/farmers.css`, `css/how-it-works.css`, `js/farmers.js` | 8 Salone farmer profiles, farmer search & district filter, 3-step delivery guide | 
| **Person 5 — QA, Contact & Deploy** | `FANTA MARION BANGURA` |  [@fantamarionb-art](https://github.com/fantamarionb-art) | `contact.html`, `account.html`, `js/contact.js`, `js/account.js`, `TESTING_CHECKLIST.md`, `DEPLOYMENT_GUIDE.md` | Contact form (Formspree + WhatsApp), Google Maps, Demo Account, QA testing, Netlify & QR code | 

 

 

## Credits & Acknowledgments

* **Limkokwing University of Creative Technology (Freetown, Sierra Leone)** — Project Brief & Demo Week Supervision

* **Sierra Leonean Partner Farmers** across Waterloo, Makeni, Bo, and Kenema

* **Fonts:** [Poppins](https://fonts.google.com/specimen/Poppins) & [Inter](https://fonts.google.com/specimen/Inter) via Google Fonts


## Website Pages

*  HOME PAGE
  <img width="1920" height="3028" alt="home page" src="https://github.com/user-attachments/assets/f77ef1ba-76e7-4293-a760-f360ae623224" />

##


*  SHOP PAGE
  <img width="1920" height="4562" alt="shop" src="https://github.com/user-attachments/assets/98294f05-232b-4fd9-904d-23c7eb57bfd6" />

##


*  FARMERS PAGE
   <img width="1920" height="2695" alt="farmers" src="https://github.com/user-attachments/assets/470a53bd-ea11-4cf8-9c13-69845eddc480" />

##

*  HOW-IT-WORKS PAGE
   <img width="1920" height="1856" alt="how-it-works" src="https://github.com/user-attachments/assets/f50bce59-89af-4b54-bda5-2b29edd25c63" />

##


*  ABOUT PAGE
   <img width="1920" height="1746" alt="about us" src="https://github.com/user-attachments/assets/f70e5032-cb50-4ff5-b617-641275bce4c8" />

##


*  CONTACT PAGE
   <img width="1920" height="1640" alt="contact page" src="https://github.com/user-attachments/assets/c1729c17-bbfd-4a86-9f78-fb51f79c73af" />

##

*  ACCOUNT PAGE
   <img width="1920" height="1281" alt="account page" src="https://github.com/user-attachments/assets/818b332c-ad8e-45e3-96d3-31f1679261d5" />

##

*  CART PAGE
   <img width="1920" height="1536" alt="cart or basket page" src="https://github.com/user-attachments/assets/9396911c-c220-4e91-ad10-89145c1aee29" />
