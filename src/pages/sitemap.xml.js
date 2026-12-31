import { business, services } from '../business.mjs';
export function GET() {
  const routes = business.demo ? [] : ['', 'services', 'about', 'quote', 'privacy', ...services.map(service => service.slug)];
  const urls = routes.map(route => new URL(route ? `/${route}/` : '/', business.origin).href);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map(url => `<url><loc>${url}</loc></url>`).join('')}</urlset>`, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
