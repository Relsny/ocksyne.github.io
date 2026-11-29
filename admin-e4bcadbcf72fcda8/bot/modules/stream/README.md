Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Annonces Twitch / YouTube

Le bot annonce dans le salon de votre choix un live Twitch qui commence et une nouvelle vidéo YouTube, avec un rôle à prévenir si vous le souhaitez. YouTube fonctionne **sans aucune clé** (flux public des chaînes) ; Twitch utilise l’API Helix avec une application gratuite (identifiants « client credentials »).

## Installation

1. Un membre qui gère le serveur tape `/annonces setup salon:` avec l’identifiant, la mention ou le lien du salon. Le panneau `/annonces config` s’ouvre.
2. **YouTube** : rien d’autre à faire. Ajoutez une chaîne avec le bouton **+ YouTube** (lien de chaîne, `@pseudo` ou identifiant `UC…`).
3. **Twitch (facultatif)** : sur `dev.twitch.tv/console`, onglet **Applications**, **Register Your Application** (le compte Twitch doit avoir la double authentification). Nom unique, `http://localhost` comme OAuth Redirect URL (bouton **Add**), une catégorie, **Create**. Puis **Manage** : copiez l’**ID client** et générez un secret avec **New Secret** (copiez-le tout de suite).
4. Collez-les dans `token.txt`, après `TWITCH_CLIENT_ID =` et `TWITCH_CLIENT_SECRET =` (les deux lignes sont déjà là, vides), puis relancez le bot. La console dit si Twitch accepte les identifiants.

Tant que ces lignes sont vides, YouTube fonctionne normalement ; ajouter un streamer répond que Twitch n’est pas configuré, et les streamers déjà suivis attendent.

## Commandes

Toutes réservées aux membres qui ont « Gérer le serveur », et visibles d’eux seuls.

- `/annonces setup salon:` : installe le module et choisit le salon. `/annonces change salon:` le déplace (les anciennes annonces restent où elles sont).
- `/annonces config` : le panneau de configuration.
- `/annonces youtube lien:` et `/annonces twitch pseudo:` : ajoutent un suivi sans passer par le panneau (lien, `@pseudo` ou `UC…` ; pseudo ou lien `twitch.tv/…`).
- `/annonces retirer nom:` et `/annonces liste`.

## Le panneau

- **Pause / Reprendre**, **Salon**, **Rôle** (rôle prévenu par défaut), **Vérifier** (rapport : salon, droits du bot, Twitch, santé de chaque source), **Aperçu** (un live et une vidéo d’exemple, rien n’est envoyé).
- **+ YouTube** et **+ Twitch** (25 de chaque au plus), **Live terminé** (le message du live passe en « a terminé son live » avec sa durée), **Shorts** (ignorés par défaut).
- Menu de **fréquence** : 2, 5 (par défaut), 10, 15, 30 ou 60 minutes.
- Menus par suivi : la fiche permet un **message personnalisé** avec `{nom}` `{titre}` `{lien}` (et `{jeu}` pour Twitch, 500 caractères au plus), un **rôle** propre à ce suivi, un **aperçu** et le **retrait**. `défaut` rétablit le message d’origine. `@everyone` et `@here` sont refusés.

## Fonctionnement

- **Sans doublon** : une vidéo est annoncée une seule fois, un live une seule fois par diffusion (identifiant de diffusion Twitch). L’état est écrit sur disque (écriture atomique) avant l’envoi, donc un arrêt brutal n’entraîne pas de doublon ; après une panne passagère de Discord, l’annonce est réessayée.
- **Au premier ajout** (et à la reprise après une pause), ce qui est déjà en ligne n’est pas annoncé ; un streamer déjà en direct à l’ajout n’est annoncé qu’à son prochain live.
- **Au plus 3 annonces par chaîne et par passage**, et rien de plus vieux que 48 heures : un bot arrêté plusieurs jours ne spamme pas.
- **Fin de live** : déclarée après deux vérifications sans le live, pour qu’une coupure brève ne donne pas de doublon ; si l’API Twitch est en panne, aucun live n’est déclaré terminé.
- **Ménage des API** : flux YouTube gardés 60 s, un seul appel Twitch (jusqu’à 100 streamers) pour tous les serveurs, une même chaîne suivie par plusieurs serveurs = une seule requête ; en cas de limite de débit (429) ou de panne, le module fait une pause progressive puis reprend. Le jeton Twitch est obtenu et renouvelé automatiquement.
- Un salon supprimé ou un droit manquant est signalé une fois dans la console et dans **Vérifier**, sans boucle.

## Limites

- Un direct YouTube est annoncé comme une vidéo (le flux public ne distingue pas les directs) ; les Shorts sont reconnus et ignorés par défaut.
- 25 chaînes YouTube et 25 streamers Twitch par serveur ; un seul salon d’annonce par serveur.
- Le délai de détection est celui de la fréquence choisie (5 minutes par défaut), plus le délai de publication du flux YouTube.

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens, et Mentionner @everyone, @here et tous les rôles (seulement si le rôle prévenu n’est pas mentionnable).

## Intents

`Guilds`. Aucun intent privilégié.

Les réglages et l’état sont dans `data/annonces.json` (par serveur). `TWITCH_CLIENT_ID` et `TWITCH_CLIENT_SECRET` ne sont écrits que dans `token.txt`.
