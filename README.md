# Hors Antenne

[**Jouer à Hors Antenne**](https://lucas-pzj.github.io/Hors-Antenne/)

Un jeu narratif de télé-réalité en français. Incarne un candidat, un guest ou un producteur, puis retrouve tes proches entre les tournages. Tes choix influencent ta vie privée, tes finances et ta réputation.

Le jeu utilise le journal épuré et les portraits en 3D stylisée. Le [comparateur de personnages](https://lucas-pzj.github.io/Hors-Antenne/portraits.html) reste indépendant des parties.

## Première partie

- Utilise le crayon pour personnaliser ton profil ou ouvre **Mes vies** pour créer un autre personnage.
- Avance d’un mois dès la naissance ou utilise le choix de fin d’année pour passer à l’anniversaire suivant. Chaque activité est disponible jusqu’à trois fois par mois, dès la naissance. Les compteurs sont indépendants et repartent à zéro chaque mois.
- Touche **Ma fiche** pour explorer les 120 caractéristiques, comparer les aptitudes familiales et trouver les ateliers disponibles à partir de 6 ans.
- À 18 ans, ouvre **Carrière** pour choisir un rôle et une émission. Le casting comprend un dossier, un entretien, une vidéo et une négociation. En cas de refus, retente le mois suivant ou choisis un autre casting.
- Tu peux par exemple faire trois séances de MMA, trois cours de théâtre et trois vidéos le même mois si ton budget et ton énergie le permettent. Touche la date pour consulter tes compteurs.
- Retrouve tes parties dans **Mes vies** sur le même navigateur et la même adresse. Effacer les données du site efface aussi les sauvegardes.

## Mode adulte facultatif

Le mode adulte est désactivé par défaut. Il est réservé aux joueurs majeurs avec un personnage majeur. Dans **Mes vies**, active-le pour accéder aux dialogues de couple via **Relations → partenaire → En tête à tête** et à la simulation d’abonnement dans **Réseaux → Création privée**. Tout est fictif et textuel. Aucun paiement, compte externe ou publication réelle. Désactiver ce mode masque les souvenirs privés et suspend les abonnements simulés. Les souvenirs restent dans la sauvegarde locale.

## Lancer le jeu en local

Depuis la racine du dépôt, lance `python3 -m http.server 8000`, puis ouvre [le jeu](http://localhost:8000/). Le site fonctionne sans compilation. GitHub Pages sert la racine de la branche `main`.

Avec Node.js, lance `node tests/simulation.cjs` pour simuler les parcours du catalogue et 40 ans de vie. Le compteur `passed` indique les victoires en jeu. Une erreur de simulation interrompt le test. Lance aussi `node tests/profils.cjs` pour contrôler les profils, les castings, la progression mensuelle, le mode adulte et les anciennes sauvegardes.

## À propos

Jeu indépendant et non officiel. Les personnages et intrigues sont fictifs. Les émissions sont référencées par leur nom et plusieurs partagent des mécaniques adaptées à leur genre. Les licences des polices DM Sans et Barlow Condensed figurent dans `fonts/`.
