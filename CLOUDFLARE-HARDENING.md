# DR MULTISERVICES — Cloudflare Pages hardening

## Scope
This change prepares a conservative security baseline for a Cloudflare Pages deployment. It does not connect a Cloudflare account, create a Pages project, change DNS, change the production domain, or publish the site.

## Proposed response headers
The root `_headers` file applies:
- `X-Content-Type-Options: nosniff`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `X-Frame-Options: SAMEORIGIN`
- `Permissions-Policy` disabling camera, microphone, geolocation and payment APIs.

No Content-Security-Policy or HSTS is added in this phase. Those require validation against all scripts, embeds, external fonts, form handoffs, and the final HTTPS/domain configuration.

## Cache strategy
Do not add broad HTML caching rules. Pages' static asset caching should be measured and configured only after checking whether asset filenames are content-hashed. Never cache contact form endpoints or personalized responses.

## Preview-only validation checklist
1. Create a separate Cloudflare Pages preview project using the approved repository and a non-production branch.
2. Keep the `pages.dev` preview protected or otherwise non-public until review; retain `noindex` on preview only.
3. Confirm the correct build/output configuration from the actual repository structure; do not assume a framework build command.
4. Test mobile navigation, all page routes, image/font loading, external links, WhatsApp handoff and the contact form.
5. Inspect response headers on HTML, CSS, JS, images and 404 responses.
6. Run Lighthouse on mobile and record LCP, INP, CLS and transfer sizes before changing caching or image formats.
7. Check that no secrets, environment variables, private customer information or backend endpoints are exposed.

## Important architecture limitation
Cloudflare Pages serves static assets. Any PHP, server-side Node, Telegram bot, or other server process must be assessed and migrated separately (for example to Workers or another backend) before assuming equivalent functionality.

## Rollback
Because this is a separate Git branch and preview-only configuration, production remains untouched. Revert this PR if any preview feature is incompatible. Do not merge this PR or change DNS as part of preview testing.
