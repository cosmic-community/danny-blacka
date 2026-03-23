import type { WorkExperience } from '@/types';

interface ExperienceCardProps {
  experience: WorkExperience;
  index: number;
  showTimeline?: boolean;
}

export default function ExperienceCard({
  experience,
  index,
  showTimeline = false,
}: ExperienceCardProps) {
  const company = experience.metadata?.company || '';
  const role = experience.metadata?.role || experience.title;
  const startDate = experience.metadata?.start_date || '';
  const endDate = experience.metadata?.end_date || '';
  const description = experience.metadata?.description || '';

  // Format dates
  const formatDate = (dateStr: string): string => {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        year: 'numeric',
      });
    } catch {
      return dateStr;
    }
  };

  const formattedStart = formatDate(startDate);
  const formattedEnd = endDate ? formatDate(endDate) : 'Present';
  const dateRange = formattedStart
    ? `${formattedStart} — ${formattedEnd}`
    : '';
  const isPresent = !endDate;

  return (
    <div
      className={`relative ${showTimeline ? 'md:pl-16' : ''}`}
    >
      {/* Timeline dot */}
      {showTimeline && (
        <div className="absolute left-4 top-6 hidden h-4 w-4 items-center justify-center md:flex">
          <div
            className={`h-3 w-3 rounded-full border-2 ${
              isPresent
                ? 'border-brand-400 bg-brand-500'
                : 'border-surface-600 bg-surface-800'
            }`}
          />
        </div>
      )}

      <div className="card-hover rounded-2xl border border-surface-800 bg-surface-900/50 p-6">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-surface-100">{role}</h3>
            {company && (
              <p className="text-sm font-medium text-brand-400">{company}</p>
            )}
          </div>
          {dateRange && (
            <div className="flex items-center gap-2">
              {isPresent && (
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              )}
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  isPresent
                    ? 'bg-emerald-500/10 text-emerald-400'
                    : 'bg-surface-800 text-surface-400'
                }`}
              >
                {dateRange}
              </span>
            </div>
          )}
        </div>

        {description && (
          <div className="text-sm leading-relaxed text-surface-400">
            {description.split('\n').map((paragraph: string, i: number) => {
              if (!paragraph.trim()) return null;
              return (
                <p key={i} className={i > 0 ? 'mt-2' : ''}>
                  {paragraph}
                </p>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}