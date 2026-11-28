Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Vérification anti-bot

Les nouveaux membres cliquent sur un bouton, lisent un code sur une image (captcha déformé, fabriqué par le bot sans service extérieur) et le **recopient dans le salon** avant d’accéder au serveur. Le bot supprime leur message, valide le code et donne le rôle (si vous en avez choisi un). Fini les comptes robots.

## Mise en place

1. Dans le portail Discord, onglet Bot, section Privileged Gateway Intents, activez **Server Members** et **Message Content**, puis Save Changes. Sans Message Content, le bot ne lit pas les codes tapés : il le signale en français au démarrage. Si un intent est désactivé alors que le bot le demande, Discord refuse la connexion et le bot explique quoi activer.
2. Donnez au bot **Gérer les messages** (il supprime chaque code tapé), Voir le salon, Envoyer des messages, Intégrer des liens, Joindre des fichiers, Voir les anciens messages, ainsi que **Expulser** et/ou **Bannir** selon la sanction choisie. Pour donner un rôle « Vérifié » : **Gérer les rôles**, et le rôle du bot au-dessus de ce rôle.
3. Le salon de vérification doit être visible et autoriser l’écriture pour les nouveaux membres ; masquez le reste du serveur tant qu’ils ne sont pas vérifiés. Le bot ne modifie jamais les permissions des salons.
4. Un membre qui peut gérer le serveur tape `/setup` et colle l’**identifiant du salon** (mode développeur Discord, clic droit sur le salon, « Copier l’identifiant »). Une mention de salon est acceptée aussi.
5. Il règle le panneau (visible par lui seul, mis à jour sur place), puis clique sur **Envoyer**.
6. **La publication ne se fait qu’une seule fois.** Un second `/setup` est refusé. Pour modifier : `/change`.

## Ce que voit le membre

1. Il clique sur **Vérification** : un message visible de lui seul affiche une image avec un code.
2. Il **tape le code comme un message normal dans le salon**, en respectant la casse (majuscules, minuscules, chiffres ; les caractères ambigus 0, O, 1, l sont évités). Son message est supprimé aussitôt. **Nouveau code** change l’image sans perdre d’essai.
3. Bon code : le rôle est donné (facultatif), la réussite est notée dans le journal.
4. Mauvais code : un essai en moins et un nouveau code dans le même message. Un code expiré (5 minutes) ne coûte aucun essai. Quand il n’y a plus d’essai : message privé, puis expulsion ou bannissement.

Dans le salon, tout message d’un membre non vérifié est supprimé. Seul un mot de 3 à 12 caractères compte comme un essai : une phrase ne fait jamais perdre d’essai. Les messages du staff (Gérer les messages, Gérer le serveur, administrateur, propriétaire) et des bots ne sont jamais touchés.

## Réglages du staff

- **Panneau public** : titre, description, couleur (menu ou code hexadécimal), image (photo ou GIF, 8 Mo maximum, enregistrée dans `data/verif-images/` et jointe à chaque publication), bouton **Retirer l’image** avec confirmation. **Aperçu** ne publie rien.
- **Rôle « Vérifié »** : facultatif. Sans rôle, la réussite est seulement notée dans le journal et le membre cesse d’être suivi.
- **Essais autorisés** : de **1 à 6**.
- **Si les essais sont épuisés** : expulsion ou bannissement.
- **Délai** : en minutes (1 à 1440), 0 pour ne jamais sanctionner la lenteur. **Si le délai est dépassé** : expulsion ou bannissement, choix séparé. Les échéances sont dans `data/verification.json` et survivent à un redémarrage ; après un arrêt du bot, 5 minutes de grâce évitent les sanctions injustes.
- **Message privé** envoyé **avant** la sanction : un texte complet est déjà rédigé (serveur, raison, essais ou délai, comment revenir). La fenêtre de réglage est préremplie ; variables `{serveur}`, `{raison}`, `{essais}`, `{delai}`. Si les messages privés sont fermés, la sanction est appliquée quand même et le journal le précise.
- **Journal** : arrivées, réussites, échecs, expulsions, bannissements, erreurs.
- **Vérifier** : contrôle les permissions et explique chaque problème en français. **Suspendre / Reprendre** après publication.

Le bot ne sanctionne jamais le propriétaire, un administrateur ou un bot.

## Commandes

- `/setup salon:<identifiant>` — choisit le salon, ouvre le panneau, puis **Envoyer** (une seule fois).
- `/change` — rouvre le même panneau et modifie le message publié sur place (s’il a été supprimé, il est renvoyé). Option `salon` seulement si l’ancien salon n’existe plus.
- `/verification setup` et `/verification change` — mêmes commandes, sous un seul nom.

Permission requise : Gérer le serveur.

## Intents

`Guilds`, `GuildMembers` (privilégié : Server Members), `GuildMessages`, `MessageContent` (privilégié : Message Content). Partial `GuildMember`.

## Données

La configuration, les membres en cours de vérification et leurs échéances sont dans `data/verification.json`, les images dans `data/verif-images/`. Une configuration de l’ancien module (`data/verif.json`, commande `/verif`) est reprise automatiquement ; les anciens boutons déjà publiés continuent de fonctionner. Changement par rapport à la version précédente : le rôle « non vérifié » n’existe plus.
