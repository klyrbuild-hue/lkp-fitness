import { Reveal, Kicker } from "@/components/ui";
import { PROGRAMS, OFFER_INCLUDES, OFFER_EXTRAS, DM_URL } from "@/lib/data";

export default function Programs() {
  return (
    <section id="programs" className="relative scroll-mt-24 py-32">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <Kicker>What she coaches</Kicker>
          <h2 className="max-w-3xl font-display text-5xl font-semibold tracking-tight md:text-6xl">
            Programs built around <span className="font-accent italic text-cherry">you</span>.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROGRAMS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.08}>
              <article className="group h-full rounded-3xl border border-line bg-surface p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-sand/50">
                <p className="font-num text-sm font-medium text-cherry">{p.n}</p>
                <h3 className="mt-4 font-display text-2xl font-semibold md:text-3xl">
                  {p.title}
                </h3>
                <p className="mt-3 leading-relaxed text-fog">{p.copy}</p>
                <div className="mt-6 h-px w-8 bg-cherry transition-all duration-500 group-hover:w-16" />
              </article>
            </Reveal>
          ))}

          {/* every plan includes */}
          <Reveal delay={0.4}>
            <article className="h-full rounded-3xl bg-ink p-8 text-cream shadow-xl">
              <p className="font-num text-sm font-medium text-blush">+</p>
              <h3 className="mt-4 font-display text-2xl font-semibold md:text-3xl">
                Every plan includes
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-cream/80">
                {[...OFFER_INCLUDES, ...OFFER_EXTRAS].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cherry" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <p className="mt-12 text-fog">
            No public price list — every plan is personal.{" "}
            <a
              href={DM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cherry underline-offset-4 hover:underline"
            >
              DM for plans →
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
