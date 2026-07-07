"use client";

import { motion } from "framer-motion";
import { CtaButton } from "@/components/ui";
import { DM_URL, asset } from "@/lib/data";

const EASE = [0.22, 1, 0.36, 1] as const;
const up = (delay: number) => ({
  initial: { opacity: 0, y: 48 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, delay, ease: EASE },
});

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16">
      {/* atmosphere */}
      <div className="blob left-[-10%] top-[5%] h-[30rem] w-[30rem] bg-blush/35" />
      <div className="blob right-[-12%] top-[30%] h-[30rem] w-[30rem] bg-sand/60 [animation-delay:-8s]" />
      <div className="blob bottom-[-20%] left-[30%] h-[26rem] w-[26rem] bg-coral/20 [animation-delay:-15s]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.p
            {...up(1.35)}
            className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-fog"
          >
            Personal Trainer & Online Coach — The Gym Group, Liverpool ONE
          </motion.p>

          <motion.h1
            {...up(1.5)}
            className="font-display text-[17vw] font-bold leading-[0.9] tracking-tight sm:text-8xl xl:text-[9rem]"
          >
            LKP
            <br />
            FITNESS<span className="text-cherry">.</span>
          </motion.h1>

          <motion.p {...up(1.7)} className="mt-8 max-w-md text-lg text-fog">
            Fat loss · Strength · Muscle growth · Glute growth · Hyrox-style
            training.{" "}
            <span className="font-accent italic text-ink">
              &ldquo;Just start. It&rsquo;ll be the best thing you ever
              do.&rdquo;
            </span>
          </motion.p>

          <motion.div {...up(1.85)} className="mt-10 flex flex-wrap items-center gap-6">
            <CtaButton href={DM_URL} large>
              Claim your free taster
            </CtaButton>
            <a
              href="#programs"
              className="group text-base font-medium text-ink"
            >
              Explore programs{" "}
              <span className="inline-block transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </a>
          </motion.div>
        </div>

        {/* arch portrait */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, delay: 1.6, ease: EASE }}
          className="relative mx-auto w-full max-w-sm lg:max-w-md"
        >
          <div className="overflow-hidden rounded-t-[999px] rounded-b-3xl border border-line shadow-2xl shadow-sand/60">
            <img
              src={asset("/images/laura-hero.png")}
              alt="Laura, personal trainer, on the gym floor at The Gym Group Liverpool ONE"
              className="img-editorial aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.04]"
            />
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-line bg-surface/90 px-6 py-2.5 text-sm font-medium shadow-lg backdrop-blur">
            Laura — <span className="text-cherry">@lkp.fitness</span>
          </div>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.6, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-xs uppercase tracking-[0.3em] text-fog"
      >
        Scroll
      </motion.div>
    </section>
  );
}
