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
