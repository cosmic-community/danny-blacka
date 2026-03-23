import type { Metadata } from 'next';
import { getWorkExperiences } from '@/lib/cosmic';
import ExperienceCard from '@/components/ExperienceCard';

export const metadata: Metadata = {
  title: 'Experience — Danny Blacka',
  description: 'My professional work experience, career timeline, and roles.',
};

export default async function ExperiencePage() {
  const experiences = await getWorkExperiences();

  return (
    <section className="pb-20 pt-32">
      <div className="section-container">
        {/* Page Header */}
        <div className="mb-12">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-400">
            Career
          </p>
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            Work Experience
          </h1>
          <p className="max-w-2xl text-lg text-surface-400">
            A timeline of my professional journey, the companies I&apos;ve worked with,
            and the impact I&apos;ve made along the way.
          </p>
        </div>

        {/* Timeline */}
        {experiences.length > 0 ? (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute bottom-0 left-6 top-0 hidden w-px bg-surface-800 md:block" />

            <div className="space-y-8">
              {experiences.map((experience, index) => (
                <ExperienceCard
                  key={experience.id}
                  experience={experience}
                  index={index}
                  showTimeline
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-16 text-center">
            <div className="mb-4 text-5xl">💼</div>
            <h3 className="mb-2 text-xl font-semibold">No experience added yet</h3>
            <p className="text-surface-400">
              Work experience entries will appear here once added to your Cosmic dashboard.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}