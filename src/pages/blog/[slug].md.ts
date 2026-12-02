import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import { fmtDate } from '../../lib/content';
import { SITE } from '../../data/site';

export const getStaticPaths = (async () => {
  const posts = await getCollection('blog', (p) => !p.data.draft);
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) => {
  const { post } = props as { post: Awaited<ReturnType<typeof getCollection<'blog'>>>[number] };
  const d = post.data;
  const body = `# ${d.title}\n\nPublished: ${fmtDate(d.pubDate)}\nAuthor: ${SITE.name}\nURL: ${SITE.url}/blog/${post.id}/\nTags: ${d.tags.join(', ')}\n\n${post.body}\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
