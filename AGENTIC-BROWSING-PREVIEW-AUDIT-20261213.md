# DR MULTISERVICES — Audit statique Agentic Browsing / prévisualisation

Date : 13 décembre 2026  
Branche : `agentic-preview-sync-prep-20261213`  
Périmètre : branche de préparation uniquement. Aucun déploiement n'a été déclenché.

## Résultats

- 40 fichiers HTML recensés dans le dépôt, dont une page `404.html` et 39 pages de contenu.
- Directive HTML `noindex, nofollow, noarchive` harmonisée sur les 39 pages de contenu et conservée sur la page 404.
- En-tête global `X-Robots-Tag: noindex, nofollow, noarchive` conservé dans `_headers`.
- Les 39 pages de contenu disposent d'un titre, d'une meta description et d'une URL canonique vers le domaine officiel `https://dr-multiservices.com/`.
- Les métadonnées Open Graph (`og:title`, `og:description`, `og:url`, `og:image`) et Twitter Cards ont été contrôlées sur les 39 pages ; la page Organisation a été complétée avec une image de partage et les balises Twitter manquantes.
- Contrôle structurel des liens locaux `href` et `src` sur les 39 pages de contenu : aucune cible locale absente du dépôt détectée.
- Les menus sémantiques des huit pages de réalisations et de la page Organisation utilisent des listes `ul/li`.
- Le manifeste ARD est un JSON valide et le type MIME est défini dans `_headers`.
- `robots.txt` autorise l'accès afin que les robots puissent lire les directives `noindex` servies par les en-têtes HTTP.
- `sitemap.xml` contient 39 URL du domaine officiel. Il n'est pas annoncé dans `robots.txt` de la prévisualisation et n'a pas été modifié. La directive globale `X-Robots-Tag: noindex` s'applique aussi aux réponses de la prévisualisation.
- La page `404.html` est présente et porte `noindex`; l'absence de canonical et de meta description sur une page d'erreur est conservée.

## Limites — tests non exécutés

- Aucun test HTTP live de cette branche : le déploiement de la branche de préparation n'est pas activé.
- Aucun score Lighthouse/PageSpeed, CLS, LCP ou INP mesuré.
- Pas de test navigateur complet des formulaires, interactions JavaScript, clavier, focus, responsive ou liens externes.
- Le contrôle des liens locaux est une vérification statique de présence des chemins dans le dépôt ; il ne garantit pas le statut HTTP des routes après déploiement.

## Protection et périmètre

- Branche Cloudflare de test non modifiée.
- Branche `main`, domaine public et DNS inchangés.
- Aucun secret, donnée client ou variable d'environnement transféré.
- Cette branche est une préparation technique ; elle n'est ni fusionnée ni déployée.

## Suite recommandée

Après autorisation explicite, déployer uniquement cette branche sur une prévisualisation isolée `pages.dev`, puis exécuter les tests HTTP et navigateur réels avant toute décision ultérieure.


## Vérification HTTP après déploiement — 13 décembre 2026

Déploiement effectué sur la branche dédiée au projet Cloudflare Pages de test `dr-multiservices-v4-preview`, sans toucher à `main`, au domaine public ni au DNS.

Contrôles effectués sur l'URL `pages.dev` avec récupération live :
- Accueil : HTTP 200.
- `/llms.txt` : HTTP 200, `text/plain; charset=utf-8`, contenu de présentation et répertoire des services.
- `/.well-known/ard.json` : HTTP 200, `application/ard+json`; l'URL déclarée pointe vers le `llms.txt` de la prévisualisation.
- `/organisation/`, `/climatisation-marrakech/` et `/contact/` : HTTP 200.
- Anciennes routes `/climatisation.html` et `/contact.html` : redirection suivie vers les routes canoniques de prévisualisation, résultat final HTTP 200.
- URL aléatoire de test : HTTP 404 avec la page d'erreur dédiée.
- `/robots.txt` : HTTP 200 ; accès autorisé afin que les robots puissent lire les directives noindex.
- Les pages testées exposent la meta robots `noindex, nofollow, noarchive`.
- Vérification du DOM en mode mobile : navigation basse avec actions Appeler, WhatsApp et Devis ; présence du lien d'accès au contenu.
- Formulaire : champs étiquetés, champs obligatoires présents ; le bouton annonce clairement « Préparer ma demande sur WhatsApp » et la notice précise que le message doit être vérifié puis envoyé par l'utilisateur. Aucun formulaire réel n'a été soumis.

