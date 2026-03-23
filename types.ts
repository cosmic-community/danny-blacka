// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, unknown>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Project object type
export interface Project extends CosmicObject {
  type: 'projects';
  metadata: {
    description?: string;
    screenshot?: {
      url: string;
      imgix_url: string;
    };
    tech_stack?: string;
    live_url?: string;
    github_url?: string;
    featured?: boolean | string;
  };
}

// Work Experience object type
export interface WorkExperience extends CosmicObject {
  type: 'work-experience';
  metadata: {
    company?: string;
    role?: string;
    start_date?: string;
    end_date?: string;
    description?: string;
  };
}

// Skill object type
export interface Skill extends CosmicObject {
  type: 'skills';
  metadata: {
    category?: string;
    proficiency?: string | number;
    icon?: string;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Grouped skills by category
export type GroupedSkills = Record<string, Skill[]>;

// Metafield value helper type
export type MetafieldValue = string | number | boolean | { key: string; value: string } | null | undefined;