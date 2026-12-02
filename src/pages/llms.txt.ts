import { md } from '../lib/render';
import { SITE } from '../data/site';
import { getPosts, getProjects } from '../lib/content';

export const GET = async () => {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);
  return md(`# ${SITE.name}

> ${SITE.description}

Every page has a Markdown twin: append \`.md\` to the path (blog posts) or use the links below. Structured data: ${SITE.url}/api/site.json

## Pages
- [CV](${SITE.url}/cv.md): experience, education, skills
- [Work](${SITE.url}/work.md): projects and experiments
- [Blog index](${SITE.url}/blog.md): all posts
- [Agents](${SITE.url}/agents/): how agents can use this site

## Posts
${posts.map((p) => `- [${p.data.title}](${SITE.url}/blog/${p.id}.md): ${p.data.description}`).join('\n')}

## Projects
${projects.map((p) => `- ${p.data.title} (${p.data.year}): ${p.data.description}`).join('\n')}

## Optional
- [Full content in one file](${SITE.url}/llms-full.txt)
- [RSS](${SITE.url}/rss.xml)
`);
};
