# Checklist de validation GEO / AEO — DR MULTISERVICES

## A. Exactitude
- [ ] Nom, téléphone, WhatsApp, e-mail et URL testés.
- [ ] Adresse validée ; aucun code postal tant que les sources divergent.
- [ ] Horaires du bureau et astreinte séparés ; aucun horaire structuré sans validation.
- [ ] Date juridique non déduite d'une présence commerciale.
- [ ] Expérience du dirigeant attribuée au dirigeant, pas à l'entreprise.
- [ ] Aucun chiffre de projets, effectif, certification, garantie, avis, délai ou astreinte non prouvé.
- [ ] Tarifs exclusivement « sur devis ».

## B. Contenu
- [ ] Une intention principale par page ; réponse directe dès le début.
- [ ] Explications techniques exactes, sans promesse absolue.
- [ ] Liens internes vers service principal et Contact.
- [ ] Réalisations documentées et autorisées ; sinon exemples explicitement illustratifs.
- [ ] Réponses validées par le responsable métier ; pas de bourrage de mots-clés.

## C. Données structurées
- [ ] Type et propriétés validés avec Schema.org Validator.
- [ ] Chaque propriété correspond au contenu visible.
- [ ] Horaires, coordonnées géographiques, logo, prix, avis, notes, identifiants et date de création uniquement après vérification.
- [ ] sameAs limité aux profils officiels contrôlés.
- [ ] Canonicals et balisage existant vérifiés ; éviter les entités contradictoires.

## D. Exploration
- [ ] robots.txt et sitemap testés sur le domaine public.
- [ ] Distinguer crawlers de recherche, d'entraînement et tiers ; ne pas ouvrir tous les bots sans analyse.
- [ ] Pages prioritaires accessibles en HTTP 200 sans session.
- [ ] Canonical, meta robots, redirections et rendu HTML vérifiés.
- [ ] Contenu essentiel visible dans le HTML rendu.

## E. Performance et SXO
- [ ] Tests mobile, LCP, INP et CLS.
- [ ] Images dimensionnées et optimisées ; alt descriptif ou vide si décoratif.
- [ ] Navigation clavier et libellés de formulaires vérifiés.
- [ ] Parcours téléphone, WhatsApp et formulaire testés ; distinguer clic préparatoire et demande envoyée.
- [ ] Analytics/replay non activés sans validation du consentement et de la configuration.

## F. Mesure GEO
Pour chaque requête et plateforme, consigner date/heure, langue/région, mention de marque, domaine cité, URL exacte, concurrents, sources, exactitude et comparaison au relevé précédent. Garder des prompts et réglages stables. L'absence d'une citation dans un échantillon ne prouve pas une absence générale de visibilité.

## G. Dépôt et publication
- [ ] Branche distincte de main.
- [ ] Diff relu ; aucun secret, jeton ou donnée client.
- [ ] JSON et CSV validés.
- [ ] Aucun changement CNAME, DNS, Pages ou Cloudflare.
- [ ] PR en brouillon, non fusionnée.
- [ ] Preview testée ; production inchangée.
- [ ] Fusion/publication uniquement après autorisation explicite.

## Décision
**PASS** : contrôles critiques terminés.  
**PASS WITH WARNINGS** : pas de blocage, mais contrôles manuels ouverts.  
**BLOCKED** : incohérence factuelle, validation invalide, fuite de secret ou risque de production.
