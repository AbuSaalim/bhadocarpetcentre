"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";

gsap.registerPlugin(ScrollTrigger);

export default function GsapScrollProvider() {
  const pathname = usePathname();

  useEffect(() => {
    const splitInstances: SplitType[] = [];

    const ctx = gsap.context(() => {
      // 1. Sub-heading / [data-text-animation] character reveal
      const textTargets = document.querySelectorAll<HTMLElement>(
        "[data-text-animation], .section-heading .sub-heading"
      );
      textTargets.forEach((el) => {
        const split = new SplitType(el, { types: "chars,words" });
        splitInstances.push(split);

        if (split.chars && split.chars.length > 0) {
          gsap.from(split.chars, {
            x: 24,
            opacity: 0,
            duration: 0.75,
            stagger: 0.025,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          });
        }
      });

      // 2. .fade-wrapper -> .fade-top staggered reveal
      const wrappers = document.querySelectorAll<HTMLElement>(".fade-wrapper");
      wrappers.forEach((section) => {
        const fadeItems = section.querySelectorAll<HTMLElement>(".fade-top");
        fadeItems.forEach((element, index) => {
          const delay = Math.min(index * 0.08, 0.4);
          gsap.fromTo(
            element,
            { opacity: 0, y: 55 },
            {
              opacity: 1,
              y: 0,
              duration: 0.85,
              delay,
              ease: "power2.out",
              scrollTrigger: {
                trigger: element,
                start: "top 92%",
                once: true,
              },
            }
          );
        });
      });

      // 3. .slide-anim directional reveal
      const slideItems = document.querySelectorAll<HTMLElement>(".slide-anim");
      slideItems.forEach((item) => {
        const direction = item.getAttribute("data-direction") || "bottom";
        const offset = Number(item.getAttribute("data-offset")) || 60;
        const duration = Number(item.getAttribute("data-duration")) || 1.0;
        const delay = Number(item.getAttribute("data-delay")) || 0.12;
        const ease = item.getAttribute("data-ease") || "power2.out";

        const fromVars: gsap.TweenVars = {
          opacity: 0,
          duration,
          delay,
          ease,
          scrollTrigger: {
            trigger: item,
            start: "top 88%",
            once: true,
          },
        };

        if (direction === "left") fromVars.x = -offset;
        else if (direction === "right") fromVars.x = offset;
        else if (direction === "top") fromVars.y = -offset;
        else fromVars.y = offset;

        gsap.from(item, fromVars);
      });

      // 4. Sticky sidebar (.pin-inner / .pin-box) on desktop
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        const pinInner = document.querySelector<HTMLElement>(".pin-inner");
        const pinBox = document.querySelector<HTMLElement>(".pin-box");
        const scrollContent = document.querySelector<HTMLElement>(".scroll-content");

        if (!pinInner || !pinBox || !scrollContent) return;

        const trigger = ScrollTrigger.create({
          trigger: pinInner,
          start: "-150px top",
          endTrigger: scrollContent,
          end: "bottom bottom",
          pin: pinBox,
        });

        return () => trigger.kill();
      });

      // 5. Gallery Scroll Scrub (.gallary-wrap -> .gallery-scroll-wrap)
      const galleryWraps = document.querySelectorAll<HTMLElement>(".gallary-wrap");
      galleryWraps.forEach((section) => {
        const imageContainer = section.querySelector<HTMLElement>(
          ".gallery-scroll-wrap"
        );
        if (!imageContainer) return;

        let scrollDistance = -(window.innerWidth / 3);
        if (section.classList.contains("gallery-scroll-direction-ltr")) {
          scrollDistance = scrollDistance * -1;
        }

        gsap.to(imageContainer, {
          x: scrollDistance,
          ease: "sine.out",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.5,
            anticipatePin: 1,
          },
        });
      });
    });

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
      splitInstances.forEach((s) => s.revert());
    };
  }, [pathname]);

  return null;
}
