import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "../components/PageHeader";
import { CATALOGUES } from "@/data/catalogues";

export const metadata: Metadata = {
  title: "Carpet Catalogues in Thane | Bhadohi Carpet Centre",
  description:
    "Explore Elara, Mogul, Royal, Vintage, Sparkle Modern & Fade Modern carpet catalogues with design codes and direct factory rates in Thane.",
  alternates: {
    canonical: "/catalogues/",
  },
};

export default function CataloguesPage() {
  return (
    <>
      <PageHeader title="Carpet Catalogues" breadcrumb="Catalogues" />

      <section className="shop-grid pt-100 pb-100">
        <div className="container container-2">
          <div className="row section-heading-wrap mb-5">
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
                <span className="sub-heading">DIGITAL CATALOGUES</span>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0">
                <h2 className="section-title title-2">
                  Browse All <span>6 Signature Carpet</span> Catalogues
                </h2>
                <p className="mb-0">
                  Select any catalogue below to view all designs, color
                  variants, GSM &amp; pile specifications, and inquire directly
                  with design codes on WhatsApp.
                </p>
              </div>
            </div>
          </div>

          <div className="row gy-4">
            {CATALOGUES.map((cat) => (
              <div key={cat.slug} className="col-xl-4 col-lg-6 col-md-6">
                <div
                  className="shop-item"
                  style={{
                    background: "#fff",
                    borderRadius: "10px",
                    overflow: "hidden",
                    border: "1.5px solid #e6e1d6",
                    boxShadow: "0 8px 24px rgba(0, 0, 0, 0.05)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div
                    className="shop-thumb p-relative"
                    style={{ height: "290px", overflow: "hidden" }}
                  >
                    <Link
                      href={`/catalogues/${cat.slug}/`}
                      style={{ display: "block", width: "100%", height: "100%" }}
                    >
                      <img
                        src={cat.coverImg}
                        alt={cat.name}
                        width={420}
                        height={290}
                        loading="lazy"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </Link>
                    <span
                      style={{
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        background: "#CAA05C",
                        color: "#fff",
                        fontSize: "11px",
                        fontWeight: 700,
                        padding: "4px 10px",
                        borderRadius: "4px",
                        zIndex: 2,
                      }}
                    >
                      {cat.designs.length} Designs
                    </span>
                  </div>

                  <div
                    className="shop-content p-4"
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: "11px",
                          color: "#CAA05C",
                          textTransform: "uppercase",
                          letterSpacing: "1.5px",
                          fontWeight: 700,
                          display: "block",
                          marginBottom: "6px",
                        }}
                      >
                        {cat.specs.gsm} • {cat.specs.material}
                      </span>
                      <h3 className="title" style={{ fontSize: "21px", marginBottom: "8px" }}>
                        <Link href={`/catalogues/${cat.slug}/`}>{cat.name}</Link>
                      </h3>
                      <p
                        style={{
                          fontSize: "14px",
                          color: "#555",
                          lineHeight: 1.55,
                          marginBottom: "16px",
                        }}
                      >
                        {cat.subtitle}
                      </p>
                    </div>

                    <div className="pt-3 border-top d-flex align-items-center justify-content-between">
                      <span style={{ fontSize: "12px", color: "#666", fontWeight: 600 }}>
                        Pile: {cat.specs.pileHeight}
                      </span>
                      <Link
                        href={`/catalogues/${cat.slug}/`}
                        className="tl-primary-btn"
                        style={{
                          padding: "8px 18px",
                          fontSize: "13px",
                          borderRadius: "4px",
                        }}
                      >
                        View Designs{" "}
                        <i className="fa-regular fa-arrow-right ms-1"></i>
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
