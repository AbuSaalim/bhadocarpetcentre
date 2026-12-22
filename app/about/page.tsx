import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import HistoryCarousel from "../components/about/HistoryCarousel";
import CountUp from "../components/CountUp";
import { getWhatsAppUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Our Heritage & Legacy | Bhadohi Carpet Centre Thane",
  description:
    "Multi-generational Bhadohi weavers serving Thane & Mumbai MMR from NH-848, Kalher–Kasheli with silk, wool & custom carpets at factory rates.",
  alternates: {
    canonical: "/about/",
  },
};

const WORK_PROCESS = [
  {
    num: "01",
    title: "Showroom & Space Consultation",
    img: "/assets/img/rooms/bhadohi-loom-workshop.jpg",
    desc: "Understanding your room dimensions, lighting, furniture palette, and foot-traffic needs at our Thane showroom or home visit.",
  },
  {
    num: "02",
    title: "Material & Pattern Selection",
    img: "/assets/img/rooms/bedroom-shaggy-cozy.jpg",
    desc: "Choosing between pure Mulberry Silk, New Zealand Wool, Shaggy, Persian, or custom Aada-Teda color graphs.",
  },
  {
    num: "03",
    title: "Bhadohi Loom Weaving",
    img: "/assets/img/rooms/dining-persian-room.jpg",
    desc: "Master artisans hand-knot or tuft your carpet in Bhadohi with strict quality checks on knot density and herbal washing.",
  },
  {
    num: "04",
    title: "Delivery & Precision Fitting",
    img: "/assets/img/rooms/office-boardroom-carpet.jpg",
    desc: "Timely doorstep delivery and seamless wall-to-wall or custom contour installation across Thane & Mumbai MMR.",
  },
];

export default function AboutPage() {
  const waUrl = getWhatsAppUrl(
    "Hello Bhadohi Carpet Centre, I am interested in your carpets."
  );

  return (
    <>
      <PageHeader title="Our Heritage & Legacy" breadcrumb="Our Legacy" />

      <section className="about-section-2 pt-130 pb-130">
        <div className="shape-1">
          <img
            src="/assets/img/shapes/about-shape-1.png"
            alt="shape"
            width={220}
            height={220}
          />
        </div>
        <div className="container container-2">
          <div className="row about-wrap-2">
            <div className="col-lg-8">
              <div className="about-content-left">
                <div className="section-heading">
                  <span className="sub-heading">
                    FOUNDED IN OUR GRANDFATHER&apos;S ERA
                  </span>
                  <h2 className="section-title title-2">
                    From Bhadohi Looms to{" "}
                    <span>Thane&apos;s Finest Carpet</span> Showroom
                  </h2>
                </div>
                <div className="about-counter-wrap">
                  <div className="counter-content">
                    <h3 className="title">
                      <CountUp target={40} suffix="+" />
                    </h3>
                    <p>
                      Years of <br /> Weaving Mastery
                    </p>
                  </div>
                  <div className="counter-img">
                    <img
                      src="/assets/img/rooms/bhadohi-loom-workshop.jpg"
                      alt="Bhadohi Loom Workshop"
                      width={340}
                      height={260}
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div className="about-content-right">
                <div className="about-img-1">
                  <img
                    src="/assets/img/rooms/hall-living-silk.jpg"
                    alt="Kashmiri Silk Carpet"
                    width={420}
                    height={340}
                    loading="lazy"
                  />
                </div>
                <div className="about-desc">
                  <p>
                    Rooted in our grandfather&apos;s era (Dada ji ke zamane se),
                    Bhadohi Carpet Centre combines decades of authentic Bhadohi
                    weaving heritage with easy access for buyers across Thane
                    &amp; Mumbai MMR. From our showroom near White House
                    Furniture on NH-848 (Thane&ndash;Bhiwandi Road), we supply
                    Kashmiri Silk, Iranian, Turkish, Hand-Tufted, Shaggy,
                    Machine-Made, Imported, and Custom Aada-Teda carpets at
                    direct loom rates.
                  </p>
                  <div className="about-btn">
                    <Link href="/catalogues/" className="tl-primary-btn">
                      Explore Collections{" "}
                      <span className="icon">
                        <i className="fa-regular fa-arrow-right"></i>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="video-area-wrap">
        <div
          className="video-bg"
          style={{ backgroundImage: "url('/assets/img/bg-img/video-bg-3.png')" }}
        ></div>
      </div>

      <section className="history-section pt-130 pb-130">
        <div className="history-text">
          <span>BHADOHI</span>
        </div>
        <div className="container container-2">
          <div className="row section-heading-wrap ml-0 mw-100">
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
                <span className="sub-heading">OUR HERITAGE TIMELINE</span>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0">
                <h2 className="section-title title-2">
                  Generations of <span>Weaving Heritage</span> Serving Thane
                  &amp; Beyond
                </h2>
              </div>
            </div>
          </div>

          <div className="history-carousel-wrap">
            <HistoryCarousel />
          </div>
        </div>
      </section>

      <section className="process-section overflow-hidden bg-white">
        <div
          className="bg-shape"
          style={{
            backgroundImage: "url('/assets/img/shapes/process-shape-1.png')",
          }}
        ></div>
        <div className="container container-2">
          <div className="heading-space align-items-end">
            <div className="section-heading mb-0">
              <span className="sub-heading">HOW WE WORK</span>
              <h2 className="section-title title-2">
                Our <span>Bespoke Carpet</span> <br /> Consultation &amp; Loom{" "}
                <br /> Process
              </h2>
            </div>
            <div className="process-desc">
              <p className="mb-0">
                From selecting the finest natural fibers in Bhadohi to measuring
                your exact floor contours in Thane, every step is guided by
                multi-generational craft expertise.
              </p>
            </div>
          </div>

          <div className="row gy-xl-0 gy-4 process-wrap">
            {WORK_PROCESS.map((step) => (
              <div key={step.num} className="col-xl-3 col-lg-6 col-md-6">
                <div className="process-item">
                  <div className="process-thumb">
                    <img
                      src={step.img}
                      alt={step.title}
                      width={320}
                      height={240}
                      loading="lazy"
                    />
                  </div>
                  <div className="process-content">
                    <h3 className="title">
                      <span>{step.num}</span>. {step.title}
                    </h3>
                    <p>{step.desc}</p>
                  </div>
                  <span className="number">{step.num}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="process-text">
            <p className="bottom-text">
              Ready to find the perfect carpet for your home?{" "}
              <Link href="/contact/">Book a Showroom Visit</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="newsletter-section bg-white pb-130 overflow-hidden">
        <div className="bg-shape">
          <img
            src="/assets/img/shapes/newsletter-shape.png"
            alt="shape"
            width={600}
            height={300}
          />
        </div>
        <div className="container">
          <div className="newsletter-wrap">
            <div className="section-heading text-center">
              <span className="sub-heading">DIRECT FACTORY INQUIRIES</span>
              <h2 className="section-title">
                Experience Authentic <span>Bhadohi Craftsmanship</span>
              </h2>
              <p>
                Speak directly with our workshop in Bhadohi for custom carpet
                orders, room measurements, or wholesale inquiries on WhatsApp.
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
