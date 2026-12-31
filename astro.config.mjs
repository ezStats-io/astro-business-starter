import { defineConfig } from 'astro/config';
import { business } from './src/business.mjs';

const site = new URL(business.origin);
if (!business.demo && (site.origin !== business.origin || site.protocol !== 'https:' ||
    site.hostname === 'example.com' || business.email.endsWith('@example.com'))) {
  throw new Error('Set the production HTTPS origin and contact email before disabling demo mode.');
}

export default defineConfig({ site: business.origin, trailingSlash: 'always' });
