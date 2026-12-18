"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import "swiper/css";
import "swiper/css/effect-fade";

interface HeroSlide {
  bg: string;
  subHeading: string;
  titleLine1: string;
  titleLine2: string;
  desc: string;
  ctaLabel: string;
  ctaHref: string;
  statNumber: string;
  statTitleLine1: string;
  statTitleLine2: string;
  statDetails: string[];
  thumb: string;
  thumbAlt: string;
}

const SLIDES: HeroSlide[] = [
  {
    bg: "/assets/img/rooms/hall-living-silk.jpg",
    subHeading: "THANE'S PREMIER CARPET SHOWROOM • DIRECT FROM BHADOHI LOOMS",
    titleLine1: "Luxury Carpets &",
    titleLine2: "Handloom Rugs in Thane",
    desc: "Since our grandfather's era. Shop Kashmiri Silk, Iranian, Turkish, Hand-Tufted Wool, Shaggy & Imported carpets at our Thane showroom (NH-848, Near White House Furniture).",
    ctaLabel: "Explore Catalogues",
    ctaHref: "/catalogues/",
    statNumber: "3+",
    statTitleLine1: "Generations of",
    statTitleLine2: "Master Craftsmanship",
    statDetails: [
      "100% Pure Silk & Wool",
      "Bespoke Custom Sizes",
      "Worldwide Delivery",
    ],
    thumb: "/assets/img/rooms/bedroom-tufted-modern.jpg",
    thumbAlt: "Master Bedroom Carpet",
  },
  {
    bg: "/assets/img/rooms/custom-curved-lounge.jpg",
    subHeading: "CUSTOM CARPETS & WALL-TO-WALL FLOORING IN THANE",
    titleLine1: "Bespoke Rugs Tailored",
    titleLine2: "For Every Thane Home",
    desc: "Custom Aada-Teda shapes, L-shaped sofa rugs, staircase runners & wall-to-wall carpets across Thane & Mumbai — woven precisely to your room dimensions.",
    ctaLabel: "Custom Carpets",
    ctaHref: "/custom-carpets/",
    statNumber: "500+",
    statTitleLine1: "Bespoke Carpets",
    statTitleLine2: "Custom Crafted",
    statDetails: [
      "Irregular Room Cuts",
      "Wall-to-Wall Fitting",
      "Color Matched Designs",
    ],
    thumb: "/assets/img/rooms/wall-to-wall-suite.jpg",
    thumbAlt: "Wall to Wall Luxury Suite",
  },
];

export default function HeroSlider() {
  const [sliderReady, setSliderReady] = useState(false);
  const swiperRef = useRef<SwiperType | null>(null);

  const runSlideAnimations = useCallback((swiper: SwiperType) => {
    const activeSlide = swiper.slides[swiper.activeIndex];
    if (!activeSlide) return;

    const els = activeSlide.querySelectorAll<HTMLElement>("[data-animation]");
    els.forEach((el) => {
      const anim = el.getAttribute("data-animation") || "";
      const delay = el.getAttribute("data-delay") || "0ms";
      const duration = el.getAttribute("data-duration") || "1200ms";

      el.style.opacity = "1";
      el.style.animationDelay = delay;
      el.style.animationDuration = duration;
      el.classList.remove("antra-animation", anim);
      // Force reflow to restart CSS keyframe animation on slide change
      void el.offsetWidth;
      el.classList.add("antra-animation", anim);
    });
  }, []);

  useEffect(() => {
    const startSlider = () => {
      setSliderReady(true);
      if (swiperRef.current) {
        runSlideAnimations(swiperRef.current);
        swiperRef.current.autoplay?.start();
      }
    };

    const onPreloadDone = () => {
      window.setTimeout(startSlider, 80);
    };

    window.addEventListener("bhadohi:preload-done", onPreloadDone);

    // If preloader already finished (e.g., client-side navigation back to Home)
    const preloaderEl = document.querySelector(".preloader");
    let fallbackTimer: ReturnType<typeof setTimeout> | null = null;
    if (!preloaderEl) {
      fallbackTimer = setTimeout(startSlider, 80);
    }

    return () => {
      window.removeEventListener("bhadohi:preload-done", onPreloadDone);
      if (fallbackTimer) clearTimeout(fallbackTimer);
    };
  }, [runSlideAnimations]);

  return (
    <section className={`slider-section ${sliderReady ? "slider-ready" : ""}`}>
      <div className="antra-slider swiper-container">
        <Swiper
          modules={[Autoplay, EffectFade, Pagination, Navigation]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          speed={1500}
          loop
          grabCursor
          autoplay={{
            delay: 7000,
            disableOnInteraction: false,
          }}
          pagination={{
            el: ".antra-swiper-pagination",
            clickable: true,
          }}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChangeTransitionStart={(swiper) => {
            runSlideAnimations(swiper);
          }}
        >
          {SLIDES.map((slide, idx) => (
            <SwiperSlide key={slide.subHeading}>
              <div className="slider-item">
                <div
                  className="bg-img"
                  style={{ backgroundImage: `url('${slide.bg}')` }}
                ></div>
                <div className="container slider-container">
                  <div className="slider-content-wrap">
                    <div className="slider-content">
                      <div className="section-heading white-content">
                        <h4
                          className="sub-heading"
                          data-animation="antra-fadeInDown"
                          data-delay="400ms"
                          data-duration="1200ms"
                        >
                          {slide.subHeading}
                        </h4>
                        {idx === 0 ? (
                          <h1
                            className="section-title cursor-effect"
                            data-animation="antra-fadeInDown"
                            data-delay="600ms"
                            data-duration="1200ms"
                          >
                            {slide.titleLine1} <br /> {slide.titleLine2}
                          </h1>
                        ) : (
                          <h2
                            className="section-title cursor-effect"
                            data-animation="antra-fadeInDown"
                            data-delay="600ms"
                            data-duration="1200ms"
                          >
                            {slide.titleLine1} <br /> {slide.titleLine2}
                          </h2>
                        )}
                      </div>
                      <div className="bottom-content">
                        <div
                          className="antra-desc"
                          data-animation="antra-fadeInUp"
                          data-delay="500ms"
                          data-duration="1200ms"
                        >
                          <p>{slide.desc}</p>
                        </div>
                        <div
                          className="antra-btn"
                          data-animation="antra-fadeInUp"
                          data-delay="700ms"
                          data-duration="1200ms"
                        >
                          <Link
                            href={slide.ctaHref}
                            className="tl-primary-btn white-btn"
                          >
                            {slide.ctaLabel}{" "}
                            <span className="icon">
                              <i className="fa-regular fa-arrow-right"></i>
                            </span>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className="slider-element-wrap"
                  data-animation="antra-fadeInRight"
                  data-delay="800ms"
                  data-duration="1200ms"
                >
                  <div className="slider-element">
                    <h3 className="element-title">{slide.statNumber}</h3>
                    <span>
                      {slide.statTitleLine1} <br /> {slide.statTitleLine2}
                    </span>
                    <p>
                      {slide.statDetails.map((line, i) => (
                        <span
                          key={line}
                          style={{
                            display: "block",
                            marginBottom: i < 2 ? "4px" : 0,
                          }}
                        >
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>
                  <div className="slider-thumb">
                    <img src={slide.thumb} alt={slide.thumbAlt} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="antra-swiper-pagination"></div>
      </div>
    </section>
  );
}
