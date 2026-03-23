import Link from 'next/link';
import { getFeaturedProjects, getSkills, getWorkExperiences, groupSkillsByCategory, getMetafieldValue } from '@/lib/cosmic';
import ProjectCard from '@/components/ProjectCard';
import SkillBar from '@/components/SkillBar';
import ExperienceCard from '@/components/ExperienceCard';
import type { MetafieldValue } from '@/types';

export default async function HomePage() {
  const [projects, skills, experiences] = await Promise.all([
    getFeaturedProjects(),
    getSkills(),
    getWorkExperiences(),
  ]);

  const groupedSkills = groupSkillsByCategory(skills);
  const categoryKeys = Object.keys(groupedSkills);
  const recentExperiences = experiences.slice(0, 3);

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden pb-20 pt-32">
        {/* Background gradient effects */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-brand-500/10 blur-3xl" />
          <div className="absolute right-1/4 top-32 h-96 w-96 rounded-full bg-purple-500/10 blur-3xl" />
        </div>

        <div className="section-container text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-4 py-2 text-sm text-brand-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
            Available for new projects
          </div>

          <h1 className="mb-6 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Hi, I&apos;m{' '}
            <span className="gradient-text">Danny Blacka</span>
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-lg text-surface-400 sm:text-xl">
            Creative developer crafting beautiful, performant digital experiences.
            I turn ideas into elegant solutions through clean code and thoughtful design.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-8 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/25"
            >
              View Projects
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Link>
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 rounded-xl border border-surface-700 bg-surface-800/50 px-8 py-3.5 font-semibold text-surface-200 transition-all duration-300 hover:border-surface-600 hover:bg-surface-800"
            >
              My Experience
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="section-container">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-400">
                Portfolio
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="hidden items-center gap-1 text-sm font-medium text-brand-400 transition-colors hover:text-brand-300 sm:flex"
            >
              View all
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {projects.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-12 text-center">
              <p className="text-surface-400">No projects yet. Add some in your Cosmic dashboard!</p>
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
            >
              View all projects
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Skills Overview */}
      <section className="border-y border-surface-800/50 bg-surface-900/30 py-20">
        <div className="section-container">
          <div className="mb-12 text-center">
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-400">
              Expertise
            </p>
            <h2 className="text-3xl font-bold sm:text-4xl">
              Skills & Technologies
            </h2>
          </div>

          {categoryKeys.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2">
              {categoryKeys.map((category) => {
                const categorySkills = groupedSkills[category];
                if (!categorySkills || categorySkills.length === 0) {
                  return null;
                }
                return (
                  <div
                    key={category}
                    className="rounded-2xl border border-surface-800 bg-surface-900/50 p-6"
                  >
                    <h3 className="mb-4 text-lg font-semibold text-surface-200">
                      {category}
                    </h3>
                    <div className="space-y-3">
                      {categorySkills.slice(0, 5).map((skill) => (
                        <SkillBar key={skill.id} skill={skill} />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-12 text-center">
              <p className="text-surface-400">No skills added yet. Add some in your Cosmic dashboard!</p>
            </div>
          )}

          <div className="mt-8 text-center">
            <Link
              href="/skills"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
            >
              View all skills
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Recent Experience */}
      <section className="py-20">
        <div className="section-container">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-400">
                Career
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Work Experience
              </h2>
            </div>
            <Link
              href="/experience"
              className="hidden items-center gap-1 text-sm font-medium text-brand-400 transition-colors hover:text-brand-300 sm:flex"
            >
              View all
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          {recentExperiences.length > 0 ? (
            <div className="space-y-6">
              {recentExperiences.map((experience, index) => (
                <ExperienceCard
                  key={experience.id}
                  experience={experience}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-12 text-center">
              <p className="text-surface-400">No work experience added yet.</p>
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link
              href="/experience"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand-400 transition-colors hover:text-brand-300"
            >
              View all experience
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-t border-surface-800/50 bg-surface-900/30 py-20">
        <div className="section-container text-center">
          <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
            Let&apos;s work together
          </h2>
          <p className="mx-auto mb-8 max-w-lg text-surface-400">
            I&apos;m always open to discussing new projects, creative ideas, or
            opportunities to be part of your vision.
          </p>
          <a
            href="mailto:hello@dannyblacka.com"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-8 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-brand-600 hover:shadow-lg hover:shadow-brand-500/25"
          >
            Get in Touch
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </div>
      </section>
    </>
  );
}