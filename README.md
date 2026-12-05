# Sri Padmavati Restaurant (SPR) - Royal Vegetarian Dining
### Location: Thiruvannamalai, Tamil Nadu (Near Arunachaleswara Temple)

Brand palette: logo maroon `#650709` (deep `#3d0406`) on predominantly white surfaces, with the existing gold kept as a secondary accent. Palette tokens are in `tailwind.config.js` and `src/index.css`.

A modern, responsive, light-themed royal vegetarian restaurant web application built according to the **Sri Padmavati Restaurant Website Development Plan** and optimized for **Mobile Devices (App layout), Tablets, Laptops, Desktops, and All Browsers**.

---

## ⭐ Guest Reviews

The `/reviews` page shows the site's built-in guest reviews from `src/data/siteReviews.js`. No API
key or third-party service is needed. Edit that file to add, remove or update the reviews and the
average rating and review count on the page recalculate automatically. Visitors can also use
"Share Your Experience" to add a review from the page; those reviews are stored in the visitor's
browser (localStorage) and can be removed there. For a shared/public review system, connect the
form to a backend or form service.

The navigation bar is sticky on all pages and auto-hides on scroll down / reappears on scroll up.

---

## 🔎 SEO

The site uses `https://sripadmavatirestaurant.com` as its canonical domain. Override it by setting
`VITE_SITE_URL` in `.env` if you deploy to a different domain.

- `src/components/Seo.jsx` sets a unique title, description, canonical URL and Open Graph / Twitter
  card for every route.
- `index.html` contains static Open Graph fallback tags and `Restaurant` JSON-LD structured data
  (name, address, geo coordinates, phone, opening hours and Google Maps link).
- `public/robots.txt` and `public/sitemap.xml` list all eight public routes. Submit the sitemap to
  Google Search Console after deployment.
- Referenced food, ambience and temple images were converted to WebP (originals are kept as
  backups), and below-the-fold images use `loading="lazy"` and `decoding="async"`.

---

## 🧊 Procedural 3D Dishes (img2threejs)

Three signature dishes have code-only procedural Three.js models generated with the
[img2threejs](https://github.com/img2threejs/img2threejs) skill (`v2.0.1`, installed for OpenCode at
`~/.config/opencode/skills/img2threejs`):

- Medhu Vadai
- Ghee Roast Dosa / Ghee Dosai
- Biryani dishes

Generated factories live in `src/generated/` and are rendered by
`src/components/Img2ThreeDishViewer.jsx`, which is lazy-loaded from the menu's 3D quick view.
Other dishes keep the existing WebGL viewer in `src/components/Dish3DViewer.jsx`.

The models are **stylized approximations**, not photo-matched reconstructions: a vision-capable
model was not available to complete img2threejs's reference/screenshot fidelity gates. The
reproducible specs, PBR evidence, state files and screenshots are in `.img2threejs/`. Rebuild a
model with:

```bash
bash .img2threejs/build_dish.sh dosa      # or medu-vada / biryani
```

---

## 📁 Image Directory Structure (Easy Modification & Alteration)

All images used across the website are organized into dedicated, human-readable subfolders inside the root **`Images/`** directory. You can easily view, replace, or modify any image directly:

