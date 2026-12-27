# DR MULTISERVICES — Pack GEO / AEO V2

**Statut :** brouillon de travail — non publié.  
**Branche :** `geo-content-pack-preview-20261227`  
**Périmètre :** documentation GEO/AEO, réponses métier, données structurées prudentes et protocole de mesure.  
**Hors périmètre :** fusion dans `main`, modification DNS/Cloudflare, publication du site, modification des réseaux sociaux, paiement ou activation d'un suivi payant.

## Objectifs
1. Faciliter la compréhension de l'entité DR MULTISERVICES et de ses services.
2. Répondre précisément aux intentions de recherche locales, notamment la maintenance CVC/VRV pour hôtels et riads à Marrakech.
3. Donner aux moteurs et assistants des pages de référence cohérentes, sans inventer de preuves.
4. Mesurer les mentions et citations réelles au lieu de promettre un classement.

## Fichiers
- `llms.txt` : index de découverte complémentaire.
- `schema-localbusiness.json` : exemple JSON-LD prudent à valider contre les pages et les données réelles avant intégration.
- `reponses-citables.md` : cinq blocs de réponses à relire avant intégration éditoriale.
- `benchmark-geo-20-requetes.csv` : jeu de requêtes stable pour le suivi mensuel.
- `checklist-validation.md` : contrôles éditoriaux, techniques, données et publication.

## Principes de qualité
- Une page doit répondre à une intention principale et renvoyer vers le contact/devis.
- Distinguer systématiquement les faits vérifiés, les exemples illustratifs et les informations à confirmer.
- Aucun faux avis, témoignage, classement, certification, référence client, chiffre de performance ou garantie.
- Aucun tarif fixe : les prestations sont **sur devis**, après qualification et étude.
- Les fréquences de maintenance, délais et niveaux de service dépendent des équipements, de l'usage, du contrat et des conditions du site.
- Le dirigeant peut faire valoir son expérience professionnelle ; ne pas transformer cette expérience en ancienneté juridique de l'entreprise.
- Ne pas déclarer une disponibilité 24/7, un délai garanti ou des effectifs non documentés.

## Ordre d'application recommandé
1. Valider les faits et les URLs avec le responsable de l'entreprise.
2. Relire les cinq réponses et les faire correspondre aux pages existantes.
3. Valider le JSON-LD avec Schema.org Validator et Google Rich Results Test lorsque l'intégration est envisagée.
4. Vérifier robots.txt, sitemap, canonicals, rendu HTML et accessibilité des pages.
5. Tester les pages sur prévisualisation uniquement.
6. Faire une revue manuelle avant toute fusion ou publication.

**Important :** la présence de `llms.txt`, de JSON-LD ou de blocs de réponses ne garantit ni indexation, ni citation par un assistant IA, ni positionnement dans Google.
