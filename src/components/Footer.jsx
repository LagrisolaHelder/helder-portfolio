import { site } from '../data/site.js';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted md:flex-row">
        <p>
          © {year} {site.name}. All rights reserved.
        </p>
        <p className="flex items-center gap-2">
          Built with
          <span className="text-accent">React</span>·
          <span className="text-accent">Tailwind</span>·
          <span className="text-accent">Three.js</span>·
          <span className="text-accent">Anime.js</span>
        </p>
        <a href="#top" className="transition-colors hover:text-ink">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
