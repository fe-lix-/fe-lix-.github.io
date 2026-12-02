import { getCollection } from 'astro:content';

export const getPosts = async () =>
  (await getCollection('blog', (p) => !p.data.draft)).sort((a, b) => +b.data.pubDate - +a.data.pubDate);

export const getProjects = async () =>
  (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);

export const fmtDate = (d: Date) => d.toISOString().slice(0, 10);
