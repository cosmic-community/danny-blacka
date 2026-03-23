import type { Metadata } from 'next';
import { getProjects } from '@/lib/cosmic';
import ProjectCard from '@/components/ProjectCard';

export const metadata: Metadata = {
  title: 'Projects — Danny Blacka',
  description: 'Browse my portfolio of projects, from web applications to creative experiments.',
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <section className="pb-20 pt-32">
      <div className="section-container">
        {/* Page Header */}
        <div className="mb-12">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-400">
            Portfolio
          </p>
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            My Projects
          </h1>
          <p className="max-w-2xl text-lg text-surface-400">
            A collection of projects I&apos;ve built — from full-stack web applications to
            creative experiments and open-source contributions.
          </p>
        </div>

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-16 text-center">
            <div className="mb-4 text-5xl">🚀</div>
            <h3 className="mb-2 text-xl font-semibold">No projects yet</h3>
            <p className="text-surface-400">
              Projects will appear here once added to your Cosmic dashboard.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}