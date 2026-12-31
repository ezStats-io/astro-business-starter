# Astro Business Starter

A static, editable accounting practice sample with no default analytics or remote assets. Maintained by ezStats. Use Node 24 or newer.

```sh
npm create astro@latest -- --template ezStats-io/astro-business-starter#v0.1.0
```

From a GitHub template copy or Git clone:

```sh
npm ci
npm run dev
npm test
npm run preview
```

Edit branding, contact details, service content and the HTTPS origin in `src/business.mjs`. The default quote form is local and simulated. Setting `demo: false` switches the quote page to an email CTA and enables sitemap entries. Review the privacy copy and verify email delivery on your own domain before launch.

The included Cloudflare Pages redirect file describes the legacy bookkeeping route. Verify its status and destination on the deployed host. For Vercel, configure the same exact permanent redirect in the hosting configuration and verify the response. Neither host is required for local development.

Optional measurement can be added with the [ezStats Astro pageview integration](https://github.com/ezStats-io/astro#readme). Preserve the existing consent policy and provider when customizing a site.
