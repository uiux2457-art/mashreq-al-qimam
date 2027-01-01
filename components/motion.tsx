"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { setScrollEngine } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);
export default function Motion() {
  useEffect(() => {
    const match = gsap.matchMedia();
    match.add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({
        lerp: 0.105,
        smoothWheel: true,
        anchors: true,
        autoRaf: false,
        prevent: () => !!document.querySelector("dialog[open]"),
      });
      setScrollEngine(lenis);
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      const hero = document.querySelector<HTMLElement>(".hero");
      if (hero) {
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        intro
          .from(".scene", { scale: 1.12, duration: 2.8, ease: "power2.out" })
          .from(".tower-crop", { opacity: 0, yPercent: 6, duration: 1.45 }, 0)
          .from(".mast", { opacity: 0, y: -12, duration: 1 }, 0.06)
          .from(".script", { opacity: 0, y: 24, duration: 1.1 }, 0.14)
          .from(
            ".word",
            {
              opacity: 0,
              xPercent: (i) => (i === 0 ? 13 : -13),
              duration: 1.45,
            },
            0.2,
          )
          .from(
            ".play,.intro-copy,.hero-foot",
            { opacity: 0, y: 14, duration: 0.9, stagger: 0.09 },
            0.32,
          );
        gsap
          .timeline({
            scrollTrigger: {
              trigger: ".hero-stage",
              start: "top top",
              end: "bottom bottom",
              scrub: 0.45,
            },
            defaults: { ease: "none", duration: 1 },
          })
          .to(".moving-city", { scale: 1.15 }, 0)
          .to(".tower-zoom", { scale: 1.32 }, 0)
          .to(".foreground", { scale: 1.19 }, 0)
          .to(
            ".headline,.support,.hero-foot-wrap",
            { autoAlpha: 0, yPercent: -12, duration: 0.72 },
            0,
          )
          .to(".veil", { opacity: 1, duration: 0.65 }, 0.35);
      }
      document.querySelectorAll("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 96%", once: true },
        });
      });
      const refresh = () => ScrollTrigger.refresh();
      document.fonts.ready.then(refresh);
      return () => {
        gsap.ticker.remove(tick);
        setScrollEngine();
        lenis.destroy();
      };
    });
    match.add(
      "(prefers-reduced-motion: no-preference) and (pointer: fine)",
      () => {
        const hero = document.querySelector<HTMLElement>(".hero");
        if (!hero) return;
        const layers = [
          [".sky", 4],
          [".city", 8],
          [".headline", 12],
          [".tower", 17],
          [".near", 19],
        ] as const;
        const moves = layers.map(([s, d]) => ({
          d,
          x: gsap.quickTo(s, "x", { duration: 1.3, ease: "power3.out" }),
          y: gsap.quickTo(s, "y", { duration: 1.2, ease: "power3.out" }),
        }));
        const point = (evt?: PointerEvent) =>
          moves.forEach(({ x, y, d }) => {
            x(evt ? (evt.clientX / innerWidth - 0.5) * d : 0);
            y(evt ? (evt.clientY / innerHeight - 0.5) * d * 0.55 : 0);
          });
        const reset = () => point();
        hero.addEventListener("pointermove", point);
        hero.addEventListener("pointerleave", reset);
        return () => {
          hero.removeEventListener("pointermove", point);
          hero.removeEventListener("pointerleave", reset);
        };
      },
    );
    return () => match.revert();
  }, []);
  return null;
}
