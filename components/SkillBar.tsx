import type { Skill, MetafieldValue } from '@/types';
import { getMetafieldValue } from '@/lib/cosmic';

interface SkillBarProps {
  skill: Skill;
  showLabel?: boolean;
}

export default function SkillBar({ skill, showLabel = false }: SkillBarProps) {
  const proficiencyRaw = skill.metadata?.proficiency;
  const proficiency = Number(proficiencyRaw) || 0;
  const clampedProficiency = Math.min(100, Math.max(0, proficiency));
  const icon = skill.metadata?.icon || '';

  // Determine color based on proficiency level
  let barColor = 'bg-brand-500';
  if (clampedProficiency >= 90) {
    barColor = 'bg-emerald-500';
  } else if (clampedProficiency >= 70) {
    barColor = 'bg-brand-500';
  } else if (clampedProficiency >= 50) {
    barColor = 'bg-amber-500';
  } else {
    barColor = 'bg-surface-500';
  }

  return (
    <div className="group">
      <div className="mb-1.5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon && <span className="text-sm">{icon}</span>}
          <span className="text-sm font-medium text-surface-200">
            {skill.title}
          </span>
        </div>
        <span className="text-xs font-medium text-surface-500 transition-colors group-hover:text-surface-300">
          {clampedProficiency}%
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-surface-800">
        <div
          className={`h-full rounded-full ${barColor} transition-all duration-1000 ease-out`}
          style={{ width: `${clampedProficiency}%` }}
        />
      </div>
    </div>
  );
}