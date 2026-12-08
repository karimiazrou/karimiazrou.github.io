# SEO AEO GEO Visibility Implementation Plan

> **For agentic workers:** Execute this plan on branch `seo-aeo-geo-2026` only. Do not merge or publish.

**Goal:** Improve AEO answer extraction and GEO discovery for DR MULTISERVICES without changing the live site.

**Architecture:** Add a static, visible Q&A section to the existing FAQ page and synchronize its FAQPage JSON-LD. Expand the root `llms.txt` with verified existing service and project URLs. Keep the change limited to content files.

**Tech Stack:** Static HTML, JSON-LD, Markdown, Python standard library for validation.

**Spec:** `docs/superpowers/specs/2026-12-08-seo-aeo-geo-visibility-design.md`

## Global Constraints
- Exact commercial name: DR MULTISERVICES.
- No invented claims, client references, statistics, certifications, guarantees, or prices.
- No DNS, Cloudflare, robots.txt, external directory, main-branch, or production changes.
- The live site remains unchanged until a separate approval to merge/deploy.

## Review Focus
- JSON-LD remains valid JSON and matches the ten visible Q&A pairs.
- The answer text remains cautious where sizing, energy savings, and electrical standards depend on project conditions.
- All llms.txt links resolve to existing pages in the current sitemap.
- No claim is made that generic web search equals a direct ChatGPT, Perplexity, or Gemini test.
- The existing brand name, contact data, and logo references remain unchanged.

---

### Task 1: Add static AEO answers

**Files:**
- Modify: `faq/index.html`
- Test: local static-content validation against the fetched HTML.

- [ ] Write a failing test asserting the ten exact AEO questions are visible in the FAQ page and represented in FAQPage JSON-LD.
- [ ] Run the test and confirm it fails because the new questions are absent.
- [ ] Add a visible HTML Q&A section with ten direct, cautious answers.
- [ ] Append the same ten Question/Answer objects to the existing FAQPage JSON-LD.
- [ ] Run the test and confirm it passes; parse the JSON-LD with Python's standard JSON parser.

### Task 2: Expand the AI-readable service index

**Files:**
- Modify: `llms.txt`
- Test: local link and content validation.

- [ ] Write a failing test asserting that the ten business themes are represented and the key service/project URLs exist.
- [ ] Run the test and confirm it fails.
- [ ] Add concise service descriptions and links to existing indexed pages only.
- [ ] Run the test and confirm all required links and brand wording are correct.

### Task 3: Final verification

- [ ] Re-fetch both changed files from the feature branch.
- [ ] Verify the FAQPage JSON-LD parses and contains the ten exact questions.
- [ ] Verify the visible HTML contains all ten questions and answers.
- [ ] Verify llms.txt links are present in the sitemap.
- [ ] Open a draft pull request; do not merge or deploy.
