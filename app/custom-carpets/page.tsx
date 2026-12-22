import type { Metadata } from "next";
import PageHeader from "../components/PageHeader";
import CustomFaqAccordion from "../components/custom-carpets/CustomFaqAccordion";
import { getWhatsAppUrl } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Custom & Wall-to-Wall Carpets Thane | Bhadohi Carpet",
  description:
    "Bespoke aada-teda custom-shaped rugs, staircase runners & wall-to-wall fitted carpeting in Thane & Mumbai MMR at direct Bhadohi loom prices.",
  alternates: {
    canonical: "/custom-carpets/",
  },
};

const CATEGORIES = [
  {
    href: "#irregular-shapes",
    icon: "fa-solid fa-shapes me-2",
    label: 'Irregular Shapes ("Aada-Teda")',
    active: true,
  },
  {
    href: "#wall-to-wall",
    icon: "fa-solid fa-border-all me-2",
    label: "Wall-to-Wall Carpets",
  },
  {
    href: "#hand-tufted",
    icon: "fa-solid fa-layer-group me-2",
    label: "Custom Hand-Tufted Pile",
  },
  {
    href: "#fiber-selection",
    icon: "fa-solid fa-gem me-2",
    label: "Pure Silk & Merino Wool",
  },
  {
    href: "#staircase",
    icon: "fa-solid fa-stairs me-2",
    label: "Staircase & Hallway Runners",
  },
  {
    href: "#color-matching",
    icon: "fa-solid fa-palette me-2",
    label: "Color Palette Customization",
  },
];

const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: 'How do I measure an irregular ("Aada-Teda") curved room?',
      acceptedAnswer: {
        "@type": "Answer",
        text: "Draw a quick rough sketch on paper with wall lengths (in feet or inches), mark any pillars or curved areas, take a photo from your phone, and send it to our WhatsApp. Our team will verify the angles and prepare a loom template for you.",
      },
    },
    {
      "@type": "Question",
      name: "What carpet types can be made into custom shapes?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Hand-tufted New Zealand wool rugs, high-density shaggy carpets, machine-made wall-to-wall carpets, and hand-knotted Kashmiri silk rugs can all be shaped to custom room layouts.",
      },
    },
    {
      "@type": "Question",
      name: "How long does custom weaving take from Bhadohi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Hand-tufted custom rugs typically take 2 to 3 weeks depending on size and pile complexity. Intricate hand-knotted silk carpets require 4 to 8 weeks.",
      },
    },
    {
      "@type": "Question",
      name: "Do you deliver custom carpets across India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes! We ship all custom carpets directly from our Bhadohi facility across India and worldwide with waterproof export roll packaging.",
      },
    },
  ],
};

