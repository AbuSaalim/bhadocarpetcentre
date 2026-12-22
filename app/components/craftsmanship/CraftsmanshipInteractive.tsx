"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";

const DISCIPLINES = [
  {
    num: "01",
    title: "Mulberry Silk & NZ Wool Grading",
    href: "/catalogues/",
    img: "/assets/img/rooms/bhadohi-loom-workshop.jpg",
    desc: "Pure mulberry silk hand-knotting with upwards of 400 knots per square inch, creating intricate Mughal and Persian medallions with unmatched luster.",
  },
  {
    num: "02",
    title: "Traditional Pit-Loom (Khadda) Setup",
    href: "/catalogues/",
    img: "/assets/img/rooms/hall-living-silk.jpg",
    desc: "Generational wooden pit-looms (Khadda) assembled in weaver courtyards across Bhadohi villages, maintaining authentic loom tension.",
  },
  {
    num: "03",
    title: "Talim Pattern Graphing & Knotting",
    href: "/catalogues/",
    img: "/assets/img/rooms/bedroom-tufted-modern.jpg",
    desc: "Master weavers follow hand-drawn talim (color graphs) knotting millimeter-by-millimeter to render floral arabesques and Persian geometric motifs.",
  },
  {
    num: "04",
    title: "Modern Hand-Tufting & Carving",
    href: "/custom-carpets/",
    img: "/assets/img/rooms/custom-curved-lounge.jpg",
    desc: "Dense pneumatic tufting using hand-held guns, creating deep cloud-cushion piles and hand-carved modern 3D abstract textures.",
  },
  {
    num: "05",
    title: "Herbal River Wash & Luster Polish",
    href: "/custom-carpets/",
    img: "/assets/img/rooms/dining-persian-room.jpg",
    desc: "Multiple herbal and natural river washes that condition the wool cuticles, followed by sun-drying for lasting natural sheen and colorfastness.",
  },
];

export default function CraftsmanshipInteractive() {
  const [activeDisciplineIdx, setActiveDisciplineIdx] = useState(0);
  const disciplineImgRef = useRef<HTMLImageElement>(null);
  const activeDiscipline = DISCIPLINES[activeDisciplineIdx];

  useEffect(() => {
    if (disciplineImgRef.current) {
      gsap.fromTo(
        disciplineImgRef.current,
        { opacity: 0.45, scale: 1.04 },
        { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
      );
    }
  }, [activeDisciplineIdx]);

  return (
    <section className="feature-section pt-150 pb-110 overflow-hidden">
      <div className="container container-2">
        <div className="row section-heading-wrap feature-top">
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
              <span className="sub-heading">ANCIENT BHADOHI TRADITION</span>
            </div>
          </div>
          <div className="col-lg-8 col-md-12">
            <div className="section-heading section-heading-2 mb-0">
              <h2 className="section-title title-2">
                From Raw Fiber To <span>Heirloom Masterpiece</span>
              </h2>
              <p className="mb-0">
                Since our grandfather&apos;s era, we have preserved authentic
                pit-loom hand-weaving in Bhadohi while guiding buyers across
                Thane &amp; Mumbai to choose durable silk, wool, shaggy, and
                machine-made carpets suited for Indian coastal climates. Every
                knot is tied by human hands, every strand is tested for pure
                natural luster, and every carpet is built to outlive
                generations.
              </p>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-6">
            <div className="feature-item-imgs">
              <div className="feature-img">
                <img
                  ref={disciplineImgRef}
                  src={activeDiscipline.img}
                  alt={activeDiscipline.title}
                  width={600}
                  height={480}
                />
                <div className="img-content">
                  <p>{activeDiscipline.desc}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="feature-item-list feature-item-list-1">
              {DISCIPLINES.map((item, idx) => (
                <div
                  key={item.num}
                  className={`feature-item ${activeDisciplineIdx === idx ? "active" : ""}`}
                  onMouseEnter={() => setActiveDisciplineIdx(idx)}
                >
                  <span className="number">{item.num}</span>
                  <h3 className="title">
                    <Link href={item.href}>{item.title}</Link>
                  </h3>
                  <Link
                    href={item.href}
                    className="arrow"
                    aria-label={item.title}
                  >
                    <i className="fa-regular fa-arrow-right"></i>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
