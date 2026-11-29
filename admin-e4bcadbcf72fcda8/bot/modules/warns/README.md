Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Avertissements

Un système de `/warn` avec historique par membre et sanctions automatiques (timeout, expulsion, bannissement) au bout du nombre d’avertissements choisi.

## Commandes

- `/warn membre: raison:` — raison obligatoire (3 à 400 caractères), sans confirmation. Embed jaune « ⚠️ Avertissement 2/3 » avec Raison et Prochaine étape. `X/Y` = avertissements actifs / prochain seuil ; au-delà du dernier seuil, seul le nombre s’affiche.
- `/warns membre: [page:]` — historique paginé (5 par page, récent d’abord) : numéro, date, raison, modérateur, actif ou expiré. Visible du staff seul.
- `/unwarn membre: [avertissement:]` — un numéro, `dernier` (par défaut) ou `tous` (avec confirmation, 60 secondes). Une sanction déjà appliquée n’est pas annulée.
- `/avertissements config` — réservé à « Gérer le serveur ». Panneau éphémère mis à jour sur place : échelle de sanctions (10 étapes au plus : exclusion temporaire de 1 minute à 28 jours, expulsion, bannissement), expiration (jamais, 7, 14, 30, 60, 90, 180 ou 365 jours), salon de journal (identifiant, mention ou lien), texte du message privé (`{serveur}` `{raison}` `{nombre}` `{suite}` `{moderateur}`), modérateur nommé ou non, résultat public ou visible de vous seul, bouton Vérifier.

Par défaut : 3 avertissements → timeout 1 h.

## Fonctionnement

- L’avertissement est **enregistré d’abord**. Le membre reçoit un message privé, puis la sanction est appliquée quand le nombre d’avertissements **actifs** atteint exactement le seuil d’une étape.
- Sanction impossible (rôle du bot trop bas, permission manquante, administrateur, propriétaire, refus de Discord) : l’avertissement reste enregistré et l’embed l’explique en français. Le message privé est alors corrigé s’il annonçait la sanction.
- Messages privés fermés : rien n’est perdu, le pied de l’embed indique « message privé non remis ».
- Expiration : un avertissement expiré ne compte plus pour l’échelle mais reste dans l’historique. Les numéros ne sont jamais réutilisés.
- Contrôles du staff : permission, soi-même, bots, propriétaire, membre absent, rôle supérieur ou égal au vôtre.

## Journal et module Logs

Le salon de journal est facultatif : un seul message par avertissement (sanction comprise) et un par retrait. Si le module **Logs du serveur** note déjà le type de sanction (kick, ban, timeout), le journal des avertissements la mentionne sans la détailler une seconde fois. Le module Logs est détecté en lisant `data/logs.json`, jamais en chargeant son code.

## Permissions du bot

Exclure temporairement des membres, Expulser des membres, Bannir des membres (selon l’échelle) ; dans le salon de journal : Voir le salon, Envoyer des messages, Intégrer des liens. Le rôle du bot doit être placé au-dessus des rôles à sanctionner.

## Intents

`Guilds` seulement. Aucun intent privilégié.

## Données

`data/warns.json` : réglages et avertissements par serveur (écriture atomique, ancien format à un seul seuil migré automatiquement).
