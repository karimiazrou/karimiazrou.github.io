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


## Phase 2 — site-wide claim and schema audit (10 December 2026)

### Inventory
- Confirmed 38 HTML page entry points in the preview branch.
- Harmonized the shared top information strip on 28 pages: location, quotation-based pricing, and installation/maintenance wording replace unverified tenure, free-quote and speed promises.
- Replaced the repeated company-age footer copy on pages containing that wording and in the shared application bundle.

### Content corrections
- Removed unverified founding-year / “20 years in business” statements from the About page and homepage.
- Removed or qualified unsupported free audits, free visits, 24-hour quote/visit promises, 24/7 emergency-response promises, fixed installation warranties and named maintenance package tiers.
- Replaced the maintenance page's sample name, phone number and budget with a generic project example.
- Removed unverified electrical compliance/certificate, emergency-response and blanket warranty claims.
- Reworded solar panel lifetime copy so it refers to the specific manufacturer/model documentation rather than a general promise.
- Kept the logo, core palette, navigation structure and quotation-first business model.

### Structured data
- Parsed and cleaned JSON-LD blocks on the homepage, About page and relevant service/location pages.
- Removed unverified Review / AggregateRating entries and unsupported foundingDate, employee-count, price-range and opening-hours assertions.
- Replaced Organization / LocalBusiness descriptions that implied an unverified company history.
- Spot-checked eight representative pages: JSON-LD parsed successfully and no Review, AggregateRating, foundingDate or numberOfEmployees fields remained in those samples.

### Preview and release controls
- Preview `_headers` remains noindex.
- `main` branch and production DNS/custom domain remain outside this work.
- No deployment or publication was triggered.
- No paid service was added.

### Remaining
- Browser-based visual QA at desktop/tablet/mobile is pending: the paired HP Pavilion was listed but its remote computer session returned offline/unavailable during this phase.
- Verify the authenticity and supporting evidence for each of the eight individual project case-study pages before restoring them to public navigation or search visibility.
- Validate every remaining page's copy, image attribution, contact form behaviour, accessibility and SEO metadata before any production release.


## Phase 2 final verification update

- Removed the homepage maintenance-package section and testimonial section from the preview because the tier names, service levels and quoted customer statements were not verified.
- Replaced the homepage's 20-year numeric claim with a location-based statement and removed the 24-hour quote statistic.
- Updated homepage FAQ structured data to remove unsupported company-tenure, warranty, free-quote and emergency-response promises.
- Final homepage static QA: **17/17 checks passed**. JSON-LD parses; no Review/AggregateRating, foundingDate or employee-count assertions remain in the homepage schema.
- Confirmed the preview branch is `ai-anti-slop-preview-20261210`; `main` remains at its previously verified commit and is unchanged.
- The preview remains noindex and has not been deployed.


## Phase 2 — additional service-page cleanup

- Corrected the remaining location landing pages for cold rooms, pools, plumbing and video surveillance: removed unverified 20-year, free-visit, free-quote, 24-hour response and blanket warranty claims.
- Removed the free-travel / free-visit promises from the national intervention page.
- Corrected additional service claims on cold-room, heating and smart-building pages, including unsupported 24/7 emergency availability and fixed warranties.
- Re-scanned the 11 service detail pages. No remaining visible 20-year tenure, free-audit/free-visit, fixed 24-hour response, 24/7 emergency or blanket 2-year/24-month warranty claims were found. The phrase “Énergie gratuite” remains only as a description of solar energy, not a free service.
- Re-scanned the cold-room, pool, plumbing and video-surveillance location pages plus the national-intervention page; the checked unsupported claim patterns were absent.


## Phase 3 — project-page authenticity and attribution cleanup (10 December 2026)

- Reviewed all eight individual pages under `realisations/`.
- The page copy did not provide verifiable project evidence: several pages used generic “Visuel de présentation” placeholders and generic process text while presenting named locations, properties or technical specifics as project references.
- Reframed all eight pages as **illustrative technical sheets**. Updated page titles, descriptions, visible headings and introductory copy; removed the unverified property/location attributions and the specific “12 kWc” and “mis aux normes” wording.
- Added a visible notice to every page explaining that the content is educational/illustrative and is not proof of a completed client project.
- Static verification on all eight pages: notice present; former project names and named locations absent from the main content; old 12 kWc and “mis aux normes” claims absent.
- This does not authenticate the underlying photographs. Images remain unverified and must be matched to actual DR MULTISERVICES jobs, with permission and accurate captions, before the pages can be represented as portfolio evidence.
- The pages remain on the preview branch only; no production publication or Cloudflare deployment was performed.

### Current blockers
- HP Pavilion and Workstation remain offline in ReMCP; visual browser QA, responsive rendering and no-submit contact-form testing remain pending.
- Photo provenance, client permissions and any project-specific measurements/dates still require owner validation.
