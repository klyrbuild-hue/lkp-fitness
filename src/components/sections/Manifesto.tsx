"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MANIFESTO } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Manifesto() {
  const section = useRef<HTMLElement>(null);
  const words = MANIFESTO.split(" ");
  const accentFrom = words.length - 2; // "Just start."

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(".m-word", { color: "#111111" });
        gsap.set(".m-accent", { color: "#d62839" });
        return;
      }
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: "+=160%",
          pin: true,
          scrub: 0.6,
        },
      });
      tl.to(".m-word", { color: "#111111", stagger: 0.08, ease: "none" }).to(
        ".m-accent",
        { color: "#d62839", stagger: 0.06, ease: "none" },
        ">-0.15"
      );
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} className="relative">
      <div className="flex h-screen flex-col items-center justify-center px-6">
        <p className="mb-10 text-xs font-semibold uppercase tracking-[0.3em] text-fog">
          The manifesto
        </p>
        <p className="max-w-5xl text-center font-display text-4xl font-semibold leading-tight md:text-6xl lg:text-7xl">
          {words.map((w, i) => (
            <span
              key={i}
              className={`m-word inline-block ${i >= accentFrom ? "m-accent" : ""}`}
              style={{ color: "#d9cabc" }}
            >
              {w}
              {i < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
        <p className="mt-10 font-accent text-xl italic text-fog">— Laura, LKP Fitness</p>
      </div>
    </section>
  );
}
