Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Giveaways

Concours avec un bouton **Participer**, des conditions (rôle, niveau), un tirage au sort automatique à l'échéance, l'annonce des gagnants en réponse au giveaway et une relance qui ne reprend jamais les gagnants déjà tirés.

## Commandes (réservées à « Gérer le serveur »)

- `/giveaway start prix: duree: [gagnants] [salon] [role] [niveau] [image] [couleur] [ping]` : lance un giveaway. Durée : `30m`, `2h`, `1j`, `2j 12h`, `1 semaine` (de 1 minute à 30 jours). Salon : identifiant, mention ou lien.
- `/giveaway end [giveaway]` : tire les gagnants tout de suite (identifiant ou lien du message ; sans argument, une liste).
- `/giveaway reroll [giveaway] [gagnants] [remplacer]` : nouveau tirage, sans reprendre les gagnants déjà tirés ; `remplacer` ne change qu'un gagnant.
- `/giveaway liste` : giveaways en cours et derniers terminés.
- `/giveaway supprimer [giveaway]` : efface le message et les données, après confirmation.

Tout le monde participe avec le bouton : un clic inscrit, un second retire.

## Conditions

- **Rôle** : le membre doit avoir le rôle au clic et au tirage.
- **Niveau** : lu dans `data/xp.json` du module **Niveaux & XP**, qui doit tourner sur le même bot. Sans lui, l'option `niveau` est refusée avec une explication.
- Au tirage, les participants qui ont quitté le serveur ou ne remplissent plus les conditions sont écartés ; le staff voit combien.

## Fonctionnement

Le compteur du message n'est modifié qu'une fois toutes les 1,8 s au plus. Les échéances sont réarmées au démarrage ; un giveaway échu pendant l'arrêt est tiré et annoncé alors. Un message qui n'a pas pu être mis à jour ou une annonce qui n'a pas pu être envoyée sont repris automatiquement (5 essais). Si le message du giveaway est supprimé, le giveaway est retiré sans erreur. L'image du lot est téléchargée une fois et jointe au message (les liens Discord expirent).

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens, Joindre des fichiers (image du lot), Voir les anciens messages. « Mentionner @everyone, @here et tous les rôles » seulement pour mentionner un rôle non mentionnable.

## Intents

`Guilds`. Aucun intent privilégié.

## Données

Participations, gagnants, échéances : `data/giveaways.json` (écriture atomique, ancien format relu). 25 giveaways en cours par serveur au plus ; les 50 derniers terminés sont conservés.

## Tests

`node modules/giveaways/lib/selftest.js`, `ui-constraints-test.js`, `flow-test.js` (lancés aussi par `node src/smoke.js`).
