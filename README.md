# felix.delval.eu

Personal site: blog, work, CV. Astro, static output, no client JS framework, deployed to GitHub Pages by Actions.

- Write a post: add `src/content/blog/<slug>.md` (frontmatter: title, description, pubDate, tags).
- Add a project: `src/content/projects/<slug>.md`.
- Edit the CV: `src/data/cv.ts` (feeds the HTML page, `/cv.md`, JSON and JSON-LD).
- Push to `master` and the workflow in `.github/workflows/deploy.yml` publishes.
- Agent surface: `/llms.txt`, `/llms-full.txt`, `/*.md` twins, `/api/site.json`, `public/webmcp.js`.

`npm install && npm run dev` to work locally.
