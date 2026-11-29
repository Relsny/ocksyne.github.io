Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Modération

Les commandes essentielles du staff : `/ban`, `/unban`, `/kick`, `/timeout`, `/untimeout`, `/clear`, avec raison et confirmation.

## Commandes

- `/ban membre: raison: [duree:] [messages:]` — raison obligatoire. Sans durée : définitif. Avec une durée (1 h à 90 jours) : levé automatiquement, l’échéance est enregistrée dans `data/moderation.json` et survit à un redémarrage. `messages` efface les messages récents du membre (jusqu’à 7 jours).
- `/unban utilisateur: [raison:]` — lève un bannissement (et son échéance automatique).
- `/kick membre: raison:` — raison obligatoire.
- `/timeout membre: duree: raison:` — de 1 minute à 28 jours, raison obligatoire.
- `/untimeout membre: [raison:]` — lève une exclusion temporaire.
- `/clear nombre: [membre:] [raison:]` — 1 à 100 messages, filtre par membre facultatif. Les messages de plus de 14 jours (limite de Discord) et les messages épinglés sont conservés et signalés.
- `/moderation config` — panneau éphémère mis à jour sur place : salon de journal (identifiant, mention ou lien), texte du message privé (`{serveur}` `{action}` `{raison}` `{duree}` `{moderateur}`), modérateur affiché ou non dans le message privé, résultat public ou visible de vous seul.

## Sécurité

Chaque sanction passe par un écran de confirmation éphémère (Confirmer / Annuler, 60 secondes, réservé à son auteur). Les droits sont revérifiés au clic : permission du staff, permission du bot, hiérarchie des rôles, propriétaire du serveur, soi-même, le bot. Un refus explique la raison en français.

Le message privé part **avant** l’expulsion ou le bannissement. Si Discord refuse ensuite la sanction, ce message est retiré. Messages privés fermés : la sanction est appliquée et le pied de l’embed indique « message privé non remis ».

## Journal et module Logs

Le salon de journal est facultatif. Si le module **Logs du serveur** est actif sur le serveur, il note déjà bannissements, expulsions, exclusions et débannissements (via le journal d’audit, avec le modérateur) : le journal de modération ne les répète pas et ne note alors que `/clear`.

## Permissions du bot

Bannir des membres, Expulser des membres, Exclure temporairement des membres, Gérer les messages, Voir les anciens messages ; dans le salon de journal : Voir le salon, Envoyer des messages, Intégrer des liens. Le rôle du bot doit être placé au-dessus des rôles à sanctionner.

## Intents

`Guilds`, `GuildModeration` (non privilégié : suit les bannissements faits à la main). Aucun intent privilégié.

## Données

`data/moderation.json` : réglages du panneau et bannissements temporaires en attente.
