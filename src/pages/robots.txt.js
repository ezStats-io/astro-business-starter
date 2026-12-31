import { business } from '../business.mjs';
export function GET() {
  return new Response(`User-agent: *\nAllow: /\n${business.demo ? '' : `Sitemap: ${business.origin}/sitemap.xml\n`}`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
