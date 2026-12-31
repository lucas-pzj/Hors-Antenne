# Unwritten et Hors Antenne

[**Jouer à Unwritten • de la naissance à la fin du collège**](https://lucas-pzj.github.io/Hors-Antenne/apercu/) · [Cahier des charges et feuille de route](REFONTE.md)

L’aperçu de la nouvelle simulation de vie est dans `apercu/`. Les univers du premier aperçu sont repris au premier lancement dans le même navigateur. Pour tester la refonte, lance `node tests/unwritten.cjs` puis `node tests/ecole.cjs`.

## Hors Antenne V9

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

## V8 · Projets, entourage et coulisses

- **Projets** ouvre 21 parcours répartis selon les âges. Chacun propose trois décisions, une par mois, et des préparations facultatives. Tu peux avancer sur plusieurs parcours à la fois. Les souvenirs d’enfance influencent les projets suivants.
- **École → Mon bulletin** permet de réviser quatre matières entre 6 et 17 ans. Le bilan annuel est conservé. Un bon bulletin favorise le parcours commercial.
- **Messages** propose 22 conversations selon ton âge et tes rencontres. Une réponse peut avoir un effet immédiat et une suite différée.
- **Carrière → Travail et entreprises** donne accès aux promotions et aux 14 métiers. Cinq activités professionnelles permettent aussi d’ouvrir, d’agrandir ou de céder une entreprise. Les projets et les formations sont des versions condensées pour le jeu.
- **Réseaux → Ma chaîne et mes contrats** gère la ligne éditoriale et quatre marques fictives. Livre le nombre de vidéos et de directs demandé avant la date limite.
- **Relations → Mon foyer** suit la vie à deux et les enfants. Jouer la vie d’un enfant crée une sauvegarde indépendante à sa naissance, avec des aptitudes héritées et un bonus de départ. Le parent garde sa sauvegarde. Les deux histoires ne sont pas synchronisées.
- **Coulisses** propose une décision facultative avant chaque épisode. La spécialité du programme, le rôle et la confiance du casting influencent les options. Les choix sont conservés dans le bilan des saisons terminées en V8.

Lance également `node tests/parcours.cjs` pour vérifier les parcours, les dialogues, la scolarité, les contrats, les promotions, les entreprises, les générations et les coulisses. Les tests simulent des parties fictives.

## V9 · Du premier casting à la succession

- Dès la naissance, **Album** regroupe la lignée, les parents et les souvenirs. À 18 ans, il reste accessible dans **Mes vies** et **Mon foyer**.
- **À la une** ouvre la presse, les agences, les biens personnels et les nouvelles du cercle. Les proches se mettent en couple, changent de poste, gagnent des abonnés, se disputent et peuvent faire la paix. Une dispute laisse trois mois pour intervenir. Une crise médiatique laisse deux mois. Les personnages sont fictifs.
- **Carrière → Mon agence** offre trois mandats avec commissions et avantages différents. Les mandats courent au moins jusqu’à la fin des engagements en cours.
- **Intégrale** ajoute huit épisodes par saison, sauf élimination anticipée. Le défi fil rouge et les primes sont des inventions du jeu. Vingt familles d’émissions ont une manche adaptée. Les autres utilisent les scénarios de leur genre. **Express** garde la durée précédente. Une saison commencée avant la V9 conserve son scénario.
- **Mon patrimoine** donne accès à seize biens. Le compte courant et les prix de revente composent la fortune nette. Un logement peut remplacer le loyer ou générer un revenu. Le budget d’entreprise reste séparé.
- **Mes vies → Temps et succession** permet de continuer à jouer à la retraite, d’avancer d’un an ou de désigner les bénéficiaires. À partir de 75 ans, le décès est possible à chaque anniversaire. Un tournage en cours se termine avant la succession. Les biens personnels sont convertis en argent. Les dettes sont déduites et les entreprises ferment. Les parties familiales restent indépendantes, avec une transmission unique en fonction de l’année du décès. Les règles de retraite et de succession sont propres à cette simulation.
- Les sauvegardes restent dans le navigateur. Les compteurs de trois utilisations par activité sont conservés.

Le test supplémentaire `node tests/v9.cjs` couvre le patrimoine, le cercle, les contrats d’agence, les héritages, les vingt familles de formats dans les trois rôles et la reprise d’une saison antérieure.
