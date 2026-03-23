// app/projects/[slug]/page.tsx
import type { Metadata } from 'next';
import Link from 'next/link';
import { getProjectBySlug, getProjects, getMetafieldValue } from '@/lib/cosmic';
import { notFound } from 'next/navigation';
import type { MetafieldValue } from '@/types';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    return { title: 'Project Not Found — Danny Blacka' };
  }

  return {
    title: `${project.title} — Danny Blacka`,
    description: project.metadata?.description || `Details about ${project.title}`,
  };
}

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const description = project.metadata?.description || '';
  const screenshot = project.metadata?.screenshot;
  const techStackRaw = project.metadata?.tech_stack || '';
  const techTags = techStackRaw
    .split(',')
    .map((t: string) => t.trim())
    .filter(Boolean);
  const liveUrl = project.metadata?.live_url || '';
  const githubUrl = project.metadata?.github_url || '';

  return (
    <section className="pb-20 pt-32">
      <div className="section-container">
        {/* Back Button */}
        <Link
          href="/projects"
          className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-surface-400 transition-colors hover:text-brand-400"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Back to Projects
        </Link>

        {/* Project Header */}
        <div className="mb-8">
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">{project.title}</h1>

          {/* Tech Stack */}
          {techTags.length > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {techTags.map((tag: string) => (
                <span
                  key={tag}
                  className="rounded-full bg-brand-500/10 px-3 py-1 text-sm font-medium text-brand-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/25"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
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
                className="inline-flex items-center gap-2 rounded-xl border border-surface-700 bg-surface-800/50 px-6 py-2.5 text-sm font-semibold text-surface-200 transition-all duration-300 hover:border-surface-600 hover:bg-surface-800"
              >
                <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                Source Code
              </a>
            )}
          </div>
        </div>

        {/* Screenshot */}
        {screenshot?.imgix_url && (
          <div className="mb-10 overflow-hidden rounded-2xl border border-surface-800">
            <img
              src={`${screenshot.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
              alt={`${project.title} screenshot`}
              width={1600}
              height={900}
              className="w-full"
            />
          </div>
        )}

        {/* Description */}
        {description && (
          <div className="max-w-3xl">
            <h2 className="mb-4 text-2xl font-bold">About This Project</h2>
            <div className="prose prose-invert max-w-none text-surface-300 leading-relaxed">
              {description.split('\n').map((paragraph: string, i: number) => (
                <p key={i} className="mb-4">{paragraph}</p>
              ))}
            </div>
          </div>
        )}

        {/* Content (if any rich content) */}
        {project.content && (
          <div className="mt-8 max-w-3xl">
            <div
              className="prose prose-invert max-w-none text-surface-300"
              dangerouslySetInnerHTML={{ __html: project.content }}
            />
          </div>
        )}
      </div>
    </section>
  );
}