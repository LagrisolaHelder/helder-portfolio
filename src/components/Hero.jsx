import { useEffect } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import anime from '../lib/anime.js';
import { site } from '../data/site.js';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion.js';
import ThreeBackground from './ThreeBackground.jsx';

export default function Hero() {
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;

    const tl = anime.timeline({ easing: 'easeOutExpo' });
    tl.add({
      targets: '.hero-eyebrow',
      translateY: [16, 0],
      opacity: [0, 1],
      duration: 600,
    })
      .add(
        {
          targets: '.hero-word',
          translateY: [30, 0],
          opacity: [0, 1],
          duration: 900,
          delay: anime.stagger(60),
        },
        '-=350'
      )
      .add(
        {
          targets: '.hero-sub',
          translateY: [20, 0],
          opacity: [0, 1],
          duration: 700,
        },
        '-=600'
      )
      .add(
        {
          targets: '.hero-cta',
          translateY: [16, 0],
          opacity: [0, 1],
          duration: 700,
        },
        '-=550'
      )
      .add(
        {
          targets: '.hero-img',
          translateY: [24, 0],
          scale: [0.96, 1],
          opacity: [0, 1],
          duration: 800,
        },
        '-=650'
      );

    return () => tl.pause();
  }, [reduced]);

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <ThreeBackground />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pb-16 pt-28 md:grid-cols-[1.05fr_0.95fr] md:pt-24">
        <div className={reduced ? '' : 'will-animate'}>
          <p className="hero-eyebrow inline-flex items-center gap-2 text-sm font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
        
          </p>

          <h1 className="mt-6 text-5xl font-black leading-[1.02] tracking-tight text-ink sm:text-6xl md:text-7xl">
            {site.headline.map((word, i) => (
              <span
                key={i}
                className={`hero-word mr-[0.22em] inline-block ${
                  word.accent ? 'text-accent' : ''
                }`}
              >
                {word.text}
              </span>
            ))}
          </h1>

          <p className="hero-sub mt-7 max-w-md text-lg leading-relaxed text-muted">
            {site.intro}
          </p>

          <div className="hero-cta mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              View Work
              <ArrowDown size={16} />
            </a>
            <a href="#contact" className="btn-secondary">
              Get in Touch
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="hero-img relative mx-auto w-full max-w-sm md:max-w-none">
          <div className="absolute -inset-4 rounded-[2rem] bg-accent/15 blur-3xl" />
          <div className="group relative overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="aspect-[4/5]">
              <img
                src={site.portrait}
                alt={`Portrait of ${site.name}`}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                loading="eager"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1 bg-accent" />
          </div>
          <div className="absolute -left-3 -top-3 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink shadow-sm">
            {site.role}
          </div>
        </div>
      </div>
    </section>
  );
}
