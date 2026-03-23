import { createBucketClient } from '@cosmicjs/sdk';
import type { Project, WorkExperience, Skill, MetafieldValue } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

// Helper to check error status
function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
}

// Helper to safely extract metafield values (for select-dropdown, radio-buttons, etc.)
export function getMetafieldValue(field: MetafieldValue): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}

// Fetch all projects
export async function getProjects(): Promise<Project[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'projects' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at'])
      .depth(1);

    return response.objects as Project[];
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch projects');
  }
}

// Fetch featured projects
export async function getFeaturedProjects(): Promise<Project[]> {
  try {
    const allProjects = await getProjects();
    const featured = allProjects.filter((p) => {
      const val = p.metadata?.featured;
      return val === true || val === 'true' || val === 'True';
    });
    // If no featured projects, return the first 3
    return featured.length > 0 ? featured.slice(0, 6) : allProjects.slice(0, 3);
  } catch {
    return [];
  }
}

// Fetch single project by slug
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'projects', slug })
      .props(['id', 'title', 'slug', 'metadata', 'content', 'created_at'])
      .depth(1);

    return response.object as Project;
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return null;
    }
    throw new Error('Failed to fetch project');
  }
}

// Fetch all work experiences
export async function getWorkExperiences(): Promise<WorkExperience[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'work-experience' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at'])
      .depth(1);

    // Sort by start_date descending (newest first)
    const experiences = response.objects as WorkExperience[];
    return experiences.sort((a, b) => {
      const dateA = new Date(a.metadata?.start_date || '1970-01-01').getTime();
      const dateB = new Date(b.metadata?.start_date || '1970-01-01').getTime();
      return dateB - dateA;
    });
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch work experiences');
  }
}

// Fetch all skills
export async function getSkills(): Promise<Skill[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'skills' })
      .props(['id', 'title', 'slug', 'metadata', 'created_at'])
      .depth(1);

    return response.objects as Skill[];
  } catch (error: unknown) {
    if (hasStatus(error) && error.status === 404) {
      return [];
    }
    throw new Error('Failed to fetch skills');
  }
}

// Group skills by category
export function groupSkillsByCategory(skills: Skill[]): Record<string, Skill[]> {
  const grouped: Record<string, Skill[]> = {};
  for (const skill of skills) {
    const category = getMetafieldValue(skill.metadata?.category as MetafieldValue) || 'Other';
    if (!grouped[category]) {
      grouped[category] = [];
    }
    grouped[category].push(skill);
  }
  return grouped;
}