"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

const DISCIPLINES = [
  {
    num: "01",
    title: "Kashmiri Silk Hand-Knotting",
    sub: "High Density Knot Art",
    img: "/assets/img/rooms/hall-living-silk.jpg",
    href: "/craftsmanship/",
  },
  {
    num: "02",
    title: "Hand-Tufted Wool Crafting",
    sub: "Dense Cushion Pile",
    img: "/assets/img/rooms/bedroom-tufted-modern.jpg",
    href: "/craftsmanship/",
  },
  {
    num: "03",
    title: "Traditional Pit-Loom Weaving",
    sub: "Authentic Khadda Loom",
    img: "/assets/img/rooms/bhadohi-loom-workshop.jpg",
    href: "/craftsmanship/",
  },
  {
    num: "04",
    title: "Herbal Wash & Luster Treatment",
    sub: "Natural Sheen & Softness",
    img: "/assets/img/rooms/custom-curved-lounge.jpg",
    href: "/craftsmanship/",
  },
  {
    num: "05",
    title: "Bespoke Edge Binding & Shaping",
    sub: "Custom Contour Finishing",
    img: "/assets/img/rooms/dining-persian-room.jpg",
    href: "/custom-carpets/",
  },
];

export default function ArtisanSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const imgRef = useRef<HTMLImageElement>(null);
  const activeImg = DISCIPLINES[activeIdx].img;

  useEffect(() => {
    if (imgRef.current) {
      gsap.fromTo(
        imgRef.current,
        { opacity: 0.45, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
      );
    }
  }, [activeIdx]);

  return (
    <>
      <section className="team-section bg-grey pt-140 pb-140 tl-bg-color fade-wrapper">
        <div
          className="bg-shape"
          style={{
            backgroundImage: "url('/assets/img/shapes/team-bg-shape-1.png')",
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
                <span className="sub-heading">ARTISAN DISCIPLINES</span>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0">
                <h2 className="section-title cursor-effect title-2">
                  Generations of <span>Master Weaving</span> Expertise
                </h2>
              </div>
            </div>
          </div>

          <div className="row team-wrap">
            <div className="col-lg-4">
              <div
                className="team-img slide-anim"
                data-delay="0.2"
                data-offset="90"
                data-direction="left"
              >
                <img
                  ref={imgRef}
                  src={activeImg}
                  alt="Bhadohi Carpet Craftsmanship"
                  width={420}
                  height={500}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="col-lg-8">
              <div
                className="team-item-list slide-anim"
                data-delay="0.2"
                data-offset="90"
                data-direction="right"
              >
                {DISCIPLINES.map((item, idx) => (
                  <div
                    key={item.num}
                    className={`team-item ${activeIdx === idx ? "active" : ""}`}
                    onMouseEnter={() => setActiveIdx(idx)}
                  >
                    <div className="left-content">
                      <span className="number">{item.num}</span>
                      <h3 className="title">
                        <Link href={item.href}>{item.title}</Link>
                      </h3>
                    </div>
                    <div className="mid-content">
                      <span>{item.sub}</span>
                    </div>
                    <div className="arrow">
                      <Link href={item.href} aria-label={item.title}>
                        <i className="fa-solid fa-arrow-right"></i>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="video-section">
        <div
          className="bg-img"
          style={{ backgroundImage: "url('/assets/img/bg-img/video-bg-1.png')" }}
        ></div>
        <div className="container container-2">
          <div className="video-content">
            <h2 className="video-title">
              Experience The Magic of <br /> Authentic Bhadohi Weaving
            </h2>
            <p>
              Watch how generations of handloom mastery turn raw silk and wool
              into timeless heirloom floor art.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
