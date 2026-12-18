import Link from "next/link";
import { COLLECTIONS_ITEMS } from "@/data/collections";
import { getWhatsAppUrl } from "@/data/siteConfig";

export default function CollectionsClient() {
  return (
    <section className="shop-grid pt-100 pb-100">
      <div className="container container-2">
        <div className="row gy-4">
          {COLLECTIONS_ITEMS.map((item) => {
            const waUrl = getWhatsAppUrl(item.waMessage);
            return (
              <div key={item.id} className="col-xl-4 col-lg-6 col-md-6">
                <div className="shop-item">
                  <div className="shop-thumb">
                    <div className="overlay"></div>
                    <img src={item.img} alt={item.title} loading="lazy" />
                    <span
                      className="sale"
                      style={{
                        backgroundColor: "#CAA05C",
                        color: "#fff",
                        padding: "2px 8px",
                        fontSize: "11px",
                        borderRadius: "2px",
                        position: "absolute",
                        top: "12px",
                        left: "12px",
                        zIndex: 2,
                        fontWeight: 600,
                      }}
                    >
                      {item.badge}
                    </span>
                    <ul className="shop-list">
                      <li>
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          title="WhatsApp Inquiry"
                        >
                          <i className="fa-brands fa-whatsapp"></i>
                        </a>
                      </li>
                      <li>
                        <Link
                          href="/custom-carpets/"
                          title="Custom Dimensions"
                        >
                          <i className="fa-light fa-ruler-combined"></i>
                        </Link>
                      </li>
                      <li>
                        <Link href="/gallery/" title="View in Gallery">
                          <i className="fa-light fa-eye"></i>
                        </Link>
                      </li>
                    </ul>
                  </div>

                  <div className="shop-content">
                    <span
                      style={{
                        fontSize: "12px",
                        color: "#CAA05C",
                        textTransform: "uppercase",
                        letterSpacing: "1px",
                        fontWeight: 600,
                        display: "block",
                        marginBottom: "4px",
                      }}
                    >
                      {item.categoryLabel}
                    </span>
                    <h3 className="title">
                      <Link href="/custom-carpets/">{item.title}</Link>
                    </h3>
                    <div className="review-wrap">
                      <ul className="review">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <li key={s}>
                            <i className="fa-solid fa-star"></i>
                          </li>
                        ))}
                      </ul>
                      <span
                        style={{
                          fontSize: "12px",
                          color: "#888",
                          marginLeft: "8px",
                        }}
                      >
                        {item.specRight}
                      </span>
                    </div>
                    <div className="d-flex align-items-center justify-content-between mt-3 pt-2 border-top">
                      <span
                        className="price"
                        style={{
                          fontSize: "13px",
                          fontWeight: 600,
                          color: "#555",
                        }}
                      >
                        {item.materialLabel}
                      </span>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="tl-primary-btn"
                        style={{
                          padding: "6px 14px",
                          fontSize: "12px",
                          borderRadius: "3px",
                          lineHeight: 1.2,
                        }}
                      >
                        {item.ctaLabel}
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
  );
}
