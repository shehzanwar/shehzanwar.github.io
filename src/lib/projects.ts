// src/lib/projects.ts
import type { CollectionEntry } from 'astro:content';

export const statusLabel: Record<CollectionEntry<'projects'>['data']['status'], string> = {
  shipped:       'Shipped',
  'in-progress': 'In progress',
  archived:      'Completed',
};
