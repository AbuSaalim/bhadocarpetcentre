"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CATALOGUES, type CatalogueItem } from "@/data/catalogues";
import { getWhatsAppUrl } from "@/data/siteConfig";

interface CatalogueDetailClientProps {
  catalogue: CatalogueItem;
}

export default function CatalogueDetailClient({
  catalogue,
}: CatalogueDetailClientProps) {
  const [query, setQuery] = useState("");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filteredDesigns = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return catalogue.designs;
    return catalogue.designs.filter((d) => d.code.toLowerCase().includes(q));
  }, [catalogue.designs, query]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxIdx === null) return;
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % filteredDesigns.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIdx((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredDesigns.length) % filteredDesigns.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, filteredDesigns.length]);

  const activeDesign =
    lightboxIdx !== null ? filteredDesigns[lightboxIdx] : null;
  const otherCatalogues = CATALOGUES.filter((c) => c.slug !== catalogue.slug);

  return (
    <>
      <section className="shop-grid pt-80 pb-100">
        <div className="container container-2">
          {/* Intro + Specs Strip */}
          <div
            className="p-4 p-md-5 mb-5"
            style={{
              background: "#18181b",
              color: "#ffffff",
              borderRadius: "12px",
              border: "1.5px solid rgba(202, 160, 92, 0.35)",
            }}
          >
            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <span
                  style={{
                    fontSize: "12px",
                    color: "#CAA05C",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    fontWeight: 700,
                    display: "block",
                    marginBottom: "8px",
                  }}
                >
                  {catalogue.subtitle}
                </span>
                <h2
                  className="text-white mb-3"
                  style={{ fontSize: "clamp(24px, 3vw, 34px)" }}
                >
                  {catalogue.name} ({catalogue.designs.length} Designs)
                </h2>
                <p
                  style={{
                    color: "#d4d4d8",
                    fontSize: "15px",
                    lineHeight: 1.65,
                    marginBottom: 0,
                  }}
                >
                  {catalogue.description}
                </p>
              </div>

              <div className="col-lg-5">
                <div
                  className="p-3 p-md-4"
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    borderRadius: "8px",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    fontSize: "13px",
                  }}
                >
                  <div className="d-flex justify-content-between py-2 border-bottom border-secondary">
                    <span style={{ color: "#a1a1aa" }}>Construction</span>
                    <strong className="text-white">
                      {catalogue.specs.construction}
                    </strong>
                  </div>
                  <div className="d-flex justify-content-between py-2 border-bottom border-secondary">
                    <span style={{ color: "#a1a1aa" }}>Material</span>
                    <strong className="text-white">
                      {catalogue.specs.material}
                    </strong>
                  </div>
                  <div className="d-flex justify-content-between py-2 border-bottom border-secondary">
                    <span style={{ color: "#a1a1aa" }}>GSM</span>
                    <strong style={{ color: "#CAA05C" }}>
                      {catalogue.specs.gsm}
                    </strong>
                  </div>
                  <div className="d-flex justify-content-between py-2 border-bottom border-secondary">
                    <span style={{ color: "#a1a1aa" }}>Pile Height</span>
                    <strong className="text-white">
                      {catalogue.specs.pileHeight}
                    </strong>
                  </div>
                  <div className="pt-2">
                    <span
                      style={{
                        color: "#a1a1aa",
                        display: "block",
                        marginBottom: "3px",
                      }}
                    >
                      Available Sizes
                    </span>
                    <strong className="text-white">
                      {catalogue.specs.sizes}
                    </strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search Bar + Count */}
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
            <div style={{ fontSize: "15px", color: "#555", fontWeight: 500 }}>
              Showing <strong>{filteredDesigns.length}</strong> of{" "}
              {catalogue.designs.length} designs in {catalogue.name}
            </div>
            <div style={{ minWidth: "260px", maxWidth: "340px", width: "100%" }}>
              <input
                type="text"
                className="form-control"
                placeholder="Search by design code (e.g. EL 01, Navy)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                style={{
                  border: "1.5px solid #d8d2c5",
                  borderRadius: "6px",
                  padding: "10px 14px",
                  fontSize: "14px",
                }}
              />
            </div>
          </div>

          {/* Designs Grid */}
          {filteredDesigns.length === 0 ? (
            <div className="p-5 text-center bg-light rounded">
              <p className="mb-3">
                No design matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                className="tl-primary-btn"
                onClick={() => setQuery("")}
              >
                Show All {catalogue.designs.length} Designs
              </button>
            </div>
          ) : (
            <div className="row gy-4">
              {filteredDesigns.map((design, idx) => {
                const waText = `Hello Bhadohi Carpet Centre, I am interested in ${catalogue.name} — Design Code: ${design.code}. Please share price & available sizes.`;
                return (
                  <div
                    key={`${design.img}-${idx}`}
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
                          aria-label={`Zoom ${design.code}`}
                          style={{
                            display: "block",
                            width: "100%",
                            height: "100%",
                            padding: 0,
                          }}
                        >
                          <img
                            src={design.img}
                            alt={`${catalogue.name} - ${design.code}`}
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
                            right: "10px",
                            background: "rgba(24, 24, 27, 0.82)",
                            color: "#fff",
                            fontSize: "11px",
                            padding: "4px 8px",
                            borderRadius: "4px",
                            pointerEvents: "none",
                          }}
                        >
                          <i className="fa-regular fa-magnifying-glass-plus"></i>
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
                          {design.code}
                        </h3>
                        <div className="pt-2 border-top d-flex align-items-center justify-content-between">
                          <span style={{ fontSize: "12px", color: "#777" }}>
                            {catalogue.specs.gsm}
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
                            <i className="fa-brands fa-whatsapp me-1"></i>{" "}
                            Inquire
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Switch to Other Catalogues */}
          <div className="mt-5 pt-5 border-top">
            <h3 className="mb-4" style={{ fontSize: "22px" }}>
              Explore Other Catalogues
            </h3>
            <div className="d-flex flex-wrap gap-2">
              <Link
                href="/catalogues/"
                className="btn btn-outline-dark"
                style={{ fontSize: "14px", padding: "8px 16px" }}
              >
                All Catalogues
              </Link>
              {otherCatalogues.map((c) => (
                <Link
                  key={c.slug}
                  href={`/catalogues/${c.slug}/`}
                  className="btn btn-outline-secondary"
                  style={{ fontSize: "14px", padding: "8px 16px" }}
                >
                  {c.name} ({c.designs.length})
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeDesign && lightboxIdx !== null && (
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
                  {activeDesign.code}
                </h4>
                <span style={{ fontSize: "12px", color: "#CAA05C" }}>
                  {catalogue.name} • {catalogue.specs.gsm} •{" "}
                  {catalogue.specs.material}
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
                src={activeDesign.img}
                alt={activeDesign.code}
                style={{
                  maxHeight: "68vh",
                  maxWidth: "100%",
                  objectFit: "contain",
                }}
              />
              {filteredDesigns.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous design"
                    onClick={() =>
                      setLightboxIdx(
                        (lightboxIdx - 1 + filteredDesigns.length) %
                          filteredDesigns.length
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
                      setLightboxIdx((lightboxIdx + 1) % filteredDesigns.length)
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
                Design {lightboxIdx + 1} of {filteredDesigns.length}
              </span>
              <a
                href={getWhatsAppUrl(
                  `Hello Bhadohi Carpet Centre, I am interested in ${catalogue.name} — Design Code: ${activeDesign.code}. Please share price & available sizes.`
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
                {activeDesign.code}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
