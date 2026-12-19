import { Reveal, SectionLabel } from './PrintKit';

const TENETS = [
  {
    number: '01',
    color: 'text-vermilion',
    title: 'Latency is an architectural feature',
    body: 'In real-time voice and search, every millisecond counts. I design with jitter buffers, careful caching, and fewer serialization layers instead of piling on weight.',
  },
  {
    number: '02',
    color: 'text-cobalt',
    title: 'Graceful degradation and backpressure',
    body: 'Downstream timeouts and database saturation will happen. I build strict circuit breakers, exponential jitter backoff, and clear failure boundaries.',
  },
  {
    number: '03',
    color: 'text-mustard',
    title: 'Developer ergonomics and portability',
    body: 'Tools should run anywhere without bloated runtimes. I favor standalone scripts, documented endpoints, and contracts that are easy to check.',
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-b-2 border-ink bg-paper py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-7">
            <Reveal>
              <SectionLabel index="04" label="Field notes" />
              <h2 className="mt-4 font-display text-[clamp(2.5rem,6vw,4.8rem)] leading-[0.92] tracking-[-0.035em]">
                Systems that stay up.
                <br />
                <span className="text-vermilion">Tools that stay quiet.</span>
              </h2>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-soft sm:text-lg">
                <p>
                  My work sits at the meeting point of{' '}
                  <strong className="font-bold text-ink">
                    distributed backend systems
                  </strong>
                  ,{' '}
                  <strong className="font-bold text-ink">
                    real-time streaming AI pipelines
                  </strong>
                  , and{' '}
                  <strong className="font-bold text-ink">
                    developer tooling
                  </strong>
                  . Over the past 2+ years I have shipped production services
                  built on async FastAPI backends, Telegram delivery bots, and
                  hybrid semantic search over PostgreSQL + pgvector.
                </p>
                <p>
                  Whether I am wiring a low-latency assistant, indexing
                  multidimensional embeddings, or muting ads on an Android
                  phone without asking for internet access, I care about
                  deterministic behavior, careful error handling, and clean
                  system boundaries.
                </p>
                <p>
                  At{' '}
                  <span className="font-mono text-sm text-ink sm:text-base">
                    leolabs.com.et
                  </span>
                  , every app tries to solve one real problem without dark
                  patterns: software that helps first and stays out of the way.
                </p>
              </div>

              <dl className="mt-7 grid grid-cols-1 gap-0 border-2 border-ink bg-paper-deep sm:grid-cols-2">
                <div className="border-b-2 border-ink p-4 sm:border-b-0 sm:border-r-2">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                    Base location
                  </dt>
                  <dd className="mt-1.5 break-words text-base font-bold leading-snug sm:text-lg">
                    Addis Ababa, Ethiopia (UTC+3)
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink-soft">
                    Work preference
                  </dt>
                  <dd className="mt-1.5 break-words text-base font-bold leading-snug sm:text-lg">
                    Remote worldwide / async
                  </dd>
                </div>
              </dl>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="min-w-0 lg:col-span-5">
            <div className="border-2 border-ink bg-paper shadow-[6px_6px_0_0_#1B1714]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink bg-mustard px-4 py-3">
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.15em]">
                  Three working rules
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em]">
                  Notes / 04
                </span>
              </div>

              <ol>
                {TENETS.map((tenet, index) => (
                  <li
                    key={tenet.number}
                    className={`flex min-w-0 gap-4 p-5 sm:p-6 ${
                      index < TENETS.length - 1
                        ? 'border-b-2 border-ink'
                        : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`shrink-0 font-display text-[2.4rem] leading-none tracking-[-0.03em] sm:text-[2.8rem] ${tenet.color}`}
                    >
                      {tenet.number}
                    </span>
                    <div className="min-w-0">
                      <h3 className="break-words font-display text-[1.45rem] leading-[1.05] sm:text-[1.6rem]">
                        {tenet.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-soft sm:text-[15px]">
                        {tenet.body}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
