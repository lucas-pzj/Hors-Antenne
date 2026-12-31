# Hors Antenne

[**Jouer à Hors Antenne**](https://lucas-pzj.github.io/Hors-Antenne/)

Un jeu narratif de télé-réalité en français. Incarne un candidat, un guest ou un producteur, puis retrouve tes proches entre les tournages. Tes choix influencent ta vie privée, tes finances et ta réputation.

Le jeu utilise l’interface A, le journal épuré. [Comparer les quatre styles de personnages](https://lucas-pzj.github.io/Hors-Antenne/portraits.html) pour voir les portraits à différents âges sans changer de sauvegarde.

## Première partie

- Utilise le crayon pour personnaliser ton profil ou ouvre **Mes vies** pour créer un autre personnage.
- Ouvre **Carrière** pour choisir un rôle et une émission.
- Dès la naissance, grandis par étapes de 1 an avec deux activités facultatives et un choix par an. Les castings ouvrent à 18 ans.
- Entre les tournages, fais jusqu’à trois activités puis appuie sur **+ 1 mois**.
- Retrouve tes parties dans **Mes vies** sur le même navigateur et la même adresse. Effacer les données du site efface aussi les sauvegardes.

## Lancer le jeu en local

Depuis la racine du dépôt, lance `python3 -m http.server 8000`, puis ouvre [le jeu](http://localhost:8000/). Le site fonctionne sans compilation. GitHub Pages sert la racine de la branche `main`.

Avec Node.js, lance `node tests/simulation.cjs` pour simuler les parcours du catalogue et 40 ans de vie. Le compteur `passed` indique les victoires en jeu. Une erreur de simulation interrompt le test.

## À propos

Jeu indépendant et non officiel. Les personnages et intrigues sont fictifs. Les émissions sont référencées par leur nom et plusieurs partagent des mécaniques adaptées à leur genre. Les licences des polices DM Sans et Barlow Condensed figurent dans `fonts/`.
