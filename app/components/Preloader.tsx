"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function Preloader() {
  const [visible, setVisible] = useState(true);
  const preloaderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = preloaderRef.current;
    if (!el) return;

    const innerBars = el.querySelectorAll<HTMLElement>(".inner-bar");
    let increment = 0;
    let cancelled = false;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    function animateBars() {
      if (cancelled) return;

      for (let i = 0; i < 2; i++) {
        const bar = innerBars[i + increment];
        if (bar) {
          const randomWidth = Math.floor(Math.random() * 101);
          gsap.to(bar, {
            width: `${randomWidth}%`,
            duration: 0.25,
            ease: "none",
          });
        }
      }

      timeoutId = setTimeout(() => {
        if (cancelled) return;

        for (let i = 0; i < 2; i++) {
          const bar = innerBars[i + increment];
          if (bar) {
            gsap.to(bar, {
              width: "100%",
              duration: 0.25,
              ease: "none",
            });
          }
        }

        increment += 2;

        if (increment < innerBars.length) {
          animateBars();
        } else {
          const preloaderTL = gsap.timeline({
            onComplete: () => {
              if (!cancelled) {
                setVisible(false);
              }
            },
          });

          preloaderTL.to(el, {
            opacity: 0,
            duration: 0.45,
            ease: "power2.out",
          });

          preloaderTL.call(() => {
            window.dispatchEvent(new CustomEvent("bhadohi:preload-done"));
          });
        }
      }, 90);
    }

    animateBars();

    const safetyTimeout = setTimeout(() => {
      if (!cancelled) {
        window.dispatchEvent(new CustomEvent("bhadohi:preload-done"));
        setVisible(false);
      }
    }, 1600);

    return () => {
      cancelled = true;
      if (timeoutId) clearTimeout(timeoutId);
      clearTimeout(safetyTimeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div ref={preloaderRef} className="preloader overflow-hidden">
      <div className="site-name">
        <span>BHADOHI</span>
      </div>
      <div className="preloader-gutters">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div key={idx} className="bar">
            <div className="inner-bar"></div>
          </div>
        ))}
      </div>
    </div>
  );
}
