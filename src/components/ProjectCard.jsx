import {
  ArrowUpRight,
  Github,
  Monitor,
  Layers,
  Smartphone,
  ShoppingBag,
  Flower,
  Wrench,
  Scissors,
  MessageSquare,
} from 'lucide-react';

const ICONS = {
  monitor: Monitor,
  layers: Layers,
  smartphone: Smartphone,
  shoppingBag: ShoppingBag,
  flower: Flower,
  wrench: Wrench,
  scissors: Scissors,
  messageSquare: MessageSquare,
};

export default function ProjectCard({ project }) {
  const Icon = ICONS[project.icon] || Monitor;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:shadow-xl hover:shadow-accent/10">
      {/* Visual header */}
      <div
        className={`relative h-52 overflow-hidden bg-gradient-to-br ${project.visual}`}
      >
        <Icon
          className="absolute bottom-5 right-5 h-24 w-24 text-ink/10 transition-all duration-500 group-hover:scale-110 group-hover:text-accent/40"
          strokeWidth={1}
        />
        <span className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-ink backdrop-blur">
          {project.year}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-bold tracking-tight text-ink">
            {project.title}
          </h3>
          <div className="flex gap-1">
            {project.links?.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} — live site`}
                className="rounded-full p-2 text-muted transition-colors hover:bg-accent/10 hover:text-accent"
              >
                <ArrowUpRight size={18} />
              </a>
            )}
            {project.links?.code && (
              <a
                href={project.links.code}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} — source code`}
                className="rounded-full p-2 text-muted transition-colors hover:bg-accent/10 hover:text-accent"
              >
                <Github size={18} />
              </a>
            )}
          </div>
        </div>

        <p className="text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line bg-white px-3 py-1 text-xs text-muted"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
