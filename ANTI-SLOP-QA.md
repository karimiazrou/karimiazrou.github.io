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
- Confirmed 39 HTML content pages in the preview branch, excluding the 404 page.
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


## Phase 4 — runtime, structured-data and claim consistency audit (10 December 2026)

### Runtime synchronization
- Synchronized the homepage, About, Contact, maintenance, quotation-form and portfolio runtime bundles with their corrected static HTML.
- Replaced the About page runtime with a neutral company overview and operating method. Removed the five unverified customer testimonials and their named attributions.
- Replaced the portfolio gallery and detail-page runtime with illustrative technical sheets; the client-side route no longer presents unsupported before/after comparisons, project locations, project dates or client names.
- Replaced the maintenance tier array with one generic maintenance contract whose scope and frequency are defined in the quote/contract.
- Updated the quote-form success message so it does not promise a callback within 24 hours.

### Commercial-claim cleanup
- Removed unverified 24/7 opening/standby claims, fixed 24-hour response/quote promises, free visits/audits/quotes, fixed installation warranties and named maintenance tiers from the shared site data.
- Removed unverified solar savings/payback figures and generic panel-lifetime promises. Solar sizing and production are now described as site- and model-dependent.
- Replaced unsupported energy-saving percentages and blanket electrical conformity/certification claims with project-specific wording.
- Clarified that the 20+ years statement refers to professional experience in refrigeration and HVAC, not the age of DR MULTISERVICES. The About page no longer uses an unverified founding year or company-age statistic.
- Removed unsupported brand-partner wording from the About page; manufacturers and models are selected according to project requirements and technical documentation.
- Replaced the homepage's stale maintenance-tier, warranty and FAQ copy with neutral service and quotation guidance.

### Structured data and SEO verification
- Repaired trailing commas introduced during schema cleanup on the homepage, Contact page and technical gallery.
- Rechecked all 39 HTML content pages: every page has a title, meta description, canonical URL and exactly one H1.
- All JSON-LD blocks across the 39 pages parse successfully.
- Confirmed that the page schemas no longer contain unsupported `foundingDate`, `openingHoursSpecification`, `hoursAvailable`, `priceRange`, `numberOfEmployees`, `aggregateRating` or `Review` fields.
- Removed the generated HowTo schema's unsupported zero-cost and 24-hour completion claims.
- Reframed image-sitemap titles as technical illustrations rather than unverified before/after project evidence.

### Remaining
- The photos used in the technical sheets have not yet been authenticated against actual DR MULTISERVICES jobs or client permissions.
- Visual browser QA, desktop/tablet/mobile rendering, navigation testing and no-submit form testing remain pending because both paired computers are offline in ReMCP.
- Preview remains noindex. No deployment, production publication, DNS change, merge or paid service was performed.


## Phase 5 — synchronize the isolated Cloudflare test branch (10 December 2026)

- Fast-forwarded the Cloudflare Pages **test-project branch only** `cloudflare-premium-preview-2026-11-21` to commit `84b0f0b682d1a4821b341171b27f450e8d0f71c1`, matching the reviewed preview branch.
- Verified the test branch contains the noindex security headers.
- Verified production `main` remains at `112f77ee8c602787e3bf2105cc938ce38ba5bc71`; the production custom domain and DNS were not changed.
- The GitHub commit status is pending and the preview URL could not be fetched through the current browser/web context. Therefore, the Cloudflare build and live HTTP response are **not yet confirmed**.
- No custom domain was added. This is the isolated `pages.dev` test project only.

### Remaining before release
- Confirm the Pages deployment is ready and inspect the live `pages.dev` response and security headers.
- Perform visual QA at desktop, tablet and mobile widths, test internal navigation and assets, and exercise the contact form without submitting it.
- Authenticate portfolio imagery and obtain client permissions before representing any image as a completed project.
- Do not merge to `main`, attach a custom domain or change DNS without explicit authorization.

## Phase 6 — preview SEO isolation for illustrative project pages (11 December 2026)

- Updated all eight individual illustrative project pages and the `/realisations` index.
- Replaced page-level `robots=index,follow` directives with `noindex, nofollow, noarchive`.
- Removed production-domain canonical tags from these nine preview pages to avoid sending preview canonical signals to the production domain.
- Re-read all nine updated files from the preview branch: the noindex meta directive is present and no canonical tag remains.
- The preview-wide `_headers` rule remains `X-Robots-Tag: noindex, nofollow, noarchive`.
- Verified preview branch HEAD is `a3826ec54e00bdd84785d8557f325de28e39e729`; production `main` remains `112f77ee8c602787e3bf2105cc938ce38ba5bc71`.
- No merge, deployment, DNS change, production write or publication was performed.
- Remaining: audit noindex/canonical consistency on the other HTML pages, then perform live HTTP and browser QA when ReMCP computers are available.

## Phase 7 — site-wide preview SEO isolation (11 December 2026)

- Audited the 39 HTML content pages in the preview tree (excluding `404.html`).
- Applied the preview-only robots directive `noindex, nofollow, noarchive` to all 39 pages, including the eight illustrative project sheets and the portfolio index.
- Removed production-domain canonical tags from all 39 preview pages so preview documents do not declare production URLs as canonical.
- Rechecked representative pages across homepage, contact, service detail, location/service landing and portfolio paths: robots directives are noindex, canonical tags are absent, and all sampled JSON-LD blocks parse successfully (0 invalid in the sample).
- The preview-wide HTTP `X-Robots-Tag: noindex, nofollow, noarchive` remains in `_headers`.
- This phase isolates the entire preview HTML set from search indexing; it does not alter production `main`, DNS or live deployment.
- Remaining: complete exhaustive JSON-LD validation over every page and inspect rendered output, links, assets, image provenance, accessibility and form behaviour in a real browser. These browser checks remain blocked while the paired computers are offline in ReMCP.

## Phase 8 — exhaustive structured-data syntax check (12 December 2026)

- Re-read all 39 HTML content pages on the preview branch (excluding `404.html`), in batches, and parsed every `application/ld+json` script block as JSON.
- Result: 113 JSON-LD blocks found; 113 parsed successfully; 0 JSON syntax errors.
- Confirmed on all 39 pages during the same pass that the page-level robots directive is `noindex, nofollow, noarchive` and that no HTML canonical link remains.
- This validates JSON syntax only; it does not certify Schema.org vocabulary semantics, Google rich-result eligibility, external URLs, or the rendered page behaviour.
- No content files required correction in this phase. No changes to production `main`, no merge, deployment, DNS change or publication.
- Remaining: audit internal links and local asset references against the repository tree; inspect image provenance and accessibility; test the contact form without submitting; run live HTTP and browser checks when the paired ReMCP computers are available.

## Phase 9 — internal navigation and local asset reference audit (12 December 2026)

- Compared local `href`, `src` and `poster` references in all 39 HTML content pages against the complete, non-truncated preview Git tree (464 tracked files).
- All first-party local page routes and repository-backed asset references resolved to a tracked file or an `index.html` route target; no missing local route, image, CSS or JavaScript target was found in this pass.
- Inspected all 10 tracked CSS files for local `url(...)` and `@import` dependencies; no local CSS dependency references were found.
- Exception requiring follow-up: 30 of the 39 HTML pages reference `/__grok/manifest.webmanifest` and `/__grok/icon-180.png`, but neither path exists in the tracked preview tree. They may be supplied by deployment/runtime infrastructure, but this cannot be confirmed from repository contents alone. The other nine pages do not contain these references. No removal or replacement was made because the intended runtime owner is not established.
- External Google Fonts, Google Maps, social destinations, telephone, email and WhatsApp links were not live-requested; their availability and destination correctness remain unverified. The repository audit does not replace a real browser/HTTP test.
- No application page or asset was changed in this phase. No merge, production write, deployment, publication or DNS change.
- Remaining: determine the intended owner of the two `/__grok/*` paths, verify external destinations and actual HTTP responses, then inspect rendered layout/accessibility and test the contact form without submitting when ReMCP/browser access is available.

## Phase 9 correction — Grok web-app assets (12 December 2026)

- Correction to the Phase 9 note: `/__grok/manifest.webmanifest` and `/__grok/icon-180.png` are both present in the tracked preview tree. The earlier missing-file finding was a false positive caused by excluding the `__grok/` directory in the local-reference checker. Both references resolve to tracked files; no page change was needed.
- The manifest file was re-read and its JSON content is syntactically valid. Its referenced icon files are tracked in the repository tree.

## Phase 10 — static accessibility, image and contact-form review (12 December 2026)

- Re-read all 39 HTML content pages and inspected every `img` element: no image element is missing an `alt` attribute. Repeated empty-alt thumbnails in the service picker are small decorative previews adjacent to text labels, so their empty alternative text is appropriate. Portfolio technical-sheet images carry descriptive illustrative alt text.
- Confirmed that all local image files referenced by the pages exist in the tracked tree. This does not verify image rights, authenticity, visual quality, loading or responsive crop; portfolio imagery provenance still requires validation.
- Inspected the contact page and its form scripts without submitting any data. Form fields in the quote-form component have associated labels and required-field checks. However, `github-pages-contact.js` intercepts submit events in the capture phase, prevents the component's `POST /contact.php` path and prepares a WhatsApp message instead. This is a consequential routing choice that must be tested in a real browser and confirmed as the intended preview behaviour before any deployment; no submission was made and no code was changed.
- Static source review cannot establish keyboard focus order, contrast, screen-reader output, mobile layout, actual image rendering or form success. These checks remain pending a live browser session; the paired ReMCP computers remain unavailable.
- No page, image, form or asset was modified in this phase. No production write, merge, deployment, publication or DNS change.
- Next: validate the WhatsApp-versus-HTTP form behaviour in browser preview, inspect mobile and keyboard accessibility, and verify image rights/provenance before release consideration.


## Phase 11 — reprise partielle du contrôle navigateur (13 décembre 2026)

- La Workstation Windows x64 est de nouveau joignable via ReMCP ; Microsoft Edge est accessible dans la session de bureau.
- Navigation manuelle dans Edge vers `https://dr-multiservices-v4-preview.pages.dev/`, puis vers `https://dr-multiservices-v4-preview.pages.dev/contact/`. La barre d’adresse confirme l’URL de prévisualisation et le titre de l’onglet est devenu « Devis climatisation & solaire Marrakech | DR MULTISERVICES » après ouverture de la route contact. Cela confirme que la navigation du navigateur atteint une page portant le titre attendu, mais ne constitue pas une validation HTTP indépendante ni une inspection du contenu DOM.
- L’interface de débogage CDP reste indisponible (`browser_readiness: unavailable`) et l’arbre d’accessibilité natif d’Edge n’expose pas le DOM de la page. L’OCR local n’est pas disponible sur cette machine. En conséquence, l’affichage réel, les images, les contrôles du formulaire, le responsive, l’ordre clavier et les messages de validation ne sont pas encore vérifiés.
- Le formulaire n’a pas été soumis, aucun message WhatsApp n’a été envoyé et aucune donnée n’a été saisie.
- Aucun fichier du site ni configuration n’a été modifié dans cette opération. Aucune publication, aucun déploiement, aucune modification DNS, aucun merge et aucune écriture sur `main`.
- Suite : rétablir une méthode d’inspection DOM/visuelle fiable (CDP ou capture exploitable), puis vérifier la page contact et les principaux parcours sans soumettre le formulaire.

## Phase 11.3 — reprise de l’inspection Edge et audit CSS statique (13 décembre 2026)

- État ReMCP revérifié : la Workstation Windows x64 est en ligne (agent 0.2.278) ; HP-Pavilion est hors ligne. Edge est actif sur la Workstation.
- L’arbre UI Automation natif d’Edge expose le document de la page contact et sa valeur URL `https://dr-multiservices-v4-preview.pages.dev/contact/`, ainsi que les onglets Edge ouverts. Il n’expose pas l’arbre DOM du contenu de la page.
- Le contrôle CDP reste `unavailable` (aucune cible CDP détectée). Aucun navigateur n’a été lancé, aucun paramètre système ou profil Edge n’a été changé, aucune extension installée. La capture exploitable du rendu et l’inspection DOM restent donc bloquées.
- Audit statique CSS des 10 feuilles suivies dans le dépôt : les feuilles de personnalisation incluent des breakpoints mobiles (notamment 700 px, 750 px, 640 px et 430 px selon la feuille), des règles `:focus-visible` sur plusieurs composants interactifs et des adaptations `prefers-reduced-motion: reduce`. Les bundles CSS générés contiennent également des breakpoints responsive Tailwind (40/48/64/80/96 rem) et des styles de focus.
- Sur la page contact, le bandeau mobile supérieur utilise `overflow-x-auto` ; c’est un défilement horizontal explicitement défini pour ce bandeau, pas une preuve à lui seul d’un débordement horizontal global. Des règles `overflow:hidden/clip` existent dans certaines feuilles et doivent être vérifiées visuellement pour exclure toute coupe de contenu.
- Les règles CSS seules ne permettent pas de certifier les contrastes calculés, le rendu réel, l’absence de débordement à chaque largeur, le chargement des images, l’ordre de tabulation ou l’annonce par lecteur d’écran. Aucun résultat de ces tests n’est revendiqué.
- Le formulaire n’a pas été rempli ni soumis ; aucun message WhatsApp n’a été préparé ou envoyé pendant cette opération.
- Aucun fichier de page, CSS, JavaScript, image ou configuration n’a été modifié. Seul ce rapport QA est complété sur la branche preview. Aucune écriture sur `main`, aucun merge, déploiement, publication, changement DNS ou achat.
- Correction de statut : la Workstation n’est plus « indisponible » ; elle est en ligne. La limitation actuelle porte sur l’inspection DOM/CDP, pas sur la connexion ReMCP à l’ordinateur.
- Suite : poursuivre l’audit statique ciblé des titres/landmarks et des règles CSS des parcours prioritaires ; reprendre les tests DOM, clavier, responsive et rendu dès que CDP redevient disponible, sans modifier le site avant constat vérifié.


## Phase 12 — reprise QA statique et métadonnées (13 décembre 2026)

### Contrôles structurels HTML
- Relecture des 40 fichiers HTML suivis, y compris `404.html`.
- Chaque page contrôlée possède un seul `h1`, une balise viewport et aucun identifiant HTML dupliqué détecté par le contrôle statique.
- Aucun élément `img` sans attribut `alt` détecté.
- Aucun bouton sans nom accessible détecté par présence de texte, `aria-label` ou `title`.
- Ces contrôles statiques ne remplacent pas un audit WCAG complet du rendu, des contrastes calculés, du focus clavier ou des annonces par lecteur d’écran.

### Liens et métadonnées
- Contrôle des références locales `href`, `src` et `action` sur les pages relues : aucune cible locale manquante détectée dans les lots vérifiés.
- Ajout des URL canoniques manquantes sur 20 pages de contenu et harmonisation de `og:url` sur les huit fiches techniques illustratives et l’index des réalisations.
- La directive preview `noindex` et l’en-tête `X-Robots-Tag` restent actifs. Aucune activation de l’indexation n’a été effectuée.
- Les redirections legacy et les réponses HTTP n’ont pas été testées en direct dans cette phase.

### Formulaire et navigation
- Le script `github-pages-contact.js` intercepte la soumission du formulaire et prépare un message WhatsApp ; il ne transmet pas les données à un serveur de réception. Le code a été inspecté sans remplir ni soumettre le formulaire.
- Aucun message WhatsApp n’a été préparé ou envoyé.
- Les liens internes locaux ont été comparés à l’arborescence Git ; aucun lien local cassé n’a été détecté dans les pages vérifiées.

### Limites navigateur
- La Workstation Windows x64 est en ligne et la session de bureau est disponible.
- Le contrôle CDP reste indisponible ; le navigateur présente des onglets ouverts mais l’inspection DOM et l’émulation responsive automatisée ne sont pas accessibles.
- Une capture d’écran de bureau a été demandée, mais aucun rendu exploitable de la page web n’a pu être analysé. Aucun test visuel mobile/tablette/desktop n’est revendiqué.
- Le formulaire n’a pas été soumis ; aucun clic de CTA externe n’a été effectué.

### Gouvernance
- Toutes les écritures de cette phase restent sur `ai-anti-slop-preview-20261210`.
- `main`, le domaine public, le DNS et les paramètres de production n’ont pas été modifiés.
- Aucun déploiement, publication, fusion, achat ou envoi externe n’a été effectué.

### Restant avant toute décision de publication
- Rétablir une inspection DOM/CDP exploitable ou utiliser un navigateur de test isolé avec capture vérifiable.
- Tester les parcours desktop/tablette/mobile, navigation clavier, menus et validation du formulaire sans soumission.
- Vérifier les réponses HTTP, les neuf redirections, le 404 et les en-têtes réels sur le projet Pages isolé.
- Valider la provenance et les autorisations d’utilisation des photos illustratives.
- Confirmer explicitement le comportement WhatsApp du formulaire et les métadonnées canoniques retenues pour la prévisualisation.


## Phase 13 — fiabilisation des promesses commerciales des pages services (13 décembre 2026)

