import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import CraftsmanshipInteractive from "../components/craftsmanship/CraftsmanshipInteractive";
import { getWhatsAppUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Weaving Art & Craftsmanship | Bhadohi Carpet Centre",
  description:
    "Discover Bhadohi pit-loom weaving, mulberry silk vs New Zealand wool purity, up to 400 KPSI knot density & 40%–60% direct factory savings.",
  alternates: {
    canonical: "/craftsmanship/",
  },
};

export default function CraftsmanshipPage() {
  const waUrl = getWhatsAppUrl(
    "Hello Bhadohi Carpet Centre, I want to consult regarding a carpet weaving project"
  );

  return (
    <>
      <PageHeader
        title="Our Weaving Art & Craftsmanship"
        breadcrumb="Craftsmanship"
      />

      <CraftsmanshipInteractive />

      <section className="skill-section skill-inner bg-grey pt-130 pb-130 overflow-hidden">
        <div className="skill-text">BHADOHI</div>
        <div className="shape-1">
          <img
            src="/assets/img/shapes/skill-shape-1.png"
            alt="shape"
            width={220}
            height={220}
          />
        </div>
        <div className="container container-2">
          <div className="row section-heading-wrap">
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
                <span className="sub-heading">CARPET BUYER&apos;S GUIDE</span>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0">
                <h2 className="section-title title-2">
                  Understanding <span>Authentic Rug Craft</span>
                </h2>
              </div>
            </div>
          </div>

          <div className="row align-items-center">
            <div className="col-lg-6">
              <div className="skill-left-content">
                <div className="skill-desc">
                  <p>
                    Buying an authentic carpet is an investment for life. Here
                    are the three key hallmarks our master weavers evaluate on
                    every loom:
                  </p>
                </div>
                <div className="skills-items">
                  <div className="skills-item">
                    <div className="d-flex justify-content-between mb-1">
                      <h4
                        className="title"
                        style={{ fontSize: "17px", marginBottom: "5px" }}
                      >
                        Pure Silk &amp; New Zealand Wool Purity
                      </h4>
                      <span style={{ fontWeight: 700, color: "#caa05c" }}>
                        100%
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#777",
                        marginBottom: "15px",
                      }}
                    >
                      Zero synthetic adulteration. Pure mulberry silk provides
                      natural luster; virgin wool ensures natural bounce-back
                      elasticity.
                    </p>
                  </div>

                  <div className="skills-item">
                    <div className="d-flex justify-content-between mb-1">
                      <h4
                        className="title"
                        style={{ fontSize: "17px", marginBottom: "5px" }}
                      >
                        Knot Density &amp; Dimensional Precision
                      </h4>
                      <span style={{ fontWeight: 700, color: "#caa05c" }}>
                        Up to 400 KPSI
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#777",
                        marginBottom: "15px",
                      }}
                    >
                      Higher knots per square inch mean sharper pattern
                      definition, resistance to pile crushing, and heirloom
                      longevity.
                    </p>
                  </div>

                  <div className="skills-item">
                    <div className="d-flex justify-content-between mb-1">
                      <h4
                        className="title"
                        style={{ fontSize: "17px", marginBottom: "5px" }}
                      >
                        Direct-from-Bhadohi Factory Savings
                      </h4>
                      <span style={{ fontWeight: 700, color: "#caa05c" }}>
                        40%&ndash;60% Off Retail
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#777",
                        marginBottom: 0,
                      }}
                    >
                      By sourcing directly from our Bhadohi looms, you bypass
                      multi-tier showroom markups and agent commissions.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="skill-img text-center">
                <img
                  src="/assets/img/rooms/bhadohi-loom-workshop.jpg"
                  alt="Bhadohi Loom Craftsmanship"
                  width={600}
                  height={460}
                  loading="lazy"
                  style={{
                    borderRadius: "6px",
                    width: "100%",
                    boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="newsletter-section bg-white pt-130 pb-130 overflow-hidden">
        <div className="bg-shape">
          <img
            src="/assets/img/shapes/newsletter-shape.png"
            alt="shape"
            width={600}
            height={300}
          />
        </div>
        <div className="container">
          <div className="newsletter-wrap text-center">
            <div className="section-heading text-center align-items-center mb-4">
              <span className="sub-heading">HAVE A CUSTOM WEAVE REQUIREMENT?</span>
              <h2 className="section-title">
                Consult Directly With Our <span>Master Weavers</span>
              </h2>
              <p className="mt-3" style={{ maxWidth: "700px", margin: "0 auto" }}>
                Whether you have a specific room dimension, a CAD blueprint, or
                an inspiring color palette, our Bhadohi workshop is ready to
                bring your vision onto the loom.
              </p>
            </div>
            <div className="mt-4">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="tl-primary-btn"
                style={{
                  padding: "16px 40px",
                  fontSize: "16px",
                  borderRadius: "4px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <i
                  className="fa-brands fa-whatsapp me-2"
                  style={{ fontSize: "22px" }}
                ></i>
                Consult on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
