# Agentic Browsing — test Cloudflare isolé

Date : 2026-12-13

## Périmètre
- Branche de test : `agentic-browsing-cloudflare-test-2026-12-13`
- Branche source : `cloudflare-premium-preview-2026-11-21`
- Déploiement attendu : aperçu Cloudflare Pages uniquement.
- Aucun merge vers `main`, aucune publication de production et aucun changement DNS.

## État initial
La branche de test est créée à partir de la tête actuelle de la branche de prévisualisation. Les deux références sont identiques au moment du contrôle.

Le contenu déjà présent sur la branche de prévisualisation comprend le manifeste `/.well-known/ard.json`, le lien HTML `rel="ard"`, le fichier `llms.txt` et les protections `noindex` de l'aperçu.

## Contrôles après génération de l'aperçu
1. Vérifier que la page d'accueil et les pages internes répondent en HTTP.
2. Vérifier `/.well-known/ard.json` : JSON valide et type MIME adapté.
3. Vérifier `/llms.txt` et les liens internes.
4. Vérifier les en-têtes `X-Robots-Tag: noindex` et l'absence d'indexation de l'aperçu.
5. Contrôler les erreurs JavaScript, l'hydratation, la navigation et le formulaire sans envoyer de message réel.
6. Ne pas tester de paiement, d'envoi réel, de DNS ni de domaine de production.

## Limite
La création de la branche et le commit de ce document ne prouvent pas à eux seuls que Cloudflare a terminé un déploiement. L'URL de prévisualisation et les résultats HTTP doivent être vérifiés séparément.
