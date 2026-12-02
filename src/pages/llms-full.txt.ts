import { md, cvMarkdown, workMarkdown } from '../lib/render';
import { getPosts, fmtDate } from '../lib/content';
import { SITE } from '../data/site';

export const GET = async () => {
  const posts = await getPosts();
  const body = posts.map((p) => `# ${p.data.title}\n\nPublished: ${fmtDate(p.data.pubDate)} · ${SITE.url}/blog/${p.id}/\n\n${p.body}`).join('\n\n---\n\n');
  return md(`${cvMarkdown()}\n---\n\n${await workMarkdown()}\n---\n\n${body}`);
};
