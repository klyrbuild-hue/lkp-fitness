"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Reveal, Kicker, CtaButton } from "@/components/ui";
import { TASTER_STEPS, DM_URL } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

export default function Taster() {
  const section = useRef<HTMLElement>(null);
  const line = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (line.current) line.current.style.transform = "scaleY(1)";
      return;
    }
    const ctx = gsap.context(() => {
      gsap.fromTo(
        line.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top 60%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        }
      );
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={section} id="taster" className="relative scroll-mt-24 overflow-hidden py-32">
      <div className="blob right-[-10%] top-[15%] h-96 w-96 bg-blush/40 [animation-delay:-5s]" />

      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <Kicker>The flagship offer — completely free</Kicker>
          <h2 className="max-w-3xl font-display text-5xl font-semibold tracking-tight md:text-6xl">
            Your first session costs{" "}
            <span className="font-accent italic text-cherry">nothing</span>.
          </h2>
        </Reveal>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_24rem]">
          {/* timeline */}
          <div className="relative pl-10">
            <div className="absolute left-2 top-2 bottom-2 w-px bg-line">
              <div
                ref={line}
                className="h-full w-full origin-top bg-cherry"
                style={{ transform: "scaleY(0)" }}
              />
            </div>
            <ol className="space-y-14">
              {TASTER_STEPS.map((s, i) => (
                <li key={s.n} className="relative">
                  <span className="absolute -left-10 top-1.5 size-4 -translate-x-[7px] rounded-full border-2 border-cherry bg-cream" />
                  <Reveal delay={i * 0.07}>
                    <p className="font-num text-sm font-medium text-cherry">{s.n}</p>
                    <h3 className="mt-1 font-display text-2xl font-semibold md:text-3xl">
                      {s.title}
                    </h3>
                    <p className="mt-2 max-w-md text-fog">{s.copy}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>

          {/* sticky CTA panel */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal delay={0.1}>
              <div className="rounded-3xl border border-line bg-surface p-9 shadow-xl shadow-sand/40">
                <p className="font-display text-3xl font-semibold leading-tight">
                  Free 30-minute
                  <br />
                  taster session
                </p>
                <p className="mt-4 text-fog">
                  Message the word{" "}
                  <span className="rounded-md bg-blush/50 px-2 py-0.5 font-num font-semibold text-ink">
                    TASTER
                  </span>{" "}
                  on Instagram and Laura takes it from there.
                </p>
                <div className="mt-8">
                  <CtaButton href={DM_URL} large>
                    Send &ldquo;TASTER&rdquo; →
                  </CtaButton>
                </div>
                <p className="mt-6 text-xs leading-relaxed text-fog">
                  Requires membership at The Gym Group, Liverpool ONE. No
                  commitment beyond the session.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
