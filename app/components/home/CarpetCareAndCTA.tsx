"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { getWhatsAppUrl } from "@/data/siteConfig";

const GUIDES = [
  {
    img: "/assets/img/rooms/bedroom-shaggy-cozy.jpg",
    alt: "Bedroom Silk & Wool Guide",
    category: "Silk vs Wool",
    title: "Best Carpets for Thane Homes: Kashmiri Silk vs Pure Wool Rugs",
    href: "/craftsmanship/",
    desc: "Understanding knot count, natural sheen, foot-traffic durability, and texture variations for each space.",
  },
  {
    img: "/assets/img/rooms/custom-curved-lounge.jpg",
    alt: "Irregular Room Sizing Guide",
    category: "Custom Sizing",
    title: "Custom Carpets in Thane: Measuring Irregular (Aada-Teda) Rooms",
    href: "/custom-carpets/",
    desc: "Step-by-step room measurement guide to order carpets cut to exact curved and angular contours.",
  },
  {
    img: "/assets/img/rooms/office-boardroom-carpet.jpg",
    alt: "Carpet Care & Office Guide",
    category: "Care & Cleaning",
    title: "Monsoon & Humid-Climate Care Guide for Silk & Shaggy Carpets",
    href: "/craftsmanship/",
    desc: "How to preserve pure silk luster, vacuum wool rugs correctly, and treat accidental spills safely.",
  },
];

const ROOM_STRIP_ROW1 = [
  "/assets/img/rooms/hall-living-silk.jpg",
  "/assets/img/rooms/bedroom-tufted-modern.jpg",
  "/assets/img/rooms/hall-persian-royal.jpg",
  "/assets/img/rooms/custom-curved-lounge.jpg",
];

const ROOM_STRIP_ROW2 = [
  "/assets/img/rooms/wall-to-wall-suite.jpg",
  "/assets/img/rooms/dining-persian-room.jpg",
  "/assets/img/rooms/bedroom-shaggy-cozy.jpg",
  "/assets/img/rooms/staircase-runner-foyer.jpg",
];

export default function CarpetCareAndCTA() {
  const waUrl = getWhatsAppUrl(
    "Hello Bhadohi Carpet Centre, I am interested in your carpets."
  );

  return (
    <>
      <section className="blog-section pt-150 fade-wrapper tl-bg-color">
        <div className="container container-2">
          <div className="row section-heading-wrap fade-top">
            <div className="shape">
              <img
                src="/assets/img/shapes/section-heading.png"
                alt="shape"
                width={480}
                height={120}
              />
            </div>
            <div className="col-lg-4 col-md-12">
              <div className="section-heading mb-0">
                <span className="sub-heading">CARPET KNOWLEDGE &amp; CARE</span>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0">
                <h2 className="section-title cursor-effect title-2">
                  Expert Guides on <span>Carpets, Rugs &amp; Maintenance</span>
                </h2>
              </div>
            </div>
          </div>

          <div className="blog-carousel swiper fade-top">
            <Swiper
              modules={[Autoplay]}
              loop
              grabCursor
              speed={900}
              autoplay={{ delay: 4000, disableOnInteraction: false }}
              spaceBetween={24}
              breakpoints={{
                320: { slidesPerView: 1 },
                768: { slidesPerView: 2 },
                1024: { slidesPerView: 3 },
              }}
            >
              {GUIDES.map((post) => (
                <SwiperSlide key={post.title}>
                  <div className="post-card">
                    <div className="post-thumb">
                      <img
                        src={post.img}
                        alt={post.alt}
                        width={420}
                        height={300}
                        loading="lazy"
                      />
                      <span className="category">{post.category}</span>
                    </div>
                    <div className="post-content">
                      <ul className="post-meta">
                        <li>Bhadohi Guide</li>
                        <li>
                          By <span>Master Weaver</span>
                        </li>
                      </ul>
                      <h3 className="title">
                        <Link href={post.href}>{post.title}</Link>
                      </h3>
                      <p>{post.desc}</p>
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>

      <div className="gallary-section overflow-hidden">
        <div className="gallary-text">
          <span>CARPETS</span>
        </div>
        <div className="gallary-wrap wrap-1">
          <div className="gallery-scroll-wrap">
            {[...ROOM_STRIP_ROW1, ...ROOM_STRIP_ROW1].map((img, i) => (
              <div key={`${img}-${i}`} className="gallary-scroll-item">
                <Link href="/gallery/">
                  <img
                    src={img}
                    alt="Bhadohi Carpet Showcase"
                    width={420}
                    height={320}
                    loading="lazy"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="gallary-wrap gallery-scroll-direction-ltr">
          <div className="gallery-scroll-wrap align-items-start">
            {[...ROOM_STRIP_ROW2, ...ROOM_STRIP_ROW2].map((img, i) => (
              <div key={`${img}-${i}`} className="gallary-scroll-item">
                <Link href="/gallery/">
                  <img
                    src={img}
                    alt="Bhadohi Carpet Room"
                    width={420}
                    height={320}
                    loading="lazy"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="newsletter-section pb-130 overflow-hidden tl-bg-color fade-wrapper">
        <div
          className="bg-shape"
          style={{
            backgroundImage: "url('/assets/img/shapes/newsletter-shape.png')",
          }}
        ></div>
        <div className="container">
          <div className="newsletter-wrap">
            <div className="section-heading text-center fade-top">
              <span className="sub-heading">DIRECT FACTORY INQUIRIES</span>
              <h2 className="section-title cursor-effect">
                Visit Our Thane Showroom or <span>Book a Home Visit</span>
              </h2>
              <p className="fade-top">
                Visit us near White House Furniture, NH-848 (Kalher&ndash;Kasheli
                Bridge, Thane). Or chat on WhatsApp for sample books, custom
                room measurements, and direct factory quotes.
              </p>
            </div>
            <div className="text-center mt-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tl-primary-btn"
                style={{
                  padding: "16px 40px",
                  fontSize: "17px",
                  borderRadius: "4px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <i
                  className="fa-brands fa-whatsapp me-2"
                  style={{ fontSize: "22px" }}
                ></i>{" "}
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
