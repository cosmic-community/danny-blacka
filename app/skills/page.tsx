import type { Metadata } from 'next';
import { getSkills, groupSkillsByCategory } from '@/lib/cosmic';
import SkillBar from '@/components/SkillBar';

export const metadata: Metadata = {
  title: 'Skills — Danny Blacka',
  description: 'My technical skills, tools, and technologies organized by category.',
};

export default async function SkillsPage() {
  const skills = await getSkills();
  const groupedSkills = groupSkillsByCategory(skills);
  const categoryKeys = Object.keys(groupedSkills);

  return (
    <section className="pb-20 pt-32">
      <div className="section-container">
        {/* Page Header */}
        <div className="mb-12">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-brand-400">
            Expertise
          </p>
          <h1 className="mb-4 text-4xl font-bold sm:text-5xl">
            Skills & Technologies
          </h1>
          <p className="max-w-2xl text-lg text-surface-400">
            A comprehensive overview of my technical toolkit — the languages,
            frameworks, and tools I use to bring ideas to life.
          </p>
        </div>

        {/* Skills by Category */}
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
                  className="rounded-2xl border border-surface-800 bg-surface-900/50 p-6 transition-all duration-300 hover:border-surface-700"
                >
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10 text-brand-400">
                      <CategoryIcon category={category} />
                    </div>
                    <h2 className="text-xl font-bold">{category}</h2>
                    <span className="ml-auto rounded-full bg-surface-800 px-2.5 py-0.5 text-xs font-medium text-surface-400">
                      {categorySkills.length}
                    </span>
                  </div>
                  <div className="space-y-4">
                    {categorySkills.map((skill) => (
                      <SkillBar key={skill.id} skill={skill} showLabel />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-16 text-center">
            <div className="mb-4 text-5xl">🛠️</div>
            <h3 className="mb-2 text-xl font-semibold">No skills added yet</h3>
            <p className="text-surface-400">
              Skills will appear here once added to your Cosmic dashboard.
            </p>
          </div>
        )}

        {/* Summary Stats */}
        {skills.length > 0 && (
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-6 text-center">
              <p className="text-3xl font-bold text-brand-400">{skills.length}</p>
              <p className="mt-1 text-sm text-surface-400">Total Skills</p>
            </div>
            <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-6 text-center">
              <p className="text-3xl font-bold text-brand-400">{categoryKeys.length}</p>
              <p className="mt-1 text-sm text-surface-400">Categories</p>
            </div>
            <div className="rounded-2xl border border-surface-800 bg-surface-900/50 p-6 text-center">
              <p className="text-3xl font-bold text-brand-400">
                {Math.round(
                  skills.reduce((acc, s) => {
                    const prof = Number(s.metadata?.proficiency) || 0;
                    return acc + prof;
                  }, 0) / Math.max(skills.length, 1)
                )}%
              </p>
              <p className="mt-1 text-sm text-surface-400">Avg Proficiency</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

// Helper component for category icons
function CategoryIcon({ category }: { category: string }) {
  const lower = category.toLowerCase();
  if (lower.includes('front')) {
    return (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 7.5l3 2.25-3 2.25m4.5 0h3m-9 8.25h13.5A2.25 2.25 0 0021 18V6a2.25 2.25 0 00-2.25-2.25H5.25A2.25 2.25 0 003 6v12a2.25 2.25 0 002.25 2.25z" />
      </svg>
    );
  }
  if (lower.includes('back')) {
    return (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 14.25h13.5m-13.5 0a3 3 0 01-3-3m3 3a3 3 0 100 6h13.5a3 3 0 100-6m-16.5-3a3 3 0 013-3h13.5a3 3 0 013 3m-19.5 0a4.5 4.5 0 01.9-2.7L5.737 5.1a3.375 3.375 0 012.7-1.35h7.126c1.062 0 2.062.5 2.7 1.35l2.587 3.45a4.5 4.5 0 01.9 2.7m0 0a3 3 0 01-3 3m0 3h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008zm-3 6h.008v.008h-.008v-.008zm0-6h.008v.008h-.008v-.008z" />
      </svg>
    );
  }
  if (lower.includes('design') || lower.includes('ui')) {
    return (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.146 6.32a15.996 15.996 0 00-4.649 4.763m3.42 3.42a6.776 6.776 0 00-3.42-3.42" />
      </svg>
    );
  }
  if (lower.includes('tool') || lower.includes('devops')) {
    return (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.42 15.17l-5.04-3.025a.563.563 0 010-.964l5.04-3.025M11.42 15.17l5.04-3.025a.563.563 0 000-.964l-5.04-3.025M11.42 15.17V20.5m0-9.33V4.5" />
      </svg>
    );
  }
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
    </svg>
  );
}