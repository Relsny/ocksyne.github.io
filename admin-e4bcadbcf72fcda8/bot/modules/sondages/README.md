Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Sondages

Sondages en boutons, avec résultats en barres mises à jour en direct. De 2 à 10 choix, vote unique ou multiple, durée limitée ou sans fin, résultats finaux avec le gagnant mis en avant.

## Commandes (réservées à « Gérer le serveur »)

- `/sondage creer` : options facultatives `mode` (unique ou multiple), `duree` (15 min à 30 jours, ou sans fin), `salon` (identifiant, mention ou lien), `anonyme`, `resultats` (en direct ou à la fin), `annonce`, `role` à mentionner. Une fenêtre demande la question et les choix (un par ligne).
- `/sondage terminer [sondage]` : termine un sondage tout de suite (identifiant ou lien du message ; sans argument, une liste).
- `/sondage supprimer [sondage]` : efface le message et les données, après confirmation.
- `/sondage liste` : sondages en cours et derniers terminés.

Tout le monde vote avec les boutons : un clic ajoute, change ou retire son vote, « Mon vote » le rappelle.

## Les barres

Les barres sont une **image PNG** générée par le bot (code en JavaScript pur, sans dépendance) : barres arrondies, le choix en tête en vert, les autres en bleu, libellé à gauche, pourcentage à droite. Elle est regénérée au plus **une fois toutes les 1,8 s par sondage** (les votes rapprochés sont groupés). Si l'image est impossible (droit « Joindre des fichiers » absent, erreur), les barres sont écrites en texte (`██░░`). Les emojis et caractères hors alphabet latin sont retirés du libellé de l'image (ils restent sur les boutons).

La police de l'image est **Noto Sans** (licence SIL Open Font License 1.1), réduite aux caractères latins et convertie en tracés dans `lib/font-data.js`.

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens, Joindre des fichiers, Voir les anciens messages. « Mentionner @everyone, @here et tous les rôles » seulement pour mentionner un rôle non mentionnable.

## Intents

`Guilds`. Aucun intent privilégié.

## Données

Sondages, votes et échéances : `data/sondages.json` (écriture atomique). Au démarrage, les échéances sont réarmées et les sondages échus pendant l'arrêt sont terminés. 20 sondages en cours par serveur au plus, les 50 derniers sondages terminés sont conservés.

## Tests

`node modules/sondages/lib/selftest.js`, `ui-constraints-test.js`, `flow-test.js` (lancés aussi par `node src/smoke.js`).
