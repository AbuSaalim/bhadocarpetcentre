# Next.js Migration Plan — Bhadohi Carpet Centre (`bhadohicarpetcentre.in`)

> **Stack:** Next.js (App Router) + TypeScript + Static Export (`output: 'export'`)  
> **Location:** `bhadohicarpetcentre-next/` (original static site remains untouched as backup)  
> **Execution Rule:** Ek-ek Phase complete karke browser me verify karenge, phir next Phase par badhenge.

---

## ✅ Completed Setup (Phase 0)
- [x] `bhadohicarpetcentre-next/` scaffolded with Next.js App Router + TypeScript + ESLint
- [x] 94 active/referenced images + `assets/css/`, `assets/fonts/`, `assets/js/` copied to `public/assets/` (excluding unused template folders, PDFs, zip, `three.min.js`, `panolens.min.js`)

---

## 🔹 PHASE 1: Core Config, Global Layout & Shared Components
**Goal:** App boot ho, global CSS/fonts/scripts load hon, aur har page par same Header, Mobile Drawer, Footer, aur Floating WhatsApp chale.

1. **`next.config.ts`:**
   - Set `output: 'export'`, `images: { unoptimized: true }`, `trailingSlash: true` (note: remove `cacheComponents`/`partialPrefetching` if incompatible with `output: 'export'`).
2. **Central Config (`src/data/siteConfig.ts`):**
   - Business name, Thane showroom address (`NH-848, Kalher–Kasheli, Near White House Furniture, Thane 421302`), Bhadohi looms info, email (`info@bhadohicarpetcentre.in`), **WhatsApp / Phone number** (`wa.me/91...` + `tel:` helper), social links, Google Maps URL.
3. **Root Layout (`app/layout.tsx`):**
   - Load Google Fonts (`Cal Sans`, `Golos Text`, `Cinzel`), global CSS (`bootstrap.min.css`, `fontawesome.min.css`, `swiper.min.css`, `venobox.min.css`, `main.css`, `custom-carpet.css`, etc.), default SEO metadata, LocalBusiness JSON-LD schema, aur vendor scripts init.
4. **Shared Components (`app/components/`):**
   - `Preloader.tsx` (optional/lightweight or non-blocking)
   - `Header.tsx` (Typography Brand Logo `BHADOHI CARPET CENTRE` + 7-page `<Link>` navigation + `WhatsApp Inquire` CTA + Mobile menu trigger)
   - `MobileMenu.tsx` (Off-canvas mobile drawer + Thane showroom info)
   - `Footer.tsx` (4-column footer + Thane/Bhadohi address + full-width `BHADOHI` watermark + copyright)
   - `FloatingWhatsApp.tsx` (Bottom-right pulse WhatsApp button + scroll-to-top)

---

## 🔹 PHASE 2: Home Page (`app/page.tsx` — from `index.html`)
**Goal:** Homepage ke saare active sections clean React components me convert hon (jo sections aapne hatwaye hain unhe chhod kar).

1. **Section 1 — Hero Slider (`HeroSlider.tsx`):**
   - 2-slide Swiper hero (`Luxury Carpets & Handloom Rugs in Thane` + `Bespoke Rugs Tailored For Every Thane Home`)
   - Fix SEO: Slide 1 heading ko `<h1>` banana (Slide 2 ko `<h2>`)
   - Left-aligned `.bottom-content` & CTA buttons (`Explore Collections`, `Custom Carpets`) + `3+` / `500+` side cards
2. **Section 2 — About / Heritage (`HomeAbout.tsx`):**
   - Grandfather's legacy intro, Thane showroom highlight, key stats & `About Us` CTA
3. **Section 3 — Weaving Process (`WeavingProcess.tsx`):**
   - `OUR WEAVING HERITAGE` — 4-step loom-to-luxury process (`banner-process.js` / interactive steps)
4. **Section 4 — Featured Collections / Projects (`FeaturedProjects.tsx`):**
   - Carpet showcase cards (`Royal Kashmiri Silk Medallion`, `Modern Abstract Hand-Tufted Rug`, `Timeless Persian Floral Medallion`, `Bespoke Custom Cuts`, etc.) — *3D panorama & `CARPETS` watermark already removed*
5. **Section 5 — Testimonials & Sponsor Strip (`Testimonials.tsx`):**
   - Client reviews (Thane & Mumbai homeowners / designers) + partner/craft strip
6. **Section 6 — Artisan Disciplines & Video/CTA Banner (`ArtisanSection.tsx`):**
   - Master weaver disciplines + `Experience The Magic of Authentic Bhadohi Weaving` banner
7. **Section 7 — Carpet Knowledge & Care (`CarpetCareSection.tsx`):**
   - Buyer tips / care cards linking to `Craftsmanship` & `Collections`

---