```
Images/
  ├── Banners/                   <-- Widescreen Landscape Promotional Banners
  │     ├── Banner-1.png         (Real Taste of Pure Veg)
  │     ├── Banner-2.png         (Diwali & Festival Specials)
  │     ├── Banner-3.png         (Temple Proximity / Special Feasts)
  │     └── Banner-4.png         (Girivalam Yatri Energy Packs)
  │
  ├── Logo/                      <-- Restaurant Brand Logos & Icons
  │     ├── logo.svg
  │     ├── logo.png
  │     └── logo-192.png
  │
  ├── Menu/                      <-- 27 Pure Vegetarian Food Dish Photos
  │     ├── podi-thatte-idli.jpg
  │     ├── ghee-pongal.jpg
  │     ├── medu-vada.jpg
  │     ├── poori-masala.jpg
  │     ├── ghee-roast-dosa.jpg
  │     ├── podi-masala-dosa.jpg
  │     ├── onion-rava-dosa.jpg
  │     ├── paneer-butter-dosa.jpg
  │     ├── maharaja-royal-thali.jpg
  │     ├── temple-puliyodarai.jpg
  │     ├── bisibelebath.jpg
  │     ├── temple-curd-rice.jpg
  │     ├── shahi-paneer-kofta.jpg
  │     ├── dal-makhani.jpg
  │     ├── veg-dum-biryani.jpg
  │     ├── butter-garlic-naan.jpg
  │     ├── paneer-malai-tikka.jpg
  │     ├── crispy-corn.jpg
  │     ├── dahi-puri.jpg
  │     ├── girivalam-yatri-pack.jpg
  │     ├── sabudana-khichdi.jpg
  │     ├── sakkarai-pongal.jpg
  │     ├── elaneer-payasam.jpg
  │     ├── shahi-tukda.jpg
  │     ├── ghee-rava-kesari.jpg
  │     ├── degree-filter-kaapi.jpg
  │     ├── rose-badam-milk.jpg
  │     └── tender-coconut.jpg
  │
  ├── Temple/                    <-- Sacred Arunachaleswara Temple Photos
  │     └── temple-gopuram.jpg   (Your uploaded Raja Gopuram photo)
  │
  └── Ambience/                  <-- Dining Sanctuary & Hygiene Photos
        ├── dining-hall.jpg
        ├── family-enclave.jpg
        └── clean-kitchen.jpg
```

> **💡 How to Modify Any Image:**
> Simply replace any image file inside `Images/Menu/`, `Images/Banners/`, `Images/Temple/`, or `Images/Logo/` with your updated image using the same file name, and the website will automatically display your new image without touching code!

---

## 🌟 Key Features & Implementation Highlights

### 1. 🖼️ Landscape Banner Slider (Below Menu Bar)
- Displays your 4 landscape banners from `Images/Banners/` (`Banner-1.png`, `Banner-2.png`, `Banner-3.png`, `Banner-4.png`).
- **Zero typed text overlay**: Allows your pre-designed artwork, Diwali specials, and food graphics to be seen clearly without obstruction.
- **Landscape Filled**: Edge-to-edge widescreen aspect ratio (`16:7` / `21:8`), auto-sliding every 4.5 seconds with navigation controls and active dots.
- Clicking any banner opens the online order page ([`/order`](file:///home/sri/Documents/SPR-Web/src/pages/Order.jsx)).

### 2. 📱 Dual Layout: Mobile App & Desktop Web Experience
- **Mobile Experience (App Layout)**:
  - Bottom navigation bar (`Home`, `Menu`, `Order` with live counter badge, `Girivalam`, `Contact`).
  - Slide-out bottom sheet cart drawer with quick item addition, quantity stepper, and preparation notes.
  - PWA Ready (`manifest.json`, mobile meta tags, app icons).
- **Desktop & Laptop Experience (Web Layout)**:
  - Expansive royal navbar with menu alignment perfected for laptop screens (1024px – 1440px).
  - Dedicated `/order` route with a **split dual-column layout** (catalog on left, live sticky bill & WhatsApp checkout on right).

### 3. 🌿 100% Pure Vegetarian Green & Royal Light Palette
- **Beach Sand**: `#F4EBDD`
- **Pure White**: `#FFFFFF`
- **Emerald Veg Green**: `#1B5E20`, `#16A34A`, `#15803D`, `#2E7D32`
- **Temple Gold**: `#C5A059` / `#D8C6A0`

### 4. 🍛 Dedicated Food Ordering System (`/order`)
- Comprehensive pure vegetarian menu with Tamil & English dish names, spice meters, and Jain markers.
- Order type selector: `Takeaway`, `Delivery` (in Thiruvannamalai), or `Dine-in` (Table number).
- Automatic formatted WhatsApp message generator sending directly to the SPR Hotline (`+91 94432 15678`).

---

## 🚀 Running the Project

### Development Server:
```bash
npm run dev
# Starts server at http://localhost:3000/
```

### Production Build:
```bash
npm run build
npm run preview
```
