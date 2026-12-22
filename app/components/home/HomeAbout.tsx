import Link from "next/link";

const HIGHLIGHTS = [
  "100% Authentic Bhadohi Weaving",
  "Pure Silk & New Zealand Wool",
  "Bespoke Custom Sizes & Shapes",
  "Direct Factory & Manufacturer Rates",
];

export default function HomeAbout() {
  return (
    <section className="about-section overflow-hidden">
      <div
        className="about-bg"
        style={{ backgroundImage: "url('/assets/img/bg-img/about-bg.png')" }}
      ></div>
      <div className="about-text">
        <span>BHADOHI</span>
      </div>
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <div
              className="about-content white-content slide-anim"
              data-delay="0.2"
              data-offset="90"
              data-direction="left"
            >
              <div className="section-heading white-content mb-30">
                <span className="sub-heading">OUR HERITAGE &amp; LEGACY</span>
                <h2 className="section-title cursor-effect">
                  Bhadohi Weaving Legacy, <br /> Now Serving{" "}
                  <span>Thane &amp; Mumbai Homes</span>
                </h2>
              </div>
              <ul className="about-list">
                {HIGHLIGHTS.map((item) => (
                  <li key={item}>
                    <img
                      src="/assets/img/icon/about-1.png"
                      alt="about"
                      width={20}
                      height={20}
                    />
                    {item}
                  </li>
                ))}
              </ul>
              <p>
                Since our grandfather&apos;s era, our family has crafted
                heirloom carpets on traditional Bhadohi looms. Visit our Thane
                showroom near White House Furniture on NH-848
                (Kalher&ndash;Kasheli). We deliver silk, wool, imported, and
                custom carpets across Thane, Hiranandani Estate, Mulund &amp;
                Mumbai at direct factory rates.
              </p>
              <div className="about-btn">
                <Link href="/about/" className="tl-primary-btn white-btn">
                  Discover Our Legacy{" "}
                  <span className="icon">
                    <i className="fa-regular fa-arrow-right"></i>
                  </span>
                </Link>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div
              className="about-img slide-anim"
              data-delay="0.2"
              data-offset="90"
              data-direction="right"
            >
              <img
                src="/assets/img/rooms/bhadohi-loom-workshop.jpg"
                alt="Bhadohi Carpet Weaving Loom"
                width={640}
                height={520}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
