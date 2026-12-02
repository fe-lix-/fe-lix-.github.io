import { CV } from '../data/cv';
import { SITE } from '../data/site';
import { getPosts, getProjects, fmtDate } from './content';

const abs = (p: string) => new URL(p, SITE.url).href;
export const md = (body: string) =>
  new Response(body.trim() + '\n', { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });

export const cvMarkdown = () => `# ${SITE.name} — CV

${SITE.jobTitle}, ${SITE.location}. ${CV.summary}

## Experience
${CV.experience.map((j) => `### ${j.role}, ${j.company}\n${j.period} · ${j.location}\n${j.points.map((p) => `- ${p}`).join('\n')}`).join('\n\n')}

${CV.education.length ? `## Education\n${CV.education.map((e) => `- ${e.title}, ${e.school} (${e.period})`).join('\n')}\n\n` : ''}## Skills
${CV.skills.join(', ')}

## Languages
${CV.languages.join(', ')}

## Talks & conferences
${CV.talks.map((t) => `- ${t.title} (${t.year})`).join('\n')}
`;

export async function blogIndexMarkdown() {
  const posts = await getPosts();
  return `# Blog — ${SITE.name}\n\n${posts.map((p) => `- [${p.data.title}](${abs(`/blog/${p.id}.md`)}) (${fmtDate(p.data.pubDate)}): ${p.data.description}`).join('\n')}`;
}

export async function workMarkdown() {
  const projects = await getProjects();
  return `# Work — ${SITE.name}\n\n${projects
    .map((p) => `## ${p.data.title} (${p.data.year})\n${p.data.description}\n${p.data.url ? `- URL: ${p.data.url}\n` : ''}${p.data.repo ? `- Source: ${p.data.repo}\n` : ''}${p.data.stack.length ? `- Stack: ${p.data.stack.join(', ')}\n` : ''}`)
    .join('\n')}`;
}

export async function siteJson() {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  return {
    name: SITE.name,
    url: SITE.url,
    description: SITE.description,
    contact: SITE.contact || SITE.github,
    posts: posts.map((p) => ({
      slug: p.id,
      title: p.data.title,
      description: p.data.description,
      date: fmtDate(p.data.pubDate),
      tags: p.data.tags,
      url: abs(`/blog/${p.id}/`),
      markdown: abs(`/blog/${p.id}.md`),
    })),
    projects: projects.map((p) => ({ title: p.data.title, description: p.data.description, year: p.data.year, url: p.data.url, repo: p.data.repo, stack: p.data.stack })),
    cv: CV,
  };
}
