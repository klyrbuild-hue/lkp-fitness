import { Reveal } from "@/components/ui";
import { asset } from "@/lib/data";

export default function Journey() {
  return (
    <section
      id="journey"
      className="relative scroll-mt-24 overflow-hidden bg-ink py-32 text-cream"
    >
      <div className="blob left-[-8%] top-[10%] h-96 w-96 bg-cherry/15" />
      <div className="blob bottom-[-10%] right-[-6%] h-80 w-80 bg-coral/10 [animation-delay:-11s]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-white/10 shadow-2xl">
            <img
              src={asset("/images/transformation.png")}
              alt="Laura's own before and after transformation — documented glute growth progress"
              className="img-editorial w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
          <p className="mt-4 text-sm text-cream/50">
            Her own journey — documented, not stock.
          </p>
        </Reveal>

        <div>
          <Reveal>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-blush">
              The journey
            </p>
            <h2 className="font-accent text-5xl italic leading-tight md:text-7xl">
              Remember why you started.
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-cream/75">
              Laura doesn&rsquo;t just coach it — she lives it. Her own training
              is documented week by week: the cut, the PBs, the hip-thrust
              progress, the Gymshark 66 challenge she saw through to the end.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <blockquote className="mt-10 border-l-2 border-cherry pl-6 font-accent text-2xl italic leading-snug text-cream/90">
              &ldquo;Every fitness coach, personal trainer or expert was also
              once a beginner too. Let me help you.&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
