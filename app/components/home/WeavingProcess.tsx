import Link from "next/link";

const STEPS = [
  {
    num: "01",
    title: "Fiber Selection & Dyeing",
    img: "/assets/img/rooms/bhadohi-loom-workshop.jpg",
    alt: "Fiber Selection & Dyeing",
    desc: "Carefully selected pure silk & New Zealand wool dyed with rich, lasting colors.",
  },
  {
    num: "02",
    title: "Loom & Pattern Graph",
    img: "/assets/img/rooms/bedroom-tufted-modern.jpg",
    alt: "Loom & Pattern Graph",
    desc: "Calibrating traditional looms (khadda) with master floral & geometric nakshas.",
  },
  {
    num: "03",
    title: "Knotting & Tufting",
    img: "/assets/img/rooms/hall-living-silk.jpg",
    alt: "Knotting & Tufting",
    desc: "Artisans tying thousands of individual knots with patience and millimeter precision.",
  },
  {
    num: "04",
    title: "Wash, Shear & Finishing",
    img: "/assets/img/rooms/dining-persian-room.jpg",
    alt: "Wash, Shear & Finishing",
    desc: "Natural luster washing, hand clipping pile levels, and reinforced edge binding.",
  },
];

export default function WeavingProcess() {
  return (
    <section className="process-section overflow-hidden fade-wrapper">
      <div
        className="bg-shape"
        style={{
          backgroundImage: "url('/assets/img/shapes/process-shape-1.png')",
        }}
      ></div>
      <div className="container container-2">
        <div className="heading-space align-items-end">
          <div className="section-heading mb-0">
            <span className="sub-heading">OUR WEAVING HERITAGE</span>
            <h2 className="section-title cursor-effect title-2">
              The Traditional <span>Art of Weaving</span> From Loom to Luxury
            </h2>
          </div>
          <div className="process-desc">
            <p className="mb-0">
              Every carpet tells a story of patience, skill, and heritage. Here
              is how raw silk and natural wool are transformed into everlasting
              heirloom floor art.
            </p>
          </div>
        </div>

        <div className="row gy-xl-0 gy-4 process-wrap">
          {STEPS.map((step) => (
            <div key={step.num} className="col-xl-3 col-lg-6 col-md-6">
              <div className="process-item fade-top">
                <div className="process-thumb">
                  <img
                    src={step.img}
                    alt={step.alt}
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
          <h5 className="bottom-text">
            Looking for a custom sized carpet for your home?{" "}
            <Link href="/custom-carpets/">Order Custom Size</Link>
          </h5>
        </div>
      </div>
    </section>
  );
}
