# DR MULTISERVICES — Anti-Slop Preview QA

Date: 10 December 2026
Branch: `ai-anti-slop-preview-20261210`
Base: `cloudflare-premium-preview-2026-11-21`
Status: static checks passed; visual browser QA pending.

## Applied

- Added `BRIEF.md`, `DESIGN-ANALYSIS.md`, `DESIGN-SYSTEM.md` and `website-anti-slop.md`.
- Added a scoped homepage stylesheet: `assets/dr-anti-slop-v1.css`.
- Reworked the homepage hero to describe the actual service scope, target buildings and geography without unsupported years-in-business or response-time promises.
- Rewrote the quotation journey and solar service copy to remove unverified free-visit, 24-hour and ROI claims.
- Replaced the “Nos partenaires” heading with “Marques et technologies”.
- Removed unverified review markup, founding date, employee count, price range and opening-hours assertions from Organization JSON-LD.
- Removed the company attribution from the hero image alt text.
- Kept the original logo and existing black/gold/red identity unchanged.
- Kept the existing page structure and service links.

## Temporarily hidden in this preview

- Numeric trust strip.
- “Pourquoi nous” claim grid.
- Portfolio references until each project, date and image is validated.
- Unverified quantified proof section.
- Maintenance packages and warranty claims.
- Testimonials and review quotations.
- Indicative calculator until its assumptions and price model are approved.
- Homepage FAQ until commercial claims in its answers are validated.

These sections are not deleted. They remain in the source for review and can be restored after validation.

## Static checks

- Homepage links to the new CSS.
- Homepage body has the anti-slop scope class.
- Hero copy is synchronized between server-rendered HTML and the React route bundle.
- Unsupported hero response-time/free-study copy is absent from the visible first-screen copy.
- Solar ROI claim is absent from homepage HTML.
- Organization JSON-LD parses and no longer contains reviews, founding date, employee count, price range or opening-hours assertions.
- Preview `_headers` still sends `X-Robots-Tag: noindex, nofollow, noarchive`.
- `robots.txt` remains accessible for preview diagnostics.

## Not performed

- No Cloudflare deployment.
- No production publication.
- No DNS, custom-domain or `main` branch changes.
- No paid service or subscription.
- No deletion of existing pages or source assets.

## Remaining validation

- Visual review at desktop, tablet and mobile widths.
- Confirm actual project photographs and project references before restoring the portfolio.
- Confirm any warranty, maintenance package, emergency SLA, brand relationship and client review before restoring those sections.
- Review all remaining service pages before applying the same copy and design system site-wide.
