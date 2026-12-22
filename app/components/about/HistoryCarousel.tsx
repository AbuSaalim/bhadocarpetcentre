"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const TIMELINE = [
  {
    year: "1980s",
    img: "/assets/img/rooms/bhadohi-loom-workshop.jpg",
    desc: "Grandfather lays the foundation with traditional wooden pit-looms in Bhadohi, weaving authentic Kashmiri silk and Persian floral carpets.",
  },
  {
    year: "1998",
    img: "/assets/img/rooms/hall-persian-royal.jpg",
    desc: "Expanded to hand-tufted wool carpets, bringing deep-pile luxury and contemporary textures to modern Indian households.",
  },
  {
    year: "2012",
    img: "/assets/img/rooms/bedroom-tufted-modern.jpg",
    desc: "Specialized in bespoke custom shapes (aada-teda) and wall-to-wall fitted carpeting for unique architectural curves and villas.",
  },
  {
    year: "Present",
    img: "/assets/img/rooms/custom-curved-lounge.jpg",
    desc: "Serving thousands of homeowners, luxury hotels, and designers across Thane & India with direct manufacturer rates and genuine Bhadohi craft.",
  },
];

export default function HistoryCarousel() {
  return (
    <div className="history-carousel swiper">
      <Swiper
        modules={[Autoplay]}
        loop
        grabCursor
        speed={900}
        autoplay={{ delay: 3800, disableOnInteraction: false }}
        spaceBetween={24}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1200: { slidesPerView: 4 },
        }}
      >
        {TIMELINE.map((item) => (
          <SwiperSlide key={item.year}>
            <div className="history-item">
              <div className="history-img">
                <img
                  src={item.img}
                  alt={item.year}
                  width={340}
                  height={240}
                  loading="lazy"
                />
              </div>
              <div className="history-content">
                <div className="circle"></div>
                <h3 className="title">{item.year}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
