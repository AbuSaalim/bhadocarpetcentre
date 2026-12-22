"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "@/data/siteConfig";
import BrandCrest from "./BrandCrest";

interface HeaderProps {
  onOpenMobileMenu: () => void;
}

export default function Header({ onOpenMobileMenu }: HeaderProps) {
  const pathname = usePathname();
  const [isFixed, setIsFixed] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const updateHeight = () => {
      const el = headerRef.current;
      if (el) {
        const primary = el.querySelector<HTMLElement>(".primary-header");
        if (primary && !primary.classList.contains("fixed")) {
          el.style.height = `${primary.offsetHeight}px`;
        }
      }
    };

    const onScroll = () => {
      setIsFixed(window.scrollY >= 110);
    };

    updateHeight();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateHeight);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <header ref={headerRef} className="header sticky-active">
      <div className={`primary-header ${isFixed ? "fixed" : ""}`}>
        <div className="container">
          <div className="primary-header-inner header-nav-centered">
            <div className="header-logo-wrap">
              <div className="header-logo d-lg-block">
                <Link href="/" className="custom-brand-logo">
                  <span className="brand-crest">
                    <BrandCrest size={46} />
                  </span>
                  <span className="brand-wordmark">
                    <span className="brand-main">Bhadohi</span>
                    <span className="brand-divider"></span>
                    <span className="brand-sub">Carpet Centre</span>
                  </span>
                </Link>
              </div>
            </div>

            <div className="header-menu-wrap d-none d-lg-flex">
              <div className="mobile-menu-items">
                <ul>
                  {NAV_ITEMS.map((item) => (
                    <li
                      key={item.href}
                      className={`${isActive(item.href) ? "active" : ""} ${
                        item.children ? "menu-item-has-children" : ""
                      }`.trim()}
                    >
                      <Link href={item.href}>
                        {item.label}
                        {item.children && (
                          <i
                            className="fa-regular fa-chevron-down ms-1"
                            style={{ fontSize: "10px", opacity: 0.8 }}
                          ></i>
                        )}
                      </Link>
                      {item.children && (
                        <ul className="sub-menu">
                          {item.children.map((sub) => (
                            <li
                              key={sub.href}
                              className={
                                pathname === sub.href ? "active" : undefined
                              }
                            >
                              <Link href={sub.href}>{sub.label}</Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="header-spacer-wrap d-none d-lg-block"></div>
            <div className="header-right-item d-lg-none mobile-side-menu-toggle">
              <button
                type="button"
                aria-label="Open mobile menu"
                onClick={onOpenMobileMenu}
                style={{
                  color: "#ffffff",
                  fontSize: "22px",
                  padding: "6px 8px",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <i className="fa-sharp fa-solid fa-bars"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
