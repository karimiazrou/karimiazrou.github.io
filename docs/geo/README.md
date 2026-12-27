# DR MULTISERVICES — Pack GEO / AEO V2

**Statut :** documentation en brouillon.  
**Branche :** `geo-content-pack-v2-clean-20261227`  
**Base :** prévisualisation `cloudflare-premium-preview-2026-11-21`.  
**Périmètre :** documentation GEO/AEO, réponses métier, proposition de données structurées et protocole de mesure. Aucun changement de production, DNS, Cloudflare ou réseaux sociaux.

## Livrables
- `docs/geo/schema-localbusiness.json` : complément de propriétés pour l'entité existante `#business`, pas une seconde entité à injecter séparément.
- `docs/geo/reponses-citables.md` : cinq réponses métier à faire valider avant intégration.
- `docs/geo/benchmark-geo-20-requetes.csv` : 20 requêtes avec intention, page cible et cadence de contrôle.
- `docs/geo/checklist-validation.md` : garde-fous exactitude, données, crawl, SXO, GEO et publication.
- Le `llms.txt` déjà présent sur la branche de prévisualisation est conservé : il est plus complet et contient les parcours de services et coordonnées.

## Intégration des données structurées
La page d'accueil et les pages de service possèdent déjà un graphe JSON-LD avec l'entité `https://dr-multiservices.com/#business`. Ne pas ajouter un deuxième bloc indépendant `LocalBusiness`. Après validation, fusionner uniquement les propriétés confirmées dans le nœud existant, puis contrôler toutes les pages pour éviter les divergences.
Les propriétés sensibles ou incertaines (code postal, coordonnées GPS, horaires, identifiants, dates, avis, prix, effectifs, astreinte) ne sont pas proposées ici. Le fichier reprend les types d'entité déjà présents dans le graphe de la prévisualisation ; leur pertinence doit être validée avant intégration.

## Principes
Aucun faux avis, témoignage, classement, certification, référence client, chiffre de performance, garantie, délai, effectif ou astreinte non prouvés. Les prestations restent « sur devis ». Les fréquences de maintenance dépendent des équipements, des prescriptions fabricants, de l'usage et du contrat. L'expérience du dirigeant ne devient pas l'ancienneté juridique de l'entreprise.

## Validation restante
1. Validation métier des cinq réponses et des propriétés de l'entité.
2. Validation du JSON-LD par Schema.org Validator et vérification qu'il correspond au contenu visible.
3. Tests de rendu, indexabilité, canonicals, robots.txt, sitemap et performance sur la prévisualisation.
4. Benchmark réel, daté et reproductible sur ChatGPT Search, Perplexity et Gemini.

**Important :** le dépôt de documentation, `llms.txt` et le JSON-LD ne garantissent ni indexation, ni citation par une IA, ni positionnement Google. Toute fusion ou publication reste soumise à autorisation explicite.
