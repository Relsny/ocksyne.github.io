Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Niveaux & XP

Les membres gagnent de l'XP en parlant (et, si vous le voulez, en vocal), montent de niveau, sont félicités et débloquent des rôles.

## Commandes

- `/rank [membre]` : carte de rang en image PNG (avatar rond, nom, « Rang #3 • Niveau 12 », barre de progression, « 3 400 / 5 000 XP »).
- `/top [page]` : classement, 10 membres par page. Seule la personne qui a lancé la commande change de page.
- `/niveaux config` (Gérer le serveur) : panneau éphémère qui se met à jour sur place.
- `/xp donner`, `/xp retirer`, `/xp reset`, `/xp reset-serveur` (Gérer le serveur) : corrections d'XP ; les rôles récompenses suivent, sans annonce.

## Réglages (panneau /niveaux config)

- **XP par message** : minimum, maximum (1 à 100, tirage au hasard) et délai entre deux gains (5 à 3 600 s). Par défaut 15 à 25 XP toutes les 60 s.
- **XP vocal** : 0 à 50 XP par minute (0 = désactivé), pour les membres non sourds, hors salon AFK, à deux membres (hors bots) au moins dans le salon.
- **Annonce** : dans le salon du message, dans un salon précis (identifiant, mention ou lien) ou aucune. Texte par défaut « 🎉 GG @membre, vous passez niveau 12 ! » ; variables `{membre}` `{niveau}` `{serveur}`. Les montées de niveau en vocal ne sont annoncées que dans un salon précis.
- **Récompenses** : un rôle par niveau (25 au plus). Mode *cumulés* (tous les rôles des niveaux atteints) ou *seulement le plus haut*. Un rôle ajouté après coup est donné au prochain message des membres qui ont déjà le niveau.
- **Salons sans XP** (salons, catégories, fils) et **rôles sans XP**.
- **Pause** du module et bouton **Vérifier** (droits du bot, rôles trop hauts ou supprimés, salon d'annonce).

## Courbe de niveaux

`5·n² + 50·n` points au total pour atteindre le niveau n : niveau 1 à 55 XP, niveau 5 à 375, niveau 12 à 1 320, niveau 50 à 15 000. Plafond : 10 000 000 XP.

## Fonctionnement

L'XP est compté sans lire le texte des messages (aucun intent privilégié). Les données sont gardées en mémoire et écrites dans `data/xp.json` au plus toutes les 3 s, puis à l'arrêt du bot (Ctrl+C). Les membres qui ont quitté le serveur sont retirés du classement (vérifié au moment de `/top`) et y reviennent s'ils reparlent. L'image de `/rank` est fabriquée par le bot (avatar téléchargé depuis le CDN Discord, cercle avec l'initiale en secours).

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens, Joindre des fichiers (carte de rang), Gérer les rôles (rôles récompenses : le rôle du bot doit être au-dessus).

## Intents

`Guilds`, `GuildMessages`, `GuildVoiceStates`. Aucun intent privilégié.

## Données

`data/xp.json` : un bloc par serveur (réglages + `users` : `xp`, `level`, `last`, `msgs`, `voice`). Ancien format relu. Le module Giveaways lit `users[id].level` (ou `.xp`) pour sa condition de niveau.

## Tests

`node modules/xp/lib/selftest.js`, `ui-constraints-test.js`, `flow-test.js` (lancés aussi par `node src/smoke.js`).
