"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Reset hover states on route change
  useEffect(() => {
    const cursor = cursorRef.current;
    const viewButton = viewRef.current;
    if (cursor) {
      cursor.classList.remove("cursor-lg", "cursor-blend");
      cursor.style.opacity = "1";
    }
    if (viewButton) {
      viewButton.classList.remove("active");
    }
  }, [pathname]);

  useEffect(() => {
    // Disable custom cursor on touch/coarse-pointer devices
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches
    ) {
      return;
    }

    const cursor = cursorRef.current;
    const viewButton = viewRef.current;
    if (!cursor || !viewButton) return;

    let targetX = 0;
    let targetY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let viewX = 0;
    let viewY = 0;
    let rafId: number | null = null;
    let running = false;

    const animate = () => {
      if (!running) return;
      cursorX += (targetX - cursorX) * 0.35;
      cursorY += (targetY - cursorY) * 0.35;
      viewX += (targetX - viewX) * 0.18;
      viewY += (targetY - viewY) * 0.18;

      cursor.style.setProperty("--tl-cx", `${cursorX}px`);
      cursor.style.setProperty("--tl-cy", `${cursorY}px`);
      cursor.style.visibility = "inherit";

      viewButton.style.setProperty("--tl-vx", `${viewX}px`);
      viewButton.style.setProperty("--tl-vy", `${viewY}px`);

      rafId = window.requestAnimationFrame(animate);
    };

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      if (target.closest(".antra-hover-view")) {
        viewButton.classList.add("active");
        cursor.style.opacity = "0";
      }
      if (target.closest(".cursor-effect")) {
        cursor.classList.add("cursor-lg", "cursor-blend");
      }
    };

    const onMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const related = e.relatedTarget as HTMLElement | null;
      if (!target) return;

      if (
        target.closest(".antra-hover-view") &&
        !related?.closest(".antra-hover-view")
      ) {
        viewButton.classList.remove("active");
        cursor.style.opacity = "1";
      }
      if (
        target.closest(".cursor-effect") &&
        !related?.closest(".cursor-effect")
      ) {
        cursor.classList.remove("cursor-lg", "cursor-blend");
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    document.addEventListener("mouseout", onMouseOut, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      document.removeEventListener("mouseout", onMouseOut);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      running = false;
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="mt-cursor"></div>
      <div ref={viewRef} className="mt-cursor-view"></div>
    </>
  );
}
