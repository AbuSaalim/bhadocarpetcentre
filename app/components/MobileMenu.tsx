"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_ITEMS, SITE_CONFIG, getWhatsAppUrl } from "@/data/siteConfig";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const pathname = usePathname();
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const waUrl = getWhatsAppUrl("Hello Bhadohi Carpet Centre");

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.replace(/\/$/, ""));
  };

  return (
    <>
      <div className={`mobile-side-menu ${isOpen ? "is-open" : ""}`}>
        <div className="side-menu-content">
          <div className="side-menu-head">
            <Link href="/" className="custom-brand-logo" onClick={onClose}>
              <span className="brand-crest">
                <img
                  src="/assets/img/logo/bhadohi-emblem.svg"
                  alt="Bhadohi Carpet Centre Crest"
                />
              </span>
              <span className="brand-wordmark">
                <span className="brand-main">Bhadohi</span>
                <span className="brand-divider"></span>
                <span className="brand-sub">Carpet Centre</span>
              </span>
            </Link>
            <button
              type="button"
              className="mobile-side-menu-close"
              aria-label="Close mobile menu"
              onClick={onClose}
            >
              <i className="fa-regular fa-xmark"></i>
            </button>
          </div>

          <div className="side-menu-wrap">
            <nav className="mean-nav" aria-label="Mobile Navigation">
              <ul style={{ listStyle: "none", padding: 0, margin: "16px 0" }}>
                {NAV_ITEMS.map((item) => {
                  const hasChildren = Boolean(item.children?.length);
                  const isExpanded = openDropdown === item.label;
                  return (
                    <li
                      key={item.href}
                      style={{
                        borderBottom: "1px solid rgba(255,255,255,0.08)",
                        padding: "10px 0",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Link
                          href={item.href}
                          onClick={onClose}
                          style={{
                            color: isActive(item.href) ? "#CAA05C" : "#ffffff",
                            fontWeight: isActive(item.href) ? 600 : 400,
                            fontSize: "16px",
                            display: "block",
                          }}
                        >
                          {item.label}
                        </Link>
                        {hasChildren && (
                          <button
                            type="button"
                            aria-label={`Toggle ${item.label}`}
                            onClick={() =>
                              setOpenDropdown(isExpanded ? null : item.label)
                            }
                            style={{
                              color: "#CAA05C",
                              fontSize: "16px",
                              padding: "4px 8px",
                            }}
                          >
                            <i
                              className={`fa-regular ${
                                isExpanded ? "fa-minus" : "fa-plus"
                              }`}
                            ></i>
                          </button>
                        )}
                      </div>
                      {hasChildren && isExpanded && (
                        <ul
                          style={{
                            listStyle: "none",
                            padding: "8px 0 4px 14px",
                            margin: 0,
                          }}
                        >
                          {item.children!.map((sub) => (
                            <li key={sub.href} style={{ padding: "6px 0" }}>
                              <Link
                                href={sub.href}
                                onClick={onClose}
                                style={{
                                  color:
                                    pathname === sub.href
                                      ? "#CAA05C"
                                      : "#d4d4d8",
                                  fontSize: "14px",
                                  display: "block",
                                }}
                              >
                                {sub.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="side-menu-contact">
            <div className="side-menu-header">
              <h3>Contact Bhadohi Carpets</h3>
            </div>
            <ul className="side-menu-list">
              <li>
                <i className="fas fa-map-marker-alt"></i>
                <p>{SITE_CONFIG.thaneShowroom.short}</p>
              </li>
              <li>
                <i className="fab fa-whatsapp"></i>
                <a href={waUrl} target="_blank" rel="noopener noreferrer">
                  Chat with Us on WhatsApp
                </a>
              </li>
              <li>
                <i className="fas fa-envelope-open-text"></i>
                <a href={`mailto:${SITE_CONFIG.email}`}>{SITE_CONFIG.email}</a>
              </li>
            </ul>
          </div>

          <ul className="side-menu-social">
            <li className="facebook">
              <a href={SITE_CONFIG.social.facebook} aria-label="Facebook">
                <i className="fab fa-facebook-f"></i>
              </a>
            </li>
            <li className="instagram">
              <a href={SITE_CONFIG.social.instagram} aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
            </li>
            <li className="whatsapp">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div
        className={`mobile-side-menu-overlay ${isOpen ? "is-open" : ""}`}
        onClick={onClose}
      ></div>
    </>
  );
}
