# Agentic Browsing — QA report

Date: 2026-12-13  
Branch: `agentic-browsing-preview-20261213`  
Scope: static repository review only. No production deployment, DNS change, or merge to `main`.

## Repository checks

- HTML inventory: 39 `index.html` pages.
- Semantic navigation: 30 pages already used list markup; 9 pages were corrected to wrap navigation links in `<ul><li>`.
- Image alternatives: the static scan found no `<img>` without an `alt` attribute.
- Icon-only links: the static scan found no anchor whose accessible name was missing (using `aria-label` or `title` where applicable).
- Forms: 12 pages were identified as containing forms. Visible fields were checked on the contact page and the `climatisation-marrakech` page; their labels were associated with the corresponding controls. This is a sample, not a complete runtime validation of all form behavior.
- Image layout stability: the source review found CSS-constrained image containers on sampled service cards and content images. A few image elements do not declare intrinsic `width`/`height`; CSS may reserve space, but this does not prove a stable layout at runtime.

## Agentic discovery files

- `/llms.txt` updated on this branch.
- `/.well-known/ard.json` added and JSON-validated.
- Homepage declares `<link rel="ard" href="https://dr-multiservices.com/.well-known/ard.json">`.
- `_headers` assigns `Content-Type: application/ard+json` to the ARD manifest.

## Preview safety

The branch's preview no-index directives are intentionally preserved. Do not remove them for a preview test without explicit authorization.

## Not yet verified

- No preview deployment URL was available during this static review.
- No browser-based keyboard/focus, form submission, responsive, or JavaScript interaction tests were run.
- No Lighthouse/PageSpeed score, CLS measurement, LCP, or INP value has been measured for this branch.
- Live production endpoints were not validated as serving the branch content.

## Next validation gate

After a no-index preview is made available, run browser checks and Lighthouse on the preview URL (mobile and desktop), inspect CLS/LCP/INP, verify ARD and `llms.txt` responses, and confirm the preview remains non-indexable. Production release remains a separate decision requiring explicit approval.


## Prévisualisation Cloudflare — vérification du 13 décembre 2026

- URL du projet de test déjà documentée : `https://dr-multiservices-v4-preview.pages.dev/` ; elle répond `200`.
- Le fichier `/llms.txt` sur cette ancienne prévisualisation répond `200`.
- Le manifeste `/.well-known/ard.json` sur cette prévisualisation répond `404` : le déploiement actuellement accessible ne contient donc pas encore le manifeste de la branche Agentic Browsing.
- L'URL de déploiement de branche testée, `https://agentic-browsing-preview-20261213.dr-multiservices-v4-preview.pages.dev/`, répond `404 Deployment Not Found`. Aucune prévisualisation de cette branche n'est actuellement accessible à cette adresse.
- Le titre/meta robots récupéré dans le HTML de l'ancienne prévisualisation indique `index, follow`. Cela ne permet pas à lui seul de conclure sur l'en-tête HTTP `X-Robots-Tag` ; cet en-tête doit être contrôlé séparément avant toute validation.
- Conséquence : aucun test Lighthouse de la nouvelle branche n'est lancé, afin de ne pas présenter les résultats d'un ancien déploiement comme ceux des modifications récentes.

## Action requise pour le prochain jalon

Créer/activer une prévisualisation Cloudflare Pages de la branche `agentic-browsing-preview-20261213` dans le projet isolé, en conservant le domaine `pages.dev`, sans domaine personnalisé et sans toucher au domaine public, au DNS ou à `main`. Après obtention de son URL effective, refaire les vérifications HTTP (HTML, `X-Robots-Tag`, `llms.txt`, ARD), puis Lighthouse.


## En-tête HTTP de la prévisualisation existante — vérification navigateur

Une requête navigateur en lecture seule sur `https://dr-multiservices-v4-preview.pages.dev/` a confirmé :
- HTTP `200`
- `Content-Type: text/html; charset=utf-8`
- `X-Robots-Tag: noindex, nofollow, noarchive`
- `Cache-Control: public, max-age=0, must-revalidate`

La protection anti-indexation HTTP de cette prévisualisation existante est donc confirmée. Cela ne change pas le constat : son `/.well-known/ard.json` répond `404`, et elle ne sert pas les changements de la branche Agentic Browsing.

## État des branches

Au contrôle du 13 décembre 2026 :
- `cloudflare-premium-preview-2026-11-21` : `719500dd998014d23784705248d353b8545b9a08`
- `agentic-browsing-preview-20261213` : `0b7b77dd585a08d06ca09ba85fe34edb9726a522`

Les branches sont distinctes. Aucun transfert ou fusion vers la branche Cloudflare n'a été effectué.