export default function CustomCarpetsPage() {
  const sketchWa = getWhatsAppUrl(
    "Hello Bhadohi Carpet Centre, I have room dimensions for a custom carpet"
  );
  const measureWa = getWhatsAppUrl(
    "Hello Bhadohi Carpet Centre, please help me measure my room for a custom carpet"
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <PageHeader
        title="Custom & Wall-to-Wall Carpets"
        breadcrumb="Custom Carpets"
      />

      <section className="service-details pt-130 pb-130">
        <div className="container container-2">
          <div className="row pin-inner">
            <div className="col-lg-4 col-md-12">
              <div className="service-details-left-content pin-box">
                <div className="service-category-list">
                  <h3 className="list-title">Customization Options</h3>
                  <ul>
                    {CATEGORIES.map((cat) => (
                      <li
                        key={cat.href}
                        className={cat.active ? "active" : undefined}
                      >
                        <a href={cat.href}>
                          <i className={cat.icon}></i> {cat.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-details-cta">
                  <div
                    className="cta-bg"
                    style={{
                      backgroundImage:
                        "url('/assets/img/bg-img/service-cta-bg-2.png')",
                    }}
                  ></div>
                  <div className="icon">
                    <i
                      className="fa-brands fa-whatsapp"
                      style={{ fontSize: "40px", color: "#fff" }}
                    ></i>
                  </div>
                  <span>Have Room Dimensions?</span>
                  <h4
                    className="text-white mt-2 mb-2"
                    style={{ fontSize: "18px" }}
                  >
                    Send Your Floor Sketch
                  </h4>
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#eee",
                      marginBottom: "15px",
                    }}
                  >
                    Send photos or measurements of your irregular room for
                    direct factory pricing.
                  </p>
                  <div className="cta-btn">
                    <a
                      href={sketchWa}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat on <br /> WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-8 col-md-12">
              <div className="service-details-content scroll-content">
                <div className="service-details-img" id="irregular-shapes">
                  <img
                    src="/assets/img/rooms/custom-curved-lounge.jpg"
                    alt="Custom Handcrafted Carpet Workshop"
                    width={860}
                    height={520}
                    style={{ width: "100%", borderRadius: "6px" }}
                  />
                </div>

                <span
                  style={{
                    fontSize: "13px",
                    color: "#CAA05C",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                    fontWeight: 700,
                    display: "block",
                    marginTop: "25px",
                  }}
                >
                  BESPOKE WEAVING SOLUTIONS
                </span>
                <h2 className="details-title" style={{ marginTop: "5px" }}>
                  Custom Carpets (Aada-Teda) &amp; Wall-to-Wall Flooring in
                  Thane
                </h2>
                <p>
                  Most modern homes, penthouses, and heritage bungalows have
                  rooms that are not strict rectangles. Whether it is an angled
                  wall, an expansive bay window, a rounded architectural alcove,
                  or an irregular floor layout&mdash;standard ready-made rugs
                  leave clumsy gaps and ruined aesthetics.
                </p>
                <p>
                  At{" "}
                  <strong>
                    Bhadohi Carpet Centre (Thane Showroom &mdash; NH-848,
                    Kalher&ndash;Kasheli)
                  </strong>
                  , we specialize in weaving bespoke custom-shaped
                  carpets&mdash;popularly known as <em>&quot;Aada-Teda&quot;</em>{" "}
                  carpets&mdash;delivered and fitted across Thane West,
                  Ghodbunder Road, Hiranandani Estate, Majiwada, Mulund &amp;
                  Mumbai. We tailor the loom graph precisely to match the exact
                  contour of your room, wrapping smoothly around pillars,
                  fireplaces, curved stairs, and non-parallel walls.
                </p>

                <div className="service-details-items" id="hand-tufted">
                  <div className="service-details-item">
                    <div className="icon">
                      <i
                        className="fa-solid fa-draw-polygon"
                        style={{ fontSize: "26px", color: "#ffffff" }}
                      ></i>
                    </div>
                    <div className="content">
                      <h3 className="title">Any Curved Geometry</h3>
                      <p>
                        Convex, concave, oval, polygon, or asymmetrical
                        architectural cuts.
                      </p>
                    </div>
                  </div>
                  <div className="service-details-item">
                    <div className="icon">
                      <i
                        className="fa-solid fa-expand"
                        style={{ fontSize: "26px", color: "#ffffff" }}
                      ></i>
                    </div>
                    <div className="content">
                      <h3 className="title">Wall-to-Wall Precision</h3>
                      <p>
                        Edge-to-edge seamless acoustic floor covering with zero
                        fraying.
                      </p>
                    </div>
                  </div>
                  <div className="service-details-item" id="fiber-selection">
                    <div className="icon">
                      <i
                        className="fa-solid fa-sliders"
                        style={{ fontSize: "26px", color: "#ffffff" }}
                      ></i>
                    </div>
                    <div className="content">
                      <h3 className="title">Pile Height Control</h3>
                      <p>
                        Select from 8mm low-sheen velvet to 50mm ultra-plush
                        shaggy piles.
                      </p>
                    </div>
                  </div>
                  <div className="service-details-item" id="color-matching">
                    <div className="icon">
                      <i
                        className="fa-solid fa-tags"
                        style={{ fontSize: "26px", color: "#ffffff" }}
                      ></i>
                    </div>
                    <div className="content">
                      <h3 className="title">Direct Factory Pricing</h3>
                      <p>
                        Bhadohi manufacturer rates without luxury showroom
                        markups.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="service-details-img-wrap" id="staircase">
                  <div className="details-img">
                    <img
                      src="/assets/img/rooms/wall-to-wall-suite.jpg"
                      alt="Handcrafted Custom Carpet Details"
                      width={420}
                      height={300}
                      style={{ borderRadius: "4px" }}
                      loading="lazy"
                    />
                  </div>
                  <div className="details-img">
                    <img
                      src="/assets/img/rooms/staircase-runner-foyer.jpg"
                      alt="Wall to Wall Fitted Luxury Carpet"
                      width={420}
                      height={300}
                      style={{ borderRadius: "4px" }}
                      loading="lazy"
                    />
                  </div>
                </div>

                <h2 className="details-title" id="wall-to-wall">
                  Wall-to-Wall Luxury Fitted Carpeting
                </h2>
                <p>
                  For master bedrooms, private screening rooms, corporate
                  boardrooms, and luxury hotel suites, wall-to-wall carpeting
                  provides an acoustic sanctuary and walking comfort that
                  hardwood floors cannot match. Our artisans produce seamless
                  wall-to-wall rolls engineered specifically for heavy domestic
                  or commercial footfall, backed with natural latex and
                  double-reinforced borders.
                </p>

                <h2 className="details-title">
                  How to Order Your Custom-Shaped Carpet
                </h2>
                <p>
                  We have simplified the custom carpet commissioning process
                  into 4 effortless steps:
                </p>

                <div className="service-details-list-wrap">
                  <ul>
                    <li>
                      <i
                        className="fa-sharp fa-solid fa-circle-check"
                        style={{ color: "#CAA05C" }}
                      ></i>
                      <strong>Step 1:</strong> Share your room dimensions, rough
                      sketch, or CAD plan via WhatsApp.
                    </li>
                    <li>
                      <i
                        className="fa-sharp fa-solid fa-circle-check"
                        style={{ color: "#CAA05C" }}
                      ></i>
                      <strong>Step 2:</strong> Choose fiber type (Silk, New
                      Zealand Wool, Blended, Shaggy) and pile height.
                    </li>
                  </ul>
                  <ul>
                    <li>
                      <i
                        className="fa-sharp fa-solid fa-circle-check"
                        style={{ color: "#CAA05C" }}
                      ></i>
                      <strong>Step 3:</strong> Review and approve the digital
                      loom graph and color palette.
                    </li>
                    <li>
                      <i
                        className="fa-sharp fa-solid fa-circle-check"
                        style={{ color: "#CAA05C" }}
                      ></i>
                      <strong>Step 4:</strong> Master weavers craft your carpet
                      with reinforced edge-binding and dispatch.
                    </li>
                  </ul>
                </div>

                <div
                  className="p-4 my-4"
                  style={{
                    background:
                      "linear-gradient(135deg, #1f1f1f 0%, #111111 100%)",
                    borderLeft: "4px solid #CAA05C",
                    borderRadius: "6px",
                  }}
                >
                  <div className="row align-items-center">
                    <div className="col-md-8">
                      <h4
                        className="text-white mb-2"
                        style={{ fontSize: "20px" }}
                      >
                        Need Help Measuring Your Room?
                      </h4>
                      <p
                        className="text-white-50 mb-0"
                        style={{ fontSize: "14px" }}
                      >
                        Located near Thane? Request an on-site measurement visit
                        across Thane &amp; Mumbai MMR, or message us on WhatsApp
                        for quick video guidance on measuring irregular angles.
                      </p>
                    </div>
                    <div className="col-md-4 text-md-end mt-3 mt-md-0">
                      <a
                        href={measureWa}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tl-primary-btn"
                        style={{
                          padding: "12px 24px",
                          fontSize: "14px",
                          borderRadius: "4px",
                          display: "inline-flex",
                          alignItems: "center",
                        }}
                      >
                        <i
                          className="fa-brands fa-whatsapp me-2"
                          style={{ fontSize: "18px" }}
                        ></i>{" "}
                        Ask on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>

                <CustomFaqAccordion />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
