"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const SPONSORS = [
  "/assets/img/sponsor/sponsor-1.png",
  "/assets/img/sponsor/sponsor-2.png",
  "/assets/img/sponsor/sponsor-3.png",
  "/assets/img/sponsor/sponsor-4.png",
  "/assets/img/sponsor/sponsor-5.png",
  "/assets/img/sponsor/sponsor-6.png",
];

export default function TestimonialsAndSponsors() {
  return (
    <>
      <section className="testimonial-section pt-150 fade-wrapper">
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
                <span className="sub-heading">CLIENT REVIEWS</span>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0">
                <h2 className="section-title cursor-effect title-2">
                  What Our <span>Valued Patrons</span> Say About Us
                </h2>
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-6">
              <div
                className="testi-img slide-anim"
                data-delay="0.2"
                data-offset="90"
                data-direction="left"
              >
                <img
                  src="/assets/img/rooms/hall-persian-royal.jpg"
                  alt="Client Living Hall Showcase"
                  width={600}
                  height={480}
                  loading="lazy"
                />
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="testi-carousel-wrap slide-anim"
                data-delay="0.2"
                data-offset="90"
                data-direction="right"
              >
                <div className="testi-top-content">
                  <div className="left-content">
                    <h3 className="rating">4.95</h3>
                    <div className="rating-list">
                      <ul>
                        <li>
                          <i className="fa-solid fa-star"></i>
                        </li>
                        <li>
                          <i className="fa-solid fa-star"></i>
                        </li>
                        <li>
                          <i className="fa-solid fa-star"></i>
                        </li>
                        <li>
                          <i className="fa-solid fa-star"></i>
                        </li>
                        <li>
                          <i className="fa-solid fa-star"></i>
                        </li>
                      </ul>
                      <span>Trusted Across Thane &amp; Mumbai MMR</span>
                    </div>
                  </div>
                  <div className="right-content">
                    <p>
                      Thane homeowners, interior designers &amp; architects
                      trust Bhadohi Carpet Centre for genuine silk quality,
                      custom aada-teda cuts, and direct workshop rates.
                    </p>
                  </div>
                </div>

                <div className="testi-item">
                  <p>
                    &ldquo;Visited Bhadohi Carpet Centre near Kasheli Bridge in
                    Thane for our Hiranandani Estate flat. We ordered a Kashmiri
                    silk rug for our living hall and a custom aada-teda
                    hand-tufted carpet for our curved lounge &mdash; pure luxury
                    at honest direct prices!&rdquo;
                  </p>
                  <div className="testi-author">
                    <div className="author-img">
                      <img
                        src="/assets/img/testi/testi-author-1.png"
                        alt="Rajesh & Meera Kulkarni"
                        width={60}
                        height={60}
                        loading="lazy"
                      />
                    </div>
                    <h4 className="name">
                      Rajesh &amp; Meera Kulkarni{" "}
                      <span>Hiranandani Estate, Thane West</span>
                    </h4>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sponsor-section sponsor-1 bg-grey pt-120 pb-130 overflow-hidden">
        <div className="container">
          <div className="sponsor-text-wrap">
            <p className="sponsor-text">
              Trusted by <span>15,000+</span> Homes &amp; Designers Across
              Thane, Mumbai &amp; India
            </p>
          </div>
          <div className="sponsor-carousel swiper">
            <Swiper
              modules={[Autoplay]}
              loop
              speed={1200}
              autoplay={{ delay: 2500, disableOnInteraction: false }}
              spaceBetween={24}
              breakpoints={{
                320: { slidesPerView: 2 },
                576: { slidesPerView: 3 },
                992: { slidesPerView: 4 },
                1200: { slidesPerView: 6 },
              }}
            >
              {SPONSORS.map((src, i) => (
                <SwiperSlide key={src}>
                  <div className="sponsor-item">
                    <img
                      src={src}
                      alt={`Partner ${i + 1}`}
                      width={160}
                      height={60}
                      loading="lazy"
                    />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      </section>
    </>
  );
}
