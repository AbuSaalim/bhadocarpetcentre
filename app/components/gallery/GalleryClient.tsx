"use client";

import { useEffect, useMemo, useState } from "react";
import { CATALOGUES } from "@/data/catalogues";
import { getWhatsAppUrl } from "@/data/siteConfig";

interface GalleryDesign {
  catalogueName: string;
  catalogueSlug: string;
  gsm: string;
  material: string;
  code: string;
  img: string;
}

export default function GalleryClient() {
  const [selectedSlug, setSelectedSlug] = useState<string>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const allDesigns: GalleryDesign[] = useMemo(
    () =>
      CATALOGUES.flatMap((cat) =>
        cat.designs.map((d) => ({
          catalogueName: cat.name,
          catalogueSlug: cat.slug,
          gsm: cat.specs.gsm,
          material: cat.specs.material,
          code: d.code,
          img: d.img,
        }))
      ),
    []
  );

  const visibleDesigns = useMemo(() => {
    if (selectedSlug === "all") return allDesigns;
    return allDesigns.filter((d) => d.catalogueSlug === selectedSlug);
  }, [allDesigns, selectedSlug]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % visibleDesigns.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleDesigns.length) % visibleDesigns.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, visibleDesigns.length]);

  const activeItem =
    lightboxIdx !== null ? visibleDesigns[lightboxIdx] : null;
  const catalogWa = getWhatsAppUrl(
    "Hello Bhadohi Carpet Centre, please share your carpet catalog and pricing."
  );

  return (
    <>
      <section className="gallery-inner pt-100 pb-100">
        <div className="container container-2">
          <div className="row section-heading-wrap ml-0 mw-100 mb-4">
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
                <span className="sub-heading">COMPLETE CARPET LOOKBOOK</span>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0 pl-0">
                <h2 className="section-title title-2">
                  All <span>{allDesigns.length} Catalogue Designs</span> Gallery
                </h2>
                <p className="mt-3">
                  Browse every design from our Elara, Mogul, Royal, Vintage,
                  Sparkle Modern &amp; Fade Modern catalogues. Click any carpet
                  to zoom in full-screen or inquire directly with its design
                  code on WhatsApp.
                </p>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div className="d-flex flex-wrap gap-2 mb-5">
            <button
              type="button"
              onClick={() => {
                setSelectedSlug("all");
                setLightboxIdx(null);
              }}
              className="btn btn-sm"
              style={{
                padding: "9px 18px",
                fontSize: "13px",
                fontWeight: 600,
                borderRadius: "6px",
                background: selectedSlug === "all" ? "#CAA05C" : "#f4f2ed",
                color: selectedSlug === "all" ? "#ffffff" : "#191919",
                border: "1px solid #e0dad0",
              }}
            >
              All Designs ({allDesigns.length})
            </button>
            {CATALOGUES.map((cat) => {
              const active = selectedSlug === cat.slug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    setSelectedSlug(cat.slug);
                    setLightboxIdx(null);
                  }}
                  className="btn btn-sm"
                  style={{
                    padding: "9px 18px",
                    fontSize: "13px",
                    fontWeight: 600,
                    borderRadius: "6px",
                    background: active ? "#CAA05C" : "#f4f2ed",
                    color: active ? "#ffffff" : "#191919",
                    border: "1px solid #e0dad0",
                  }}
                >
                  {cat.name} ({cat.designs.length})
                </button>
              );
            })}
          </div>

          {/* Designs Grid */}
          <div className="row gy-4">
            {visibleDesigns.map((item, idx) => {
              const waText = `Hello Bhadohi Carpet Centre, I am inquiring about ${item.catalogueName} — Design Code: ${item.code} from your gallery.`;
              return (
                <div
                  key={`${item.catalogueSlug}-${item.img}-${idx}`}
                  className="col-xl-3 col-lg-4 col-md-6 col-sm-6"
                >
                  <div
                    className="shop-item"
                    style={{
                      background: "#fff",
                      borderRadius: "8px",
                      overflow: "hidden",
                      border: "1.5px solid #e6e1d6",
                      boxShadow: "0 6px 18px rgba(0, 0, 0, 0.04)",
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      className="shop-thumb p-relative"
                      style={{
                        height: "280px",
                        overflow: "hidden",
                        background: "#f4f2ed",
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        aria-label={`Zoom ${item.code}`}
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                          padding: 0,
                        }}
                      >
                        <img
                          src={item.img}
                          alt={`${item.catalogueName} - ${item.code}`}
                          width={420}
                          height={280}
                          loading="lazy"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                          }}
                        />
                      </button>
                      <span
                        style={{
                          position: "absolute",
                          top: "10px",
                          left: "10px",
                          background: "#caa05c",
                          color: "#fff",
                          fontSize: "11px",
                          fontWeight: 600,
                          padding: "3px 9px",
                          borderRadius: "3px",
                          zIndex: 2,
                        }}
                      >
                        {item.catalogueName}
                      </span>
                    </div>

                    <div
                      className="shop-content p-3"
                      style={{
                        flex: 1,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <h3
                        className="title"
                        style={{
                          fontSize: "15px",
                          marginBottom: "10px",
                          lineHeight: 1.4,
                        }}
                      >
                        {item.code}
                      </h3>
                      <div className="d-flex align-items-center justify-content-between pt-2 border-top">
                        <span
                          style={{
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#666",
                          }}
                        >
                          {item.gsm}
                        </span>
                        <a
                          href={getWhatsAppUrl(waText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-sm"
                          style={{
                            background: "#25d366",
                            color: "#fff",
                            fontSize: "12px",
                            fontWeight: 600,
                            borderRadius: "4px",
                            padding: "5px 12px",
                          }}
                        >
                          <i className="fa-brands fa-whatsapp me-1"></i> Inquire
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Direct Catalog Request Banner */}
      <section
        className="newsletter-section bg-white pt-100 pb-100 overflow-hidden"
        style={{ borderTop: "1px solid #eaeaea" }}
      >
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
              <span className="sub-heading">DIRECT SHOWROOM INQUIRIES</span>
              <h2 className="section-title">
                Need Custom Sizes or <span>Wholesale Pricing?</span>
              </h2>
              <p className="mt-3" style={{ maxWidth: "750px", margin: "0 auto" }}>
                Share any design code from our gallery on WhatsApp for instant
                availability, room-size quotes, and Thane showroom visit
                scheduling.
              </p>
            </div>
            <div className="mt-4">
              <a
                href={catalogWa}
                target="_blank"
                rel="noopener noreferrer"
                className="tl-primary-btn"
                style={{
                  padding: "16px 42px",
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
                Inquire on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* React Lightbox Modal */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIdx(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(10, 10, 12, 0.92)",
            zIndex: 99999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "920px",
              width: "100%",
              background: "#18181b",
              borderRadius: "10px",
              overflow: "hidden",
              border: "1px solid rgba(202, 160, 92, 0.4)",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "14px 20px",
                borderBottom: "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div>
                <h4 className="text-white mb-0" style={{ fontSize: "18px" }}>
                  {activeItem.code}
                </h4>
                <span style={{ fontSize: "12px", color: "#CAA05C" }}>
                  {activeItem.catalogueName} • {activeItem.gsm} •{" "}
                  {activeItem.material}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setLightboxIdx(null)}
                style={{ color: "#fff", fontSize: "22px", padding: "4px 8px" }}
              >
                <i className="fa-regular fa-xmark"></i>
              </button>
            </div>
            <div
              style={{
                position: "relative",
                textAlign: "center",
                background: "#000",
              }}
            >
              <img
                src={activeItem.img}
                alt={activeItem.code}
                style={{
                  maxHeight: "68vh",
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
              />
              {visibleDesigns.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous design"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + visibleDesigns.length) %
                          visibleDesigns.length
                      )
                    }
                    style={{
                      position: "absolute",
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "rgba(24, 24, 27, 0.8)",
                      color: "#fff",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    <i className="fa-regular fa-arrow-left"></i>
                  </button>
                  <button
                    type="button"
                    aria-label="Next design"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx + 1) % visibleDesigns.length)
                    }
                    style={{
                      position: "absolute",
                      right: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      background: "rgba(24, 24, 27, 0.8)",
                      color: "#fff",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    <i className="fa-regular fa-arrow-right"></i>
                  </button>
                </>
              )}
            </div>
            <div
              style={{
                padding: "14px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
              }}
            >
              <span style={{ fontSize: "12px", color: "#a1a1aa" }}>
                Design {lightboxIdx + 1} of {visibleDesigns.length}
              </span>
              <a
                href={getWhatsAppUrl(
                  `Hello Bhadohi Carpet Centre, I am interested in ${activeItem.catalogueName} — Design Code: ${activeItem.code}.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
                style={{
                  background: "#25d366",
                  color: "#fff",
                  fontWeight: 600,
                  padding: "8px 18px",
                }}
              >
                <i className="fa-brands fa-whatsapp me-2"></i> Inquire for{" "}
                {activeItem.code}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
