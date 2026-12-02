import { siteJson } from '../../lib/render';
export const GET = async () =>
  new Response(JSON.stringify(await siteJson(), null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
