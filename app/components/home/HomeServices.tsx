import Link from "next/link";

const SERVICES = [
  {
    titleLine1: "Kashmiri Silk",
    titleLine2: "Carpets",
    href: "/catalogues/",
    icon: "fa-sharp fa-regular fa-gem",
    desc: "Hand-knotted with pure mulberry silk yarns, offering brilliant natural sheen, microscopic knot detail, and timeless royal medallions.",
  },
  {
    titleLine1: "Hand-Tufted",
    titleLine2: "Woolen Rugs",
    href: "/catalogues/",
    icon: "fa-sharp fa-regular fa-feather",
    desc: "Woven with 100% pure New Zealand & Indian wool for plush underfoot comfort, high durability, and rich contemporary patterns.",
  },
  {
    titleLine1: "Persian &",
    titleLine2: "Turkish Rugs",
    href: "/catalogues/",
    icon: "fa-sharp fa-regular fa-chess-king",
    desc: "Exquisite antique patterns and royal color combinations that reflect centuries-old Middle Eastern and Anatolian weaving heritage.",
  },
  {
    titleLine1: "Custom Shapes",
    titleLine2: "& Wall-to-Wall",
    href: "/custom-carpets/",
    icon: "fa-sharp fa-regular fa-ruler-combined",
    desc: "Bespoke carpets crafted for irregular room dimensions (aada-teda), curved walls, custom staircases, and seamless wall-to-wall luxury flooring.",
  },
];

export default function HomeServices() {
  return (
    <section className="service-section pt-150 pb-110 overflow-hidden tl-bg-color fade-wrapper">
      <div
        className="bg-shape"
        style={{
          backgroundImage: "url('/assets/img/shapes/service-bg-shape-1.png')",
        }}
      ></div>
      <div className="container">
        <div className="row section-heading-wrap fade-top">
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
              <span className="sub-heading">COMPLETE CARPET RANGE IN THANE</span>
            </div>
          </div>
          <div className="col-lg-8 col-md-12">
            <div className="section-heading section-heading-2 mb-0">
              <h2 className="section-title cursor-effect">
                Explore <span>Handmade &amp; Machine-Made</span> Carpets in
                Thane
              </h2>
              <p className="mb-0">
                Visit Bhadohi Carpet Centre near White House Furniture, Thane
                (NH-848) for authentic Kashmiri Silk, Iranian &amp; Turkish
                carpets, Hand-Tufted wool rugs, plush Shaggy (Shaigi) piles, and
                custom Aada-Teda shapes.
              </p>
            </div>
          </div>
        </div>

        <div className="row gy-xl-0 gy-4">
          {SERVICES.map((item, idx) => (
            <div key={item.titleLine1} className="col-xl-3 col-lg-6 col-md-12">
              <div
                className="service-item slide-anim"
                data-delay="0.2"
                data-offset="80"
                data-direction={idx === 0 ? "left" : idx === 3 ? "right" : "bottom"}
              >
                <div className="service-top">
                  <h3 className="title">
                    <Link href={item.href}>
                      {item.titleLine1} <br /> {item.titleLine2}
                    </Link>
                  </h3>
                  <div className="icon">
                    <i
                      className={item.icon}
                      style={{ fontSize: "32px", color: "#CAA05C" }}
                    ></i>
                  </div>
                </div>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