## 🔹 PHASE 3: About Us Page (`app/about/page.tsx` — from `about.html`)
1. **Section 1 — Page Header / Breadcrumb:** `About Us` (`<h1>`)
2. **Section 2 — Heritage Story (`AboutStory.tsx`):** Dada ji ke zamane ki legacy + Bhadohi to Thane NH-848 journey
3. **Section 3 — Video / Craft Banner:** Visual weaving banner (without leftover template YouTube link)
4. **Section 4 — Heritage Timeline Carousel (`HeritageTimeline.tsx`):** `1980s` → `1998` → `2012` → `Present` Swiper timeline
5. **Section 5 — Craft Process (`AboutProcess.tsx`):** **Fix:** `about.html` me jo purana *"Antra Architecture process"* dummy text tha, use 100% real Bhadohi Carpet process copy se replace karna
6. **Section 6 — Testimonials & Values (`AboutTestimonials.tsx`):** Artisan welfare, knot density, direct factory pricing

---

## 🔹 PHASE 4: Collections Page (`app/collections/page.tsx` — from `collections.html`)
1. **Section 1 — Page Header:** `Carpet Collections` (`<h1>`)
2. **Section 2 — Interactive Filter & Search (`CollectionsCatalog.tsx`):**
   - React state se live category filtering (`All Collections`, `Kashmiri Silk`, `Hand-Tufted Wool`, `Iranian & Persian`, `Turkish Weave`, `Customized Shapes`, `Shaggy Rugs`, `Wall-to-Wall`) — jQuery Isotope ki zaroorat nahi!
3. **Section 3 — Carpet Product Cards (`src/data/collections.ts`):**
   - Data-driven cards with category badge, material specs, size/customizability info, and dynamic `[Get Quote on WhatsApp]` link (`wa.me/91...`)

---

## 🔹 PHASE 5: Custom Carpets & Wall-to-Wall (`app/custom-carpets/page.tsx` — from `custom-carpets.html`)
1. **Section 1 — Page Header:** `Custom & Wall-to-Wall Carpets` (`<h1>`) — *Fix: duplicate second `<h1>` ko `<h2>` banana*
2. **Section 2 — Bespoke Aada-Teda Intro:** Irregular room shapes, L-shaped sofas, curved bay windows, staircase runners
3. **Section 3 — 4-Step Custom Order Process:** Dimension Assessment → Material Selection → Pattern/Color → Weaving & Delivery
4. **Section 4 — Wall-to-Wall Flooring & FAQ Accordion:** Interactive React FAQ accordion + Direct WhatsApp Sketch Consultation box

---

## 🔹 PHASE 6: Gallery / Lookbook (`app/gallery/page.tsx` — from `gallery.html`)
1. **Section 1 — Page Header:** `Carpet Photo Lookbook` (`<h1>`)
2. **Section 2 — Category Tabs + Data-Driven Grid (`src/data/gallery.ts`):**
   - 58+ client carpet photos (`carpet-1.jpg` to `carpet-58.jpg`) + styled room photos clean JSON/TS array se render hongi (313 KB static HTML ki jagah fast React grid + `loading="lazy"`!)
3. **Section 3 — Lightbox Modal:** Clean React lightbox (zoom + next/prev + direct `Book This Look` WhatsApp CTA)
4. **Section 4 — Live Catalog Request Banner:** Prefilled WhatsApp link for full factory catalog

---

## 🔹 PHASE 7: Craftsmanship & Contact Pages
### 7A. Craftsmanship (`app/craftsmanship/page.tsx` — from `craftsmanship.html`)
1. **Page Header:** `Our Craftsmanship & Buyer's Guide` (`<h1>`)
2. **Pit-Loom (Khadda) & Fiber Grading:** Mulberry Silk vs New Zealand Wool vs Viscose
3. **4-Step Weaving Timeline:** Fiber & Dyeing → Warping → Hand-Knotting (up to 400 KPSI) → Herbal Wash & Binding
4. **Buyer's Purity & Savings Guide:** Zero synthetic test + 40%–60% direct factory savings

### 7B. Contact Us (`app/contact/page.tsx` — from `contact.html`)
1. **Page Header:** `Contact Us` (`<h1>`)
2. **Showroom & Direct Connect Cards:** NH-848 Thane Showroom, Call (`tel:`), WhatsApp (`wa.me`), Email (`info@bhadohicarpetcentre.in`)
3. **Working Inquiry Form (`ContactForm.tsx`):**
   - **Fix:** Dead `#carpet_inquiry_form` ko working React form banana jo validation ke saath formatted WhatsApp message open kare (Name, Phone, Carpet Type, Room Dimensions, Message)
4. **Google Maps Embed:** Thane NH-848 showroom map

---

## 🔹 PHASE 8: Final SEO, Performance & Static Export Verification
- [ ] Per-page `metadata` (Title, Description, Canonical, OpenGraph) on all 7 routes
- [ ] `robots.txt` & `sitemap.xml` updated for clean Next.js routes
- [ ] `npm run build` (`out/` static export) with 0 TypeScript / ESLint / build errors
- [ ] Local preview check across Desktop & Mobile viewports
