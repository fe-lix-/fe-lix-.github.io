// Registers site tools with WebMCP (navigator.modelContext) when the browser supports it. No-op otherwise.
(() => {
  const mc = navigator.modelContext;
  if (!mc || !mc.registerTool) return;
  let data;
  const load = () => (data ??= fetch('/api/site.json').then((r) => r.json()));
  const text = (t) => ({ content: [{ type: 'text', text: typeof t === 'string' ? t : JSON.stringify(t, null, 2) }] });
  const tools = [
    {
      name: 'search_posts',
      description: 'Search blog posts by keyword or tag. Returns title, date, tags and URL.',
      inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'Keyword or tag; empty returns all posts' } } },
      execute: async ({ query = '' }) => {
        const q = query.toLowerCase();
        const { posts } = await load();
        return text(posts.filter((p) => !q || `${p.title} ${p.description} ${p.tags.join(' ')}`.toLowerCase().includes(q)));
      },
    },
    {
      name: 'get_post',
      description: 'Get the full Markdown of a blog post by slug.',
      inputSchema: { type: 'object', properties: { slug: { type: 'string' } }, required: ['slug'] },
      execute: async ({ slug }) => {
        const r = await fetch(`/blog/${encodeURIComponent(slug)}.md`);
        return r.ok ? text(await r.text()) : text(`No post with slug "${slug}".`);
      },
    },
    {
      name: 'list_projects',
      description: 'List projects Félix has built, with stack and links.',
      inputSchema: { type: 'object', properties: {} },
      execute: async () => text((await load()).projects),
    },
    {
      name: 'get_cv',
      description: "Get Félix's CV as Markdown.",
      inputSchema: { type: 'object', properties: {} },
      execute: async () => text(await (await fetch('/cv.md')).text()),
    },
    {
      name: 'get_contact',
      description: "Get Félix's preferred public contact route (email address or profile URL).",
      inputSchema: { type: 'object', properties: {} },
      execute: async () => text((await load()).contact),
    },
  ];
  for (const t of tools) { try { mc.registerTool(t); } catch (e) { /* already registered */ } }
})();
