import { Reveal, Kicker } from "@/components/ui";
import { BADGES, asset } from "@/lib/data";

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-32">
      <div className="blob left-[-12%] top-[30%] h-96 w-96 bg-sand/50 [animation-delay:-9s]" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal className="order-2 lg:order-1">
          <div className="relative mx-auto max-w-md">
            <div className="overflow-hidden rounded-3xl border border-line bg-surface p-3 shadow-2xl shadow-sand/60">
              <img
                src={asset("/images/laura-locker.png")}
                alt="Laura in her The Gym Group team uniform at Liverpool ONE"
                className="img-editorial rounded-2xl object-cover"
              />
            </div>
            <div className="absolute -bottom-4 left-1/2 w-max -translate-x-1/2 rounded-full border border-line bg-surface/90 px-5 py-2 text-sm shadow-lg backdrop-blur">
              The Gym Group · Liverpool ONE team
            </div>
          </div>
        </Reveal>

        <div className="order-1 lg:order-2">
          <Reveal>
            <Kicker>Meet Laura</Kicker>
            <h2 className="font-display text-5xl font-semibold tracking-tight md:text-6xl">
              Behind every{" "}
              <span className="font-accent italic text-cherry">confident</span>{" "}
              gym girl.
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-fog">
              Laura qualified as a personal trainer in 2025 and joined the team
              at The Gym Group, Liverpool ONE. She coaches women and gym
              beginners who know they want to start — they just don&rsquo;t
              know where.
            </p>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-fog">
              No drill-sergeant energy. No judgement. Just structured,
              personal coaching from someone who documents her own journey as
              honestly as she&rsquo;ll guide yours.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <ul className="mt-8 flex flex-wrap gap-3">
              {BADGES.map((b) => (
                <li
                  key={b}
                  className="rounded-full border border-line bg-surface px-4 py-2 text-sm font-medium"
                >
                  {b}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.28}>
            <p className="mt-10 font-accent text-2xl italic text-ink/80">
              &ldquo;Grateful always I get to call this my job.&rdquo;
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
