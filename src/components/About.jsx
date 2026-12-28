import Reveal from './Reveal.jsx';
import SectionHeading from './SectionHeading.jsx';
import { about } from '../data/about.js';

export default function About() {
  return (
    <section id="about" className="bg-surface py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="Clean code, thoughtful products."
          />
        </Reveal>

        <div className="mt-12 grid gap-12 md:grid-cols-2">
          <Reveal delay={60}>
            <div className="space-y-5 text-lg leading-relaxed text-muted">
              {about.bio.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="grid gap-4 sm:grid-cols-2">
              {about.services.map((service) => (
                <div
                  key={service.title}
                  className="rounded-2xl border border-line bg-white p-5 transition-colors hover:border-accent"
                >
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <h4 className="text-sm font-bold text-ink">
                      {service.title}
                    </h4>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="mt-14">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted">
              Toolbox
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {about.tools.map((tool) => (
                <span
                  key={tool}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-sm text-ink"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
