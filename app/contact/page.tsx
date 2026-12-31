import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import ContactForm from "../components/contact/ContactForm";
import { SITE_CONFIG, getWhatsAppUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Contact Bhadohi Carpet Centre | Thane NH-848 Showroom",
  description:
    "Visit Bhadohi Carpet Centre near White House Furniture, NH-848 Kalher–Kasheli, Thane 421302. Book home measurements & direct factory quotes.",
  alternates: {
    canonical: "/contact/",
  },
};

export default function ContactPage() {
  const visitWa = getWhatsAppUrl(
    "Hello Bhadohi Carpet Centre Thane, I would like to visit or inquire about carpets"
  );

  return (
    <>
      <PageHeader
        title="Visit Our Thane Carpet Showroom"
        breadcrumb="Contact Us"
      />

      <section className="contact-section pt-150 pb-150">
        <div className="container container-2">
          <div className="row section-heading-wrap w-100 ml-0">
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
                <span className="sub-heading">THANE SHOWROOM &amp; WORKSHOP</span>
              </div>
            </div>
            <div className="col-lg-8 col-md-12">
              <div className="section-heading section-heading-2 mb-0">
                <h2 className="section-title title-2">
                  Visit Us in <span>Thane (NH-848)</span> or Inquire Online
                </h2>
              </div>
            </div>
          </div>

          <div className="row g-5 request-wrap contact-page-area align-items-start">
            <div className="col-lg-6">
              <div className="request-content">
                <div className="request-item-wrap">
                  <div className="request-item white-content">
                    <span>Thane Showroom Location</span>
                    <p style={{ marginBottom: "8px" }}>
                      Near White House Furniture, NH-848 (Thane&ndash;Bhiwandi
                      Road), Kalher&ndash;Kasheli Bridge, Pimplas, Thane,
                      Maharashtra - 421302
                    </p>
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#bbb",
                        marginBottom: "10px",
                      }}
                    >
                      <em>Weaving Unit: {SITE_CONFIG.bhadohiLooms}</em>
                    </p>
                    <a
                      href={SITE_CONFIG.thaneShowroom.mapUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        color: "#caa05c",
                        fontWeight: 600,
                        fontSize: "14px",
                        textDecoration: "underline",
                      }}
                    >
                      <i className="fa-solid fa-location-dot me-1"></i> Open
                      Exact Pin in Google Maps
                    </a>
                  </div>

                  <div className="request-item white-content">
                    <span>Direct Contact &amp; Home Visit (Thane)</span>
                    {SITE_CONFIG.phones.map((phone) => (
                      <a
                        key={phone.tel}
                        href={`tel:${phone.tel}`}
                        style={{ fontWeight: 600, marginBottom: "4px" }}
                      >
                        <i
                          className="fa-solid fa-phone me-1"
                          style={{ color: "#CAA05C", fontSize: "13px" }}
                        ></i>{" "}
                        {phone.display}
                      </a>
                    ))}
                    <a
                      href={visitWa}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-success"
                    >
                      <i className="fa-brands fa-whatsapp me-1"></i> WhatsApp:
                      Instant Chat &amp; Quotes
                    </a>
                    <a href={`mailto:${SITE_CONFIG.email}`}>
                      {SITE_CONFIG.email}
                    </a>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "#bbb",
                        marginTop: "8px",
                        marginBottom: 0,
                      }}
                    >
                      Serving Thane West, Ghodbunder Rd, Hiranandani Estate,
                      Majiwada, Kasheli, Kalher, Bhiwandi &amp; Mumbai MMR.
                    </p>
                  </div>
                </div>

                <div className="contact-img">
                  <img
                    src="/assets/img/rooms/office-boardroom-carpet.jpg"
                    alt="Bhadohi Carpet Workshop"
                    width={600}
                    height={290}
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <div className="map-wrapper pb-150" id="thane-location-map">
        <div className="container container-2">
          <div className="text-center mb-4">
            <span
              style={{
                fontSize: "13px",
                color: "#caa05c",
                textTransform: "uppercase",
                letterSpacing: "2px",
                fontWeight: 700,
              }}
            >
              THANE SHOWROOM LOCATION MAP
            </span>
            <h3
              style={{ fontSize: "28px", marginTop: "6px", marginBottom: "8px" }}
            >
              Bhadohi Carpet Centre &mdash; Thane (NH-848)
            </h3>
            <p
              style={{
                maxWidth: "720px",
                margin: "0 auto 16px",
                color: "#555",
                fontSize: "15px",
              }}
            >
              Conveniently located near{" "}
              <strong>
                White House Furniture, Old Agra Road / NH-848
                (Thane&ndash;Bhiwandi Road), Kalher&ndash;Kasheli Bridge, Thane
                &ndash; 421302
              </strong>
              . Just 10&ndash;15 minutes from Majiwada, Viviana Mall &amp;
              Ghodbunder Road.
            </p>
            <a
              href={SITE_CONFIG.thaneShowroom.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="tl-primary-btn"
              style={{
                padding: "12px 28px",
                fontSize: "14px",
                borderRadius: "4px",
                display: "inline-flex",
                alignItems: "center",
              }}
            >
              <i className="fa-solid fa-diamond-turn-right me-2"></i> Get Google
              Maps Directions
            </a>
          </div>
          <div
            style={{
              borderRadius: "10px",
              overflow: "hidden",
              boxShadow: "0 10px 30px rgba(0, 0, 0, 0.08)",
              border: "1px solid #e5e5e5",
            }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d5150.406980364667!2d73.00761109999999!3d19.232083300000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMTnCsDEzJzU1LjUiTiA3M8KwMDAnMjcuNCJF!5e1!3m2!1sen!2sin!4v1798746609623!5m2!1sen!2sin"
              width="100%"
              height="460"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Bhadohi Carpet Centre Thane Showroom Map"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
}
