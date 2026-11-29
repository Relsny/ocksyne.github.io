Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Stats osu!

Les membres lient leur compte osu! et affichent leur profil, leurs meilleurs scores et leurs parties récentes dans Discord, dans les quatre modes (osu!standard, osu!taiko, osu!catch, osu!mania). Le module utilise l’API osu! v2 avec une application OAuth gratuite (identifiants « client credentials »).

## Installation

1. Sur osu.ppy.sh, ouvrez `osu.ppy.sh/home/account/edit`, section **OAuth**, puis **New OAuth Application**. Donnez un nom ; l’adresse de rappel (Application Callback URL) peut être n’importe laquelle, par exemple `http://localhost`, ou rester vide.
2. Copiez l’**ID client** (un nombre) et le **secret client** (à garder : si vous le perdez, générez-en un nouveau depuis la même page).
3. Collez-les dans `token.txt`, après `OSU_CLIENT_ID =` et `OSU_CLIENT_SECRET =` (les deux lignes sont déjà là, vides), puis relancez le bot. La console dit si osu! accepte les identifiants.

Tant que ces lignes sont vides, `/osu` répond que le module n’est pas configuré.

## Commandes

- `/osu lier pseudo: mode:` : lie votre compte (pseudo, `id:123456` ou lien de profil). Sans mode, le mode principal du joueur est retenu.
- `/osu profil joueur: membre: mode:` : avatar, rang mondial et du pays, pp, précision, parties, niveau, temps de jeu, rangs SS/S/A.
- `/osu recent joueur: membre: mode: echecs:` : les parties des dernières 24 heures, échecs compris par défaut.
- `/osu top joueur: membre: mode: page:` : meilleurs scores (beatmap, mods, précision, pp, grade), cinq par page, boutons Précédent et Suivant réservés à celui qui a tapé la commande, valables même après un redémarrage.
- `/osu compare joueur: avec: mode:` : compare deux joueurs (vous contre `joueur`, ou `avec` contre `joueur`).
- `/osu mode mode:` change votre mode par défaut ; `/osu delier` retire le lien.

Sans option, les commandes prennent votre compte lié et votre mode par défaut. `joueur` accepte n’importe quel joueur ; `membre` un membre qui a lié son compte.

## Fonctionnement

- Jeton osu! gardé en mémoire et renouvelé avant son expiration (24 h) ; un refus (401) déclenche un seul renouvellement.
- Réponses gardées 60 s (profils) ou 30 s (scores), demandes identiques regroupées, 50 appels par minute au plus, pause demandée par osu! (429) respectée, une nouvelle tentative sur une panne passagère.
- Chaque membre attend 3 secondes entre deux commandes.
- Messages clairs : joueur inconnu, identifiants absents ou refusés, osu! indisponible, limite atteinte. Aucun secret n’est jamais affiché.
- Le lien membre ↔ compte est déclaratif (non vérifié) : il ne donne ni rôle ni droit.

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens.

## Intents

`Guilds`. Aucun intent privilégié.

Les liens sont dans `data/osu.json` (par serveur, par identifiant osu!, écriture atomique). `OSU_CLIENT_ID` et `OSU_CLIENT_SECRET` ne sont écrits que dans `token.txt`.
