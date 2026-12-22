"use client";

import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const PROJECTS = [
  {
    img: "/assets/img/rooms/hall-living-silk.jpg",
    alt: "Kashmiri Silk Living Hall Carpet",
    tags: ["Kashmiri Silk", "Hand-Knotted"],
    title: "Royal Kashmiri Silk Medallion",
    spec1: "High Knot Density",
    spec2: "Living Room Showcase",
    href: "/catalogues/",
  },
  {
    img: "/assets/img/rooms/bedroom-tufted-modern.jpg",
    alt: "Modern Hand-Tufted Bedroom Carpet",
    tags: ["Hand Tufted", "Pure Wool"],
    title: "Modern Abstract Hand-Tufted Rug",
    spec1: "New Zealand Wool",
    spec2: "Master Bedroom Showcase",
    href: "/catalogues/",
  },
  {
    img: "/assets/img/rooms/hall-persian-royal.jpg",
    alt: "Formal Drawing Room Carpet",
    tags: ["Persian Style", "Traditional"],
    title: "Timeless Persian Floral Medallion",
    spec1: "Rich Heritage Dyes",
    spec2: "Master Drawing Room",
    href: "/catalogues/",
  },
  {
    img: "/assets/img/rooms/custom-curved-lounge.jpg",
    alt: "Custom Curved Lounge Carpet",
    tags: ["Custom Shape", "Aada-Teda Cut"],
    title: "Bespoke Curved & Angular Rug",
    spec1: "Custom Engineered",
    spec2: "Architectural Villa",
    href: "/custom-carpets/",
  },
  {
    img: "/assets/img/rooms/wall-to-wall-suite.jpg",
    alt: "Wall-to-Wall Luxury Bedroom Suite",
    tags: ["Wall-to-Wall", "Plush Cushion"],
    title: "Luxury Fitted Wall-to-Wall",
    spec1: "Seamless Installation",
    spec2: "Presidential Suite",
    href: "/custom-carpets/",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="project-section pt-130 tl-bg-color fade-wrapper">
      <div
        className="bg-shape"
        style={{
          backgroundImage: "url('/assets/img/shapes/project-shape-1.png')",
        }}
      ></div>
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
              <span className="sub-heading">FEATURED CREATIONS</span>
            </div>
          </div>
          <div className="col-lg-8 col-md-12">
            <div className="section-heading section-heading-2 mb-0">
              <h2 className="section-title cursor-effect title-2">
                Carpets Staged in <span>Thane Bedrooms, Halls</span> &amp; Suites
              </h2>
              <p className="mb-0">
                From Hiranandani Estate penthouses to Vasant Vihar living halls
                and boutique commercial suites across Thane &amp; Mumbai, see how
                our handwoven and imported carpets transform real rooms.
              </p>
            </div>
          </div>
        </div>

        <div className="project-carousel swiper fade-top">
          <Swiper
            modules={[Autoplay]}
            loop
            grabCursor
            speed={900}
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            spaceBetween={24}
            breakpoints={{
              320: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1300: { slidesPerView: 4 },
            }}
          >
            {PROJECTS.map((item) => (
              <SwiperSlide key={item.title}>
                <div className="project-item">
                  <div className="project-img">
                    <img
                      src={item.img}
                      alt={item.alt}
                      width={420}
                      height={360}
                      loading="lazy"
                    />
                    <ul>
                      {item.tags.map((tag) => (
                        <li key={tag}>
                          <Link href={item.href}>{tag}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="project-content">
                    <h3 className="title">
                      <Link href={item.href}>{item.title}</Link>
                    </h3>
                    <span>
                      {item.spec1} <br />
                      {item.spec2}
                    </span>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