Limites :
- Le test a confirmé la réponse HTTP et les balises meta ; l'en-tête de réponse `X-Robots-Tag` n'a pas pu être lu indépendamment avec l'outil de récupération utilisé.
- Aucun test de soumission WhatsApp n'a été effectué ; aucun message client n'a été envoyé.
- Aucun test Lighthouse/PageSpeed, Core Web Vitals, clavier/focus complet, ou interaction réelle du navigateur n'a été effectué.
- Le sitemap de prévisualisation répond HTTP 200 et conserve les URL du domaine officiel ; il n'est pas annoncé dans le robots.txt de test. Ne pas interpréter cette prévisualisation comme une validation de mise en production.
- Le déploiement est uniquement celui du projet de test Cloudflare Pages ; aucune publication sur le site officiel n'a été faite.


## Audit SEO technique et Lighthouse — 13 décembre 2026

Projet d'audit distinct : `DR MULTISERVICES — Preview QA 2026-12-13`.
Audit : `afd6dcdc-2792-4483-ba92-d7fc6860b588`.
URL auditée : `https://dr-multiservices-v4-preview.pages.dev/`.

Résultats de crawl :
- 50 URL examinées ; le budget maximal de 50 pages a été atteint (`crawl-page-limit`). Le crawl n'est donc pas une couverture exhaustive du domaine.
- 0 page en erreur de récupération.
- 0 image identifiée sans texte alternatif parmi les pages inspectées.
- 46 constats, tous de sévérité informative :
  - 15 pages marquées noindex (attendu pour la prévisualisation).
  - 15 pages canonicalisées vers le domaine de production (attendu pour cette prévisualisation, à revoir avant toute migration).
  - 15 titres dépassant la longueur indicative de 60 caractères.
  - 1 meta description trop longue (page `/organisation/`, 213 caractères ; cible indicative 70–160).
- Le crawl a trouvé des variantes d'URL sans slash final renvoyant une redirection Cloudflare 308 vers les routes avec slash. Pas d'erreur de page observée ; harmoniser les liens internes avec les routes finales pourrait éviter ces redirections.

Lighthouse :
- 20 exécutions prévues, mais 19 n'ont pas pu être exécutées car le solde du service d'audit ne permettait pas le coût estimé (environ 7 crédits par exécution ; 3 crédits restants). Aucun achat ni rechargement n'a été effectué.
- Une seule mesure exploitable : page `/organisation/`, mobile — Performance 92, Accessibilité 100, Bonnes pratiques 96, SEO 69 ; LCP 2 670 ms ; CLS 0,023 ; TTFB 158 ms ; INP non disponible.
- Cette mesure isolée ne représente pas la page d'accueil ni l'ensemble du site ; ne pas la présenter comme un score global.
- Aucun score Lighthouse desktop fiable ni série de Core Web Vitals de terrain n'a été obtenu.

Décision QA :
- Aucun blocage critique ou avertissement technique n'a été signalé dans le rapport d'issues ; les constats disponibles sont informatifs et cohérents avec le statut de prévisualisation.
- Ne pas modifier automatiquement les titres/meta descriptions sur la base de seuils génériques : valider d'abord les formulations SEO et la marque.
- Avant mise en production, faire un crawl exhaustif et refaire les mesures Lighthouse avec une méthode gratuite/solde disponible, sans autoriser de dépense automatique.
- La prévisualisation reste séparée de `main`, du domaine officiel et du DNS.


## Harmonisation des liens internes — 14 décembre 2026

Objectif : éliminer les redirections HTTP 308 évitables en pointant directement vers les URL canoniques avec slash final.

- Fichiers HTML contrôlés et corrigés : 39.
- Liens internes de pages réécrits vers leur route canonique : 2 105.
- Périmètre : attributs `href` internes dont la route correspond exactement à une page/directory existante dans l'arborescence du site.
- Exclusions : liens externes, ancres, paramètres de requête, ressources statiques, fichiers `.html`, manifests et endpoint `.well-known`.
- Vérification statique après correction : 39 fichiers relus ; aucune occurrence restante des routes de pages internes ciblées sans slash final.
- Vérification live de la prévisualisation : accueil, `/services/climatisation/`, `/realisations/vrf-palace/` et `/contact/` répondent tous HTTP 200.
- Les métadonnées des pages inspectées conservent `noindex, nofollow, noarchive`.
- SHA final de la branche preview : `78a8c7edcf75d93cbb4727bcdc8f82806ff91650`.
- SHA de `main` après opération : `112f77ee8c602787e3bf2105cc938ce38ba5bc71` (inchangé).

Limite : la vérification live a confirmé les pages canoniques en HTTP 200 ; elle ne constitue pas un nouveau crawl exhaustif ni un test navigateur complet. Aucun achat, changement DNS, déploiement de production ou modification du domaine public n'a été effectué.
