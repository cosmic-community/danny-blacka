import Link from 'next/link';
import type { Project } from '@/types';

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const screenshot = project.metadata?.screenshot;
  const description = project.metadata?.description || '';
  const techStackRaw = project.metadata?.tech_stack || '';
  const techTags = techStackRaw
    .split(',')
    .map((t: string) => t.trim())
    .filter(Boolean);
  const liveUrl = project.metadata?.live_url || '';
  const githubUrl = project.metadata?.github_url || '';

  return (
    <div className="card-hover group overflow-hidden rounded-2xl border border-surface-800 bg-surface-900/50">
      {/* Screenshot */}
      <Link href={`/projects/${project.slug}`} className="block overflow-hidden">
        <div className="relative aspect-video overflow-hidden bg-surface-800">
          {screenshot?.imgix_url ? (
            <img
              src={`${screenshot.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
              alt={`${project.title} screenshot`}
              width={400}
              height={225}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-4xl">
              🚀
            </div>
          )}
          {/* Hover overlay */}
          <div className="absolute inset-0 flex items-center justify-center bg-brand-500/0 transition-colors duration-300 group-hover:bg-brand-500/10">
            <span className="translate-y-4 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
              View Details →
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <Link href={`/projects/${project.slug}`}>
          <h3 className="mb-2 text-lg font-bold transition-colors group-hover:text-brand-400">
            {project.title}
          </h3>
        </Link>

        {description && (
          <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-surface-400">
            {description}
          </p>
        )}

        {/* Tech Tags */}
        {techTags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-1.5">
            {techTags.slice(0, 4).map((tag: string) => (
              <span
                key={tag}
                className="rounded-md bg-surface-800 px-2 py-0.5 text-xs font-medium text-surface-400"
              >
                {tag}
              </span>
            ))}
            {techTags.length > 4 && (
              <span className="rounded-md bg-surface-800 px-2 py-0.5 text-xs font-medium text-surface-500">
                +{techTags.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Links */}
        <div className="flex items-center gap-3">
          {liveUrl && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-400 transition-colors hover:text-brand-300"
              onClick={(e) => e.stopPropagation()}
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Live Demo
            </a>
          )}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-surface-500 transition-colors hover:text-surface-300"
              onClick={(e) => e.stopPropagation()}
            >
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
              Source
            </a>
          )}
        </div>
      </div>
    </div>
  );
}