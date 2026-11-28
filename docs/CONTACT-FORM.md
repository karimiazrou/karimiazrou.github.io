# Formulaire de devis — comportement réel

## Ce que fait le site

Le formulaire de devis est un formulaire statique. Le script assets/github-pages-contact.js :
- vérifie les champs requis avec la validation native du navigateur ;
- prépare un message avec les champs saisis ;
- ouvre WhatsApp avec ce message prérempli ;
- propose aussi un lien mailto pour préparer le même message dans le logiciel de messagerie du visiteur.

## Ce que le site ne fait pas

- Il n'envoie pas directement de courrier électronique depuis le serveur.
- Il ne stocke pas les demandes dans une base de données.
- Il ne confirme pas qu'une demande a été reçue par DR MULTISERVICES.
- Le visiteur doit appuyer sur Envoyer dans WhatsApp ou dans son application de messagerie.

Le dépôt étant publié comme site statique GitHub Pages, un fichier PHP ne serait pas exécuté. Un véritable envoi serveur nécessiterait un backend hébergé et configuré séparément, avec une protection anti-spam et des secrets conservés côté serveur. Aucun fournisseur, secret ou coût n'est ajouté ici.

## Contrôles à effectuer après publication

1. Ouvrir la page Contact sur Android et sur ordinateur.
2. Soumettre le formulaire vide : le navigateur doit signaler les champs obligatoires.
3. Remplir le formulaire et choisir WhatsApp : le texte doit être prérempli et lisible.
4. Vérifier que rien n'est considéré comme envoyé avant la confirmation dans WhatsApp.
5. Cliquer sur l'alternative e-mail : le logiciel de messagerie doit recevoir le sujet et le corps préremplis.
6. Vérifier qu'aucune donnée du formulaire n'est envoyée à un service tiers par ce script.
