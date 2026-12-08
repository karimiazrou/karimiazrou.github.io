# SEO / AEO / GEO Visibility — Design

## Intent
Improve the discoverability and answerability of DR MULTISERVICES' existing static website, especially for the ten AEO questions supplied by the owner, while keeping the current domain and deployment untouched.

## Goals
- Make the ten AEO answers visible in the server-delivered HTML, not only inside client-rendered accordion panels.
- Keep the FAQPage structured data synchronized with the visible answers.
- Expand `llms.txt` so AI/search systems can discover the existing service and project pages relevant to the ten themes.
- Preserve the exact commercial name DR MULTISERVICES and use only grounded claims.

## Non-goals
- No merge to main, deployment, publication, DNS change, or Cloudflare setting change.
- No external directory edits, outreach, or fabricated mentions.
- No change to GPTBot / Google-Extended training opt-outs.
- No invented customer references, statistics, certifications, guarantees, prices, or response-time promises.

## Approaches
1. **Chosen — enrich the existing FAQ and llms.txt.** Reuse the existing indexed FAQ page and existing service/project pages. This avoids thin duplicate pages and makes the ten answers available in static HTML.
2. Create ten new landing pages. Rejected because the current site already has indexed service pages and this would risk duplication and cannibalization.
3. Change robots.txt to open every AI crawler. Rejected because the live Cloudflare-managed robots.txt already allows search crawlers through the wildcard while intentionally blocking training agents; opening training is not needed for search visibility.

## Constraints
- Canonical domain: https://dr-multiservices.com/
- Keep the existing logo and visual identity unchanged.
- Keep offers on quotation; do not add prices.
- Explain that technical sizing and regulatory requirements depend on site conditions and applicable local rules.
- Work only on branch `seo-aeo-geo-2026`; do not merge or publish.
