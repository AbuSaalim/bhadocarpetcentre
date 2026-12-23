import Link from "next/link";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/siteConfig";
import BrandCrest from "./BrandCrest";

export default function Footer() {
  const waUrl = getWhatsAppUrl("Hello Bhadohi Carpet Centre");

  return (
    <footer className="footer-section overflow-hidden">
      <div
        className="footer-bg"
        style={{ backgroundImage: "url('/assets/img/bg-img/footer-bg.png')" }}
      ></div>
      <div className="footer-shade"></div>

      <div className="container container-2">
        <div className="row footer-wrap">
          <div className="col-lg-3 col-md-6">
            <div className="footer-widget">
              <div className="widget-header">
                <div className="footer-logo">
                  <Link href="/" className="custom-brand-logo">
                    <span className="brand-crest">
                      <BrandCrest size={48} />
                    </span>
                    <span className="brand-wordmark">
                      <span className="brand-main text-white">Bhadohi</span>
                      <span className="brand-divider"></span>
                      <span className="brand-sub">Carpet Centre</span>
                    </span>
                  </Link>
                </div>
              </div>
              <p className="mb-10">
                Multi-generational carpet manufacturers from Bhadohi serving
                homes, villas &amp; architects across{" "}
                <strong>Thane &amp; Mumbai MMR</strong> at direct factory
                prices.
              </p>
              <p className="mb-1" style={{ fontSize: "13px", color: "#ddd" }}>
                <strong>Thane Showroom:</strong>{" "}
                {SITE_CONFIG.thaneShowroom.short}
              </p>
              <p className="mb-2" style={{ fontSize: "12px", color: "#aaa" }}>
                Bhadohi Looms: {SITE_CONFIG.bhadohiLooms} |{" "}
                <a
                  href={SITE_CONFIG.thaneShowroom.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "#CAA05C", textDecoration: "underline" }}
                >
                  View Thane Map
                </a>
              </p>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="footer-widget footer-col-2">
              <ul className="footer-list">
                <li>
                  <Link href="/about/">About Our Legacy</Link>
                </li>
                <li>
                  <Link href="/catalogues/">Carpet Catalogues</Link>
                </li>
                <li>
                  <Link href="/custom-carpets/">Custom Carpets</Link>
                </li>
                <li>
                  <Link href="/gallery/">Photo Lookbook</Link>
                </li>
                <li>
                  <Link href="/craftsmanship/">The Weaving Art</Link>
                </li>
                <li>
                  <Link href="/contact/">Contact Us</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="footer-widget footer-col-2 pl-0">
              <ul className="footer-list">
                <li>
                  <Link href="/catalogues/">Kashmiri Silk Carpets</Link>
                </li>
                <li>
                  <Link href="/catalogues/">Hand Tufted Carpets</Link>
                </li>
                <li>
                  <Link href="/catalogues/">Persian &amp; Turkish Rugs</Link>
                </li>
                <li>
                  <Link href="/catalogues/">Shaggy Carpets</Link>
                </li>
                <li>
                  <Link href="/custom-carpets/">Wall-to-Wall Carpets</Link>
                </li>
                <li>
                  <Link href="/custom-carpets/">Bespoke Custom Shapes</Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="footer-widget">
              <div className="footer-address">
                {SITE_CONFIG.phones.map((phone) => (
                  <a
                    key={phone.tel}
                    className="number"
                    href={`tel:${phone.tel}`}
                    style={{
                      display: "block",
                      fontSize: "clamp(17px, 1.45vw, 22px)",
                      marginBottom: "8px",
                      whiteSpace: "nowrap",
                    }}
                  >
                    <i
                      className="fa-solid fa-phone me-2"
                      style={{ color: "#CAA05C", fontSize: "15px" }}
                    ></i>
                    {phone.display}
                  </a>
                ))}
                <a
                  className="number"
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "block",
                    fontSize: "clamp(17px, 1.45vw, 22px)",
                    marginBottom: "10px",
                  }}
                >
                  <i className="fa-brands fa-whatsapp text-success me-1"></i>{" "}
                  WhatsApp Us
                </a>
                <a className="mail" href={`mailto:${SITE_CONFIG.email}`}>
                  {SITE_CONFIG.email}
                </a>
                <ul className="social-list">
                  <li>
                    <a href={SITE_CONFIG.social.facebook}>Facebook</a>
                  </li>
                  <li>
                    <a href={SITE_CONFIG.social.instagram}>Instagram</a>
                  </li>
                  <li>
                    <a href={waUrl} target="_blank" rel="noopener noreferrer">
                      WhatsApp
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="copyright-area">
        <div className="container">
          <div className="copyright-content">
            <p>
              &copy; {new Date().getFullYear()} Bhadohi Carpet Centre
              (Bhadohicarpetcentre.in). All Rights Reserved.
            </p>
          </div>
        </div>
      </div>

      <div className="footer-text">
        <span>BHADOHI</span>
      </div>
    </footer>
  );
}
