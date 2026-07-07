import { Reveal, CtaButton } from "@/components/ui";
import { DM_URL, IG_URL, PHONE, PHONE_HREF, EMAIL, asset } from "@/lib/data";

const IG_THUMBS = [
  { src: asset("/images/laura-hero.png"), alt: "Laura on the gym floor" },
  { src: asset("/images/class-full.png"), alt: "A full group class training" },
  {
    src: asset("/images/class-circle.png"),
    alt: "Ladies Who Lift press-up circle",
  },
  { src: asset("/images/transformation.png"), alt: "Laura's transformation" },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="relative scroll-mt-24 overflow-hidden py-36 text-center">
        <div className="blob left-[10%] top-[20%] h-80 w-80 bg-blush/40 [animation-delay:-4s]" />
        <div className="blob right-[8%] bottom-[15%] h-72 w-72 bg-sand/50 [animation-delay:-13s]" />

        <div className="relative mx-auto max-w-4xl px-6">
          <Reveal>
            <p className="mb-6 text-xs font-semibold uppercase tracking-[0.3em] text-fog">
              Ready when you are
            </p>
            <h2 className="font-accent text-7xl italic leading-none text-ink md:text-9xl">
              Just start.
            </h2>
            <p className="mt-6 text-xl text-fog">
              It&rsquo;ll be the best thing you ever do.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-12">
              <CtaButton href={DM_URL} large>
                Message &ldquo;TASTER&rdquo; on Instagram
              </CtaButton>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-base">
              <a
                href={PHONE_HREF}
                className="font-num font-medium text-ink transition-colors hover:text-cherry"
              >
                {PHONE}
              </a>
              <span className="hidden text-line sm:inline">·</span>
              <a
                href={`mailto:${EMAIL}`}
                className="font-medium text-ink transition-colors hover:text-cherry"
              >
                {EMAIL}
              </a>
            </div>
            <p className="mt-5 text-sm text-fog">
              The Gym Group · Liverpool ONE, Liverpool, UK
            </p>
          </Reveal>

          <Reveal delay={0.25}>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-16 inline-flex items-end gap-3"
              aria-label="Visit @lkp.fitness on Instagram"
            >
              {IG_THUMBS.map((t, i) => (
                <img
                  key={t.src}
                  src={t.src}
                  alt={t.alt}
                  className={`img-editorial size-20 rounded-2xl border border-line object-cover shadow-md transition-transform duration-500 hover:-translate-y-2 md:size-24 ${
                    i % 2 ? "translate-y-2" : ""
                  }`}
                />
              ))}
            </a>
            <p className="mt-5 text-sm font-medium text-cherry">@lkp.fitness →</p>
          </Reveal>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-ink pb-10 pt-16 text-cream/70">
        <div className="blob left-[20%] top-[-40%] h-64 w-64 bg-cherry/20" />
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            <p className="font-display text-2xl font-bold tracking-tight text-cream">
              LKP<span className="text-cherry">.</span>FITNESS
            </p>
            <nav className="flex flex-wrap gap-x-7 gap-y-2 text-sm">
              <a href="#programs" className="transition-colors hover:text-cream">Programs</a>
              <a href="#journey" className="transition-colors hover:text-cream">Journey</a>
              <a href="#taster" className="transition-colors hover:text-cream">Free Taster</a>
              <a href="#about" className="transition-colors hover:text-cream">About</a>
              <a href="#train" className="transition-colors hover:text-cream">Train</a>
            </nav>
            <a
              href={IG_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-cream/20 px-5 py-2 text-sm transition-all duration-300 hover:border-cherry hover:text-cream"
            >
              Instagram ↗
            </a>
          </div>
          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-cream/10 pt-6 text-xs text-cream/40 md:flex-row">
            <p>© 2026 LKP Fitness — Laura, Personal Trainer & Online Coach</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1">
              <a href={PHONE_HREF} className="transition-colors hover:text-cream">
                {PHONE}
              </a>
              <a
                href={`mailto:${EMAIL}`}
                className="transition-colors hover:text-cream"
              >
                {EMAIL}
              </a>
              <span>The Gym Group · Liverpool ONE</span>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
