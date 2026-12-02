import { md, workMarkdown } from './../lib/render';
export const GET = async () => md(await workMarkdown());
