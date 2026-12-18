"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Header from "./Header";
import MobileMenu from "./MobileMenu";
import Footer from "./Footer";
import FloatingWhatsApp from "./FloatingWhatsApp";
import Preloader from "./Preloader";
import CustomCursor from "./CustomCursor";
import SmoothScroll from "./SmoothScroll";
import GsapScrollProvider from "./GsapScrollProvider";

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Apply data-background attributes on route change
    const bgEls = document.querySelectorAll<HTMLElement>("[data-background]");
    bgEls.forEach((el) => {
      const url = el.getAttribute("data-background");
      if (url) {
        const normalized = url.startsWith("/") ? url : `/${url}`;
        el.style.backgroundImage = `url('${normalized}')`;
      }
    });
  }, [pathname]);

  return (
    <>
      <Preloader />
      <CustomCursor />
      <SmoothScroll />
      <GsapScrollProvider />
      <Header onOpenMobileMenu={() => setMobileMenuOpen(true)} />
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      <div id="antra-smooth-wrapper">
        <div id="antra-smooth-content">
          <main>{children}</main>
          <Footer />
        </div>
      </div>

      <FloatingWhatsApp />
    </>
  );
}
