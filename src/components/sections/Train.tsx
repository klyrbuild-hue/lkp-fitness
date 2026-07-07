"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TRAIN_CARDS, DM_URL } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Train() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mm = gsap.matchMedia(section);
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getX = () => -(track.current!.scrollWidth - window.innerWidth);
        gsap.to(track.current, {
          x: getX,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${-getX()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
      }
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={section} id="train" className="scroll-mt-24">
      <div className="flex items-center overflow-hidden max-md:overflow-x-auto md:h-screen">
        <div ref={track} className="flex w-max items-center gap-8 px-6 py-16 md:px-24 max-md:w-full max-md:flex-col max-md:items-stretch">
          {/* intro slide */}
          <div className="shrink-0 md:w-[34rem]">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-cherry">
              Real sessions · real prescriptions
            </p>
            <h2 className="font-display text-5xl font-semibold tracking-tight md:text-7xl">
              Train with{" "}
              <span className="font-accent italic text-cherry">her</span>.
            </h2>
            <p className="mt-6 max-w-sm text-lg text-fog">
              Everything below is pulled from her actual sessions at Liverpool
              ONE — not a template.
            </p>
          </div>

          {TRAIN_CARDS.map((c) =>
            c.img ? (
              <article
                key={c.title}
                className="shrink-0 overflow-hidden rounded-3xl border border-line bg-surface shadow-lg transition-shadow duration-500 hover:shadow-2xl md:w-[30rem]"
              >
                <div className="overflow-hidden">
                  <img
                    src={c.img}
                    alt={c.alt}
                    className="img-editorial h-64 w-full object-cover transition-transform duration-700 hover:scale-[1.05]"
                  />
                </div>
                <div className="p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cherry">
                    {c.kicker}
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-semibold">{c.title}</h3>
                  <p className="mt-3 leading-relaxed text-fog">{c.copy}</p>
                </div>
              </article>
            ) : (
              <article
                key={c.title}
                className="relative shrink-0 overflow-hidden rounded-3xl bg-ink p-10 text-cream shadow-xl md:flex md:w-[26rem] md:flex-col md:justify-between md:self-stretch"
              >
                <div className="blob right-[-20%] top-[-15%] h-56 w-56 bg-cherry/25" />
                <div className="relative">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-blush">
                    {c.kicker}
                  </p>
                  <h3 className="mt-2 font-display text-4xl font-semibold">{c.title}</h3>
                  <p className="mt-4 leading-relaxed text-cream/75">{c.copy}</p>
                </div>
                <a
                  href={DM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative mt-10 inline-block w-max rounded-full bg-cherry px-7 py-3.5 font-semibold text-white shadow-lg shadow-cherry/30 transition-transform duration-300 hover:scale-[1.04]"
                >
                  DM to book →
                </a>
              </article>
            )
          )}

          {/* workout numbers slide */}
          <div className="shrink-0 rounded-3xl border border-line bg-surface p-10 md:w-[26rem]">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cherry">
              The Hyrox finisher
            </p>
            <ul className="mt-6 space-y-4 font-num text-xl md:text-2xl">
              <li>
                <span className="font-semibold text-cherry">10</span> snatches — left
              </li>
              <li>
                <span className="font-semibold text-cherry">10</span> wall balls
              </li>
              <li>
                <span className="font-semibold text-cherry">10</span> snatches — right
              </li>
              <li>
                <span className="font-semibold text-cherry">10</span> wall balls
              </li>
            </ul>
            <p className="mt-6 font-accent text-xl italic text-fog">× 3 sets. That&rsquo;s it.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
