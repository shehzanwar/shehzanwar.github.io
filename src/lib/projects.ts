// src/lib/projects.ts
import type { CollectionEntry } from 'astro:content';

export const statusLabel: Record<CollectionEntry<'projects'>['data']['status'], string> = {
  shipped:       'Shipped',
  'in-progress': 'In progress',
  archived:      'Completed',
};

/** Featured first (by order), then the rest, newest first. */
export function sortProjects(projects: CollectionEntry<'projects'>[]) {
  return [...projects].sort((a, b) => {
    if (a.data.featured !== b.data.featured) return a.data.featured ? -1 : 1;
    if (a.data.featured) return a.data.order - b.data.order;
    return b.data.publishedAt.getTime() - a.data.publishedAt.getTime();
  });
}
