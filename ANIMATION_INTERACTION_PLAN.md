# Next.js Animations, Preloader, Cursor & Carousels Plan (Approach 1)

> **Approach:** Clean React + Official NPM Libraries (`gsap`, `split-type`, `swiper`, `lenis`) — zero jQuery, 100% App Router & Static Export compatible.  
> **Execution Rule:** Ek-ek Phase execute karke verify karenge; har phase ke baad **`go`** bolne par next phase start hoga.

---

## 🔹 PHASE A1: Install Libraries & Global Sticky Header + Preloader
1. **Install NPM Packages (`bhadohicarpetcentre-next/`):**
   - `gsap` (Core + `ScrollTrigger`)
   - `split-type` (Character/line splitting for headings & preloader)
   - `swiper` (Carousels & Hero fade slider)
   - `lenis` (Smooth momentum scrolling like `ScrollSmoother`)
2. **Sticky Header `.fixed` Behavior (`app/components/Header.tsx`):**
   - Scroll par `.primary-header` par `.fixed` class toggle karna (exact `main.js` lines 130–162 behavior) aur header height preserve karna.
3. **Preloader Component (`app/components/Preloader.tsx`):**
   - Exact `.preloader` markup (`BHADOHI` `SplitType` text + 8 vertical `.preloader-gutters .bar` bars).
   - GSAP timeline: loading bar sweep → smooth fade-out → `BHADOHI` character drop/reveal → Hero slider trigger callback (`onPreloadComplete`).

---

## 🔹 PHASE A2: Custom Mouse Follower / Cursor & Smooth Scroll
1. **Custom Cursor (`app/components/CustomCursor.tsx`):**
   - Exact `.mt-cursor` + `.mt-cursor-view` DOM elements (`main.js` lines 249–325).
   - `requestAnimationFrame` lerp (`0.35` smoothing) mouse tracking (`--tl-cx`, `--tl-cy`).
   - `.cursor-effect` headings par `cursor-lg cursor-blend` mix-blend enlargement.
   - `.antra-hover-view` elements par "View" cursor state.
   - Route change (`usePathname()`) par listeners cleanly re-attach karna (desktop devices only, touch devices par disabled).
2. **Smooth Scroll (`app/components/SmoothScroll.tsx`):**
   - `Lenis` smooth momentum scroll synced with `gsap.ticker` aur `ScrollTrigger.update()`, route change par top reset.

---

## 🔹 PHASE A3: Global GSAP Scroll Animations (`ScrollTrigger` + `SplitType`)
1. **Scroll Animation Provider (`app/components/GsapScrollProvider.tsx`):**
   - Har route change (`usePathname()`) par `gsap.context()` me initialize + unmount par `ctx.revert()` cleanup:
   - **`[data-text-animation]` (`SplitType`):** `fade-in-right` / char-by-char scroll reveal on all section sub-headings.
   - **`.fade-wrapper` & `.fade-top`:** Staggered fade-up scroll reveal on cards and headings.
   - **`.slide-anim`:** Directional slide-in (`left` / `right` / `bottom`) with `data-delay` & `data-offset`.
   - **`.pin-inner` & `.pin-box`:** `Custom Carpets` page par sticky left sidebar (`ScrollTrigger` pin on desktop).
   - **Image & Background Parallax:** Subtle scrub parallax on `.scroll-img` / `[data-parallax]` elements.
2. **Odometer Count-Up (`app/components/CountUp.tsx`):**
   - `About Us` page par `40+` Years of Weaving Mastery ka smooth scroll-triggered count-up (`0` → `40`).

---

## 🔹 PHASE A4: Hero Fade Slider & Entrance Animations
1. **Hero Slider Upgrade (`app/components/home/HeroSlider.tsx`):**
   - `swiper/react` (`EffectFade`, `Autoplay`, `Pagination`, `Navigation`) with `speed={1500}` and `loop={true}`.
   - Exact `[data-animation="antra-fadeInDown" / "antra-fadeInUp" / "antra-fadeInRight"]` CSS animation classes (`animation.css`) with `data-delay` & `data-duration` triggered after preloader and on every slide change (`slider-ready`).
   - Exact `.slider-navigation` prev/next buttons & `.antra-swiper-pagination`.

---

## 🔹 PHASE A5: Home & Inner Page Carousels + Infinite Marquee
1. **Home Page Carousels:**
   - `FeaturedProjects.tsx` → `.project-carousel` (`Swiper` 3-4 slides responsive + drag/grab cursor)
   - `TestimonialsAndSponsors.tsx` → `.sponsor-carousel` (`Swiper` continuous 6-logo responsive slider)
   - `CarpetCareAndCTA.tsx` → `.blog-carousel` (`Swiper` 3-card responsive carousel)
   - **Room Strip Marquee (`.gallary-section`):** Continuous infinite horizontal marquee (`wrap-1` RTL & `gallery-scroll-direction-ltr` LTR, exact `carouselTicker` feel).
2. **About Us Carousels (`app/about/page.tsx` & `AboutInteractive.tsx`):**
   - `.history-carousel` (`1980s` → `Present` `Swiper` carousel)
   - `.gallary-carousel` (`Carpets In Luxury Rooms` `Swiper` carousel with `.swiper-prev` / `.swiper-next`)
3. **Craftsmanship Banner Process (`CraftsmanshipInteractive.tsx`):**
   - `.banner-process-carousel` (`Swiper` 4-column responsive + interactive hover/click full-width background image switching, exact `banner-process.js` behavior).

---

## 🔹 PHASE A6: GSAP Hover Effects & Final Polish
1. **Interactive Hover Lists (`featureHoverGSAP` style):**
   - Home `ArtisanSection.tsx` (`.team-item`), About `AboutInteractive.tsx` (`.award-item`), Craftsmanship `CraftsmanshipInteractive.tsx` (`.feature-item`) par active highlight + smooth GSAP image/text transition.
2. **Final Verification:**
   - `npm run lint` (0 errors)
   - `npm run build` (`out/` static export)
   - Verify no stuck `opacity: 0` elements and clean route transitions across all 7 pages.
