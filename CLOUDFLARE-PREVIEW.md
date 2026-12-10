# DR MULTISERVICES — Cloudflare Pages (PRÉVISUALISATION UNIQUEMENT)

Date : 21 novembre 2026

## Périmètre
Ce dépôt contient un aperçu statique V4. Cette branche doit rester séparée de la branche `main`, actuellement associée au domaine `dr-multiservices.com` via `CNAME`. Ne pas modifier le DNS, le domaine, le site en production ou `main`.

## Cloudflare Pages (plan Free)
- Source : GitHub — `karimiazrou/karimiazrou.github.io`
- Branche de **production Cloudflare (pour le projet de TEST uniquement)** : `cloudflare-premium-preview-2026-11-21`
- Framework preset : None ; commande de build : laisser vide
- Répertoire de sortie : `.` (racine du dépôt)
- Nom du projet : `dr-multiservices-v4-preview`
- Domaine personnalisé : **ne pas ajouter** ; conserver `*.pages.dev`.
- Ne pas transférer les variables d'environnement, secrets ni données clients.
- Le fichier `_headers` de cette branche désactive l'indexation de la PRÉVISUALISATION ; le retirer ou adapter avant toute mise en production du site définitif.

## Contrôles avant validation
1. Vérifier que le compte Cloudflare est bien connecté et sur le plan gratuit avant de créer un projet.
2. Vérifier que les liens, images, polices, pages de services et navigation mobile fonctionnent sur `pages.dev`.
3. Vérifier que le formulaire fonctionne uniquement comme brouillon WhatsApp, sans prétendre à un serveur de réception.
4. Vérifier les en-têtes de sécurité et l'en-tête X-Robots-Tag sur l'URL de prévisualisation.
5. Vérifier qu'aucune donnée sensible, clé API ou fichier de client n'est exposé.
6. Ne PAS créer de lien DNS ni changer la configuration de GitHub Pages.

## Limites et suites
- Les fonctions PHP, les backends Node et le bot Telegram ne s'exécutent pas dans un site statique Pages : migrer séparément vers Workers ou un hébergement serveur après audit.
- La branche reste une proposition technique et n'est pas une migration de production.
- Avant de lancer la production, valider explicitement le contenu commercial, l'indexation, le comportement des formulaires, le logo original et les changements DNS.

## Retour arrière
Le site actuel et la branche `main` restent inchangés. Supprimer le projet Cloudflare de TEST, si autorisé, n'affecte pas le site GitHub Pages. Conserver cette branche pour l'historique jusqu'à validation.

## Corrections SEO preview — 10 décembre 2026
- Ajout d'un fichier `_redirects` : 9 anciennes URL `.html` redirigées en 301 vers les pages V4 correspondantes. Les destinations utilisent la barre finale, conformément au comportement par défaut de Cloudflare Pages pour les routes `index.html` de dossiers.
- Ajout d'un vrai `404.html` pour les URL inconnues ; suppression du fallback implicite vers l'accueil pour les erreurs de navigation.
- `robots.txt` de la prévisualisation n'annonce plus le sitemap de production ; l'en-tête `X-Robots-Tag: noindex, nofollow, noarchive` existant est conservé.
- Les URL canoniques et le sitemap de production restent inchangés ; la prévisualisation est `noindex` et n'annonce pas le sitemap de production. Ces règles ne modifient ni `main`, ni le domaine public, ni le DNS. Les neuf correspondances legacy doivent être contrôlées par requête HTTP avant validation de production.

## Déploiement Preview — 10 décembre 2026
- Projet Cloudflare Pages isolé : `dr-multiservices-v4-preview`.
- Dépôt Git : `karimiazrou/karimiazrou.github.io`.
- Branche de déploiement : `cloudflare-premium-preview-2026-11-21`.
- URL de test : `https://dr-multiservices-v4-preview.pages.dev/`.
- Aucun domaine personnalisé n'est associé à ce projet ; le domaine `dr-multiservices.com`, la branche `main` et le DNS ne sont pas modifiés.
- Contrôler les neuf redirections, les réponses 404 et les en-têtes HTTP avant toute décision de mise en production.


## Synchronisation de la prévisualisation — 10 décembre 2026
- La branche du projet Cloudflare Pages de TEST `cloudflare-premium-preview-2026-11-21` a été avancée vers le commit `84b0f0b682d1a4821b341171b27f450e8d0f71c1`.
- Le projet reste isolé sur `*.pages.dev`, avec l'en-tête `X-Robots-Tag: noindex, nofollow, noarchive`.
- Le commit GitHub est en attente de confirmation de statut Cloudflare ; la réponse HTTP et le rendu live ne sont pas encore vérifiés depuis cette session.
- La branche `main`, le domaine `dr-multiservices.com` et le DNS restent inchangés.
