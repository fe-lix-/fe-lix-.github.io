import { md, blogIndexMarkdown } from './../lib/render';
export const GET = async () => md(await blogIndexMarkdown());