### Corrections réalisées sur la branche preview
- Énergies renouvelables : retrait de la promesse « Jusqu’à −90 % » et de l’affirmation selon laquelle le réseau ne serait plus qu’un appoint. La page précise désormais que le niveau d’autoconsommation dépend du profil de consommation, de la puissance installée et des conditions d’exploitation.
- Énergies renouvelables : retrait des exemples chiffrés d’économies annuelles et de temps d’amortissement (5 500 DH, 9 500 DH, 19 000 DH, 38 000 DH+ et 3–6 ans). Le tableau indique maintenant que production, économies et retour éventuel doivent être calculés après étude. Les valeurs ont été corrigées dans le rendu HTML et dans les données SSR sérialisées.
- Chauffage : suppression des promesses « Jusqu’à −60 % », « Jusqu’à 30 % », des rendements chiffrés non contextualisés (109 %, >80 %) et de la formulation « 20 ans d’ouvrage, garantie 24 mois, entretien inclus ». Les performances et garanties sont désormais renvoyées aux fiches fabricant, à la configuration et au devis.
- Plomberie : suppression de « 20 ans d’ouvrage, garantie 24 mois » et du délai générique « tests d’étanchéité 24 h » ; les garanties et vérifications sont renvoyées aux conditions du projet et du devis.
- Rénovation : retrait de la garantie générique « 24 mois » au profit des garanties applicables précisées au devis et au contrat.
- Piscines : retrait de l’affirmation chiffrée « −40 % pertes » au profit d’une description non chiffrée de l’isolation adaptée au bassin.

### Vérifications après modification
- Les chaînes commerciales signalées ont été recherchées à nouveau dans les fichiers HTML concernés ; aucune des formulations ciblées n’est restée dans les contrôles finaux.
- Les corrections ont été faites dans les pages HTML de preview, y compris les données de rendu côté serveur présentes dans ces fichiers.
- Les composants JavaScript de route inspectés ne contenaient pas ces valeurs ciblées ; les données concernées provenaient du contenu HTML/SSR de chaque route.
- Cette opération est un contrôle de cohérence éditoriale statique, pas une validation technique des rendements, des garanties fabricant ni une certification juridique.

### Gouvernance
- Modifications exclusivement sur `ai-anti-slop-preview-20261210`.
- Aucun changement de `main`, aucun merge, déploiement, publication, DNS, achat ou envoi externe.
- Aucun formulaire soumis et aucun message WhatsApp envoyé.
- La QA navigateur réelle (DOM/CDP, rendu responsive, clavier, formulaires sans soumission) et les tests HTTP des redirections restent en attente d’un moyen d’inspection exploitable. Le site n’est donc pas déclaré prêt à publier.


## Phase 14 — audit complémentaire des pages locales et métadonnées (13 décembre 2026)

- GTB / CVC intelligent : suppression des réductions chiffrées non démontrées (« jusqu’à 40 % » et « −20 à −40 % ») dans les cartes, paragraphes et données SSR. Remplacement par une explication indiquant que les économies éventuelles dépendent de l’état initial, des équipements, des réglages et des usages.
- Landing solaire Marrakech : suppression du délai de retour sur investissement « 4 à 7 ans » et réécriture de la description SEO/Schema pour annoncer une estimation économique après étude, sans promesse de ROI.
- Chambre froide : retrait des mentions d’intervention « urgence 24/7 » et de « 20 ans de froid commercial » dans les métadonnées de service. Les modalités d’intervention sont renvoyées aux équipements et au contrat.
- Électricité : suppression des affirmations de disponibilité 24/7, de « 20 ans d’ouvrage » et de certificat de conformité systématique dans les métadonnées. La description distingue maintenant les vérifications finales et les documents applicables selon le périmètre du projet et la réglementation.
- Les textes visibles et les données SEO/Schema correspondantes ont été alignés dans les fichiers HTML SSR. Aucun contenu commercial nouveau ni tarif fixe n’a été ajouté.
- Limite : l’audit de cette phase a porté sur les chaînes commerciales détectées par motifs ciblés ; il ne constitue pas une validation technique des installations, une vérification juridique complète ni une revue exhaustive de toutes les FAQ et images des pages locales.

### Gouvernance et statut
- Écritures uniquement sur `ai-anti-slop-preview-20261210`.
- Pas de déploiement, publication, merge, changement DNS, achat ou envoi externe.
- `main` demeure inchangée.
- Les vérifications réelles de rendu, responsive, navigation clavier, formulaires sans soumission, réponses HTTP et redirections restent bloquées par l’indisponibilité CDP et l’absence de capture exploitable. Le site demeure en préproduction et n’est pas déclaré prêt à publier.
