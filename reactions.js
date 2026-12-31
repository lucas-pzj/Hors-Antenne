"use strict";
const publicComments={
 "Deux voix, une seule personne":["J’ai réveillé mon petit frère pour lui faire écouter le canard. On a exactement le même doute qu’Inès.","Y a un mec qui a réclamé une imitation et douze personnes ont fini par terre. Incroyable.","Eli fait du doublage maintenant ? Surveillez bien ces deux-là."],
 "Opération grasse matinée":["J’ai rembobiné quatre fois le réveil de Malo. Il cherche la porte dans son placard.","C’est la première fois que je stresse autant pour une chemise.","Le caméraman qui zoome sur la table basse là, on a VU."],
 "Tu confirmes ton buzz ?":["Sept minutes d’écart ou pas, cette histoire de jumelle me retourne le cerveau.","Je vais regarder les génériques de fin à partir de maintenant.","Perso j’aurais buzzé. Bon après c’est pas mes 5 000 balles."],
 "Le dernier bulletin":["Le plan sur Sofiane au dîner, j’ai cru qu’il allait manger sa fourchette.","Inès qui refait tous les calculs dans sa tête en direct…","Malo sourit beaucoup trop pour un mec qui vient de prendre un vote."],
 "La dernière image":["J’ai encore le générique du canard dans la tête.","Jade qui applaudit son adversaire, ça c’est beau.","Je veux une soirée entière avec les images qu’on a ratées."],
 "La chambre à dix mille vues":["Un matelas sur la terrasse, deux moustiques et déjà ma saison préférée.","Le cadreur prêt à filmer une embrouille qui filme deux gars en train de faire les lits.","Vous avez vu le regard de Malo quand il a repéré les baskets ?"],
 "Le jeu des vérités":["Le ponton. Les lunettes. Je suis investi dans cette histoire maintenant.","La bouée en pleine tête et derrière t’as Jade qui continue à manger tranquille.","Rendez à Inès son assiette et son temps."],
 "Un vocal à 3 h du mat’":["Y a dix minutes je voulais défendre Eli. En fait je vais juste me taire.","Malo a plus monté cet épisode que la prod.","Bon courage pour expliquer ça dans le van demain."],
 "Une clé USB pleine de photos":["Eli a plus de responsabilités dans cette cabine que le patron du club.","Trente-sept photos de mariage. Je veux savoir à qui est cette clé.","Il nous faut le tuto de la choré de Malo avant demain."],
 "Cinquante joueurs, deux tables":["Ils ont même pas les clés des chambres, Sofiane a déjà une liste électorale.","L’étoile sur le poignet, ça va devenir une pièce à conviction cette histoire.","Jade et les électrons libres, je sens arriver le coup de maître."],
 "Le coffre de la cagnotte":["Même ma mère a donné le code depuis la cuisine.","J’ai dit 248 aussi, je vais aller effacer mon commentaire.","Moi je laisse pas Malo approcher un cadenas."],
 "Un pacte pour la demi-finale":["Vous croyez vraiment que Jade va oublier le coup de la sonnerie ?","Ça fait trois épisodes qu’ils parlent de stratégie. Enfin quelqu’un qui s’entraîne.","L’entraînement collectif la veille du duel, c’est osé."],
 "Ton logo sur un post-it":["Une poche qui bouge pas quand tu tapes au sac ? Prenez mes sous.","Je sens que ces vestes vont toutes disparaître dans les valises au retour.","Jade vient de faire un test qualité en six secondes."],
 "Un nom de trop":["Il avait les moyens de mettre le lien dès la première story, bizarrement.","J’ai fait une pause pour lire les commentaires sous la vidéo de Malo.","Le gars s’est trompé de légende et il a fini mannequin."],
 "Le chiffre qui coince":["J’ai sorti la calculatrice et tout. On est en cours de gestion ce soir.","La livraison ! Vous étiez quinze sur mon canapé à l’avoir aussi oubliée.","Le mentor qui souffle la réponse comme en contrôle au collège."],
 "Un ticket pour la maison":["Malo est à deux doigts de lui donner le code Wi-Fi de la réception.","Jade attendait un enquêteur depuis le début de la saison, elle doit revivre.","Pourquoi Inès a fait cette tête en voyant la porte s’ouvrir ?"],
 "La photo de classe":["On ne saura donc jamais qui est tombé au casting ?","La promesse a duré moins longtemps que la pub.","Jade doit avoir une alarme dans la tête dès qu’on prononce le prénom d’Inès."],
 "La table des ex-potes":["On a tous un pote qui attend le trajet en voiture pour vider son sac.","Je veux un gros plan sur l’autocollant de l’affiche.","Malo qui laisse une chaise vide entre les deux, il est mort de rire."],
 "Le troisième nom":["Donc à la base de cette guerre il y avait une imprimante.","La réunion de crise pour un recadrage, quelle émission.","Jade fait le boulot de médiatrice et de livreuse de preuves en même temps."],
 "Le pacte du parking":["J’espère qu’ils ont prévu assez de place sur l’affiche cette fois.","C’est la première fois que je vois un guest payer pour faire son taf.","Les deux DJ au fond de la salle pendant le set, la gêne."],
 "Le choix du duo":["Six mots pour Sofiane, c’est rien que le début de sa phrase.","Qui a pris des notes sur l’histoire des cousins ? Je suis perdu.","À quand le vote pour savoir comment on vote ?"],
 "Le billet pour le défilé":["Jade sur le podium, j’attends ça depuis le premier épisode.","Si Malo passe, je veux le patron de son pantalon."],
 "Le trou noir":["J’ai compté les pas chez moi aussi. Je suis beaucoup trop à fond.","Le coach veut le contrat ou quoi ?","Le directeur de casting a pas touché son café de toute la scène."],
 "La dernière place":["Désolé mais c’est la maman d’Inès qu’il fallait prendre au casting.","Sofiane qui arrive sans prévenir, la tête des autres en dit long."],
 "Une mission à double fond":["J’ai essayé de lire sur les lèvres pendant toute la séquence.","Je veux le point de vue de Jade dans cette histoire.","Pour une prime pareille j’apprends à lire à l’envers."],
 "La terrasse ou le sous-sol":["Le son de la terrasse est meilleur que dans mon salon.","Je pensais pas commencer ma soirée à Miami dans une cave.","Le bar vide c’est un concept. On attend les clients ou pas ?"],
 "Un bulletin en trop":["Jade a eu raison d’ouvrir sa bouche.","Le lecteur de badges est officiellement le 51e joueur.","Un vote en trop et on continue comme ça ?"],
 "Une collection trop courte":["J’espère qu’ils ont payé les heures sup à l’atelier.","Deux façons de porter chaque modèle, ça c’est une vraie idée.","J’ai jamais autant attendu un livreur que depuis cet épisode."],
 "La phrase de trop":["On a tous un pote qui raconte les histoires avec des pauses de douze secondes.","J’ai vu la version longue. Ça change TOUT.","Enfin une bande-annonce où je connais pas déjà la fin."]
};
function social(g,v,pos){
 const line=publicComments[v.title]?.[v.index];
 if(!line)return "";
 const names=["@canap.club","@nanou_13","@rico.regarde","@lina.enlive","@danslesas","@maxsurpause","@sam_replay","@inespasla","@fanduvendredi","@tousauprime"];
 return '<div class="post"><b>'+names[(g.seed+pos*3)%names.length]+'<small>Après diffusion</small></b><span>'+esc(line)+'</span></div>';
}

