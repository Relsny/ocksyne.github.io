Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Logs du serveur

Tout ce qui se passe est noté dans des salons de journaux : messages supprimés ou modifiés, arrivées, départs, pseudos, expulsions, bannissements, débannissements, exclusions temporaires.

## Mise en place

1. Intents privilégiés **Server Members** et **Message Content** activés dans le portail Discord.
2. `/logs setup salon:<identifiant du salon>` (mention ou lien acceptés) choisit le salon commun et ouvre un panneau de configuration visible de vous seul, mis à jour sur place.
3. Pour chacun des 9 journaux : activer ou désactiver, salon à part (identifiant, mention ou lien ; vide = salon commun), couleur. Exclusions : salons ou catégories, rôles, bots.
4. **Vérifier** contrôle les permissions, **Envoyer un test** envoie un exemple de chaque journal, **Activer les journaux** démarre les journaux.
5. Un second `/logs setup` est refusé. `/logs change` rouvre le panneau, `/logs voir` affiche la configuration.

## Embeds

Barre de couleur, titre avec emoji, auteur, salon, contenu (tronqué aux limites de Discord), avant et après pour une modification, liens des pièces jointes, âge du compte à l’arrivée (compte de moins de 7 jours signalé), rôles au départ, modérateur et raison pour les sanctions (lus dans le journal d’audit), pied « Logs • ID … » et horodatage. Un message dont le contenu n’est plus en mémoire est noté « contenu indisponible ». Une suppression en masse produit un seul résumé.

Les envois passent par une file par salon (espacés, nouvelles tentatives, rafale limitée à 100 en attente avec avertissement).

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens (dans les salons de journaux), **Voir les logs du serveur** (modérateur et raison des sanctions).

## Intents

`Guilds`, `GuildMembers` (privilégié), `GuildMessages`, `MessageContent` (privilégié), `GuildModeration`. Partials `Message`, `GuildMember`, `User`, `Channel`.

## Données

`data/logs.json` : salons, couleurs, exclusions. L’ancienne configuration à trois salons (messages, membres, sanctions) est reprise automatiquement.
