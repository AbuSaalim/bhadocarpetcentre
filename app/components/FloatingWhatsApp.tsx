"use client";

import { useEffect, useState } from "react";
import { getWhatsAppUrl } from "@/data/siteConfig";

export default function FloatingWhatsApp() {
  const [scrollPct, setScrollPct] = useState(0);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.round((scrollTop / docHeight) * 100) : 0;
      setScrollPct(pct);
      setShowScroll(scrollTop > 200);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <a
        href={getWhatsAppUrl(
          "Hello Bhadohi Carpet Centre, I am interested in your carpets."
        )}
        className="whatsapp-floating-btn"
        target="_blank"
        rel="noopener noreferrer"
        title="Chat on WhatsApp"
        aria-label="Chat on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp"></i>
      </a>

      <div
        id="scroll-percentage"
        className={showScroll ? "active" : undefined}
        onClick={scrollToTop}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && scrollToTop()}
        aria-label="Scroll to top"
        style={{
          background: `conic-gradient(#CAA05C ${scrollPct}%, rgba(255,255,255,0.2) ${scrollPct}%)`,
        }}
      >
        <span id="scroll-percentage-value">{scrollPct}%</span>
      </div>
    </>
  );
}
