Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Suggestions

Les membres proposent des idées, tout le monde vote 👍 / 👎, le staff accepte, refuse ou met à l’étude avec une raison facultative. Chaque idée a un numéro (#27), un décompte de votes en direct, un fil de discussion facultatif, et peut être anonyme.

## Installation

- `/suggestions setup salon:` : choisit le salon (identifiant, mention ou lien). Un second `/suggestions setup` est refusé : utilisez `/suggestions change salon:` (les anciennes suggestions restent dans l’ancien salon et gardent leurs boutons).
- `/suggestions config` : panneau (visible de vous seul, mis à jour sur place) : pause, salon, journal staff, rôle staff, fil de discussion, anonymat (non / au choix / toujours), message privé à l’auteur, délai entre deux idées, longueur minimale, « Poster le bouton » et Vérifier.
- `/suggestions bouton salon:` : publie le bouton « 💡 Proposer une idée » (par défaut dans le salon des suggestions).

## Pour les membres

- `/suggestion texte: anonyme:` ou le bouton « Proposer une idée » (fenêtre de saisie). Délai de 60 s entre deux idées par défaut ; le staff n’est pas limité.
- 👍 / 👎 sous la suggestion : un seul vote par membre, qu’on peut changer ou retirer (recliquer sur le même bouton). Le décompte se met à jour en direct.

## Pour le staff

- Bouton « 🛠️ Staff » sous chaque suggestion (réponse visible de vous seul) : Accepter, Refuser, À l’étude, En attente (avec une raison facultative) et Supprimer. La barre change de couleur (🟡 attente, 🔵 étude, 🟢 acceptée, 🔴 refusée). Une suggestion acceptée ou refusée ferme les votes ; l’auteur reçoit la réponse en message privé.
- `/suggestions statut numero: statut: raison:` et `/suggestions info numero:` (auteur réel, votes, panneau de décision).
- Réservé à « Gérer le serveur » et au rôle staff choisi dans le panneau.

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens ; Créer des fils publics et Envoyer des messages dans les fils (fil de discussion) ; Gérer les messages et Gérer les fils (suppression d’une suggestion).

## Intents

`Guilds`. Aucun intent privilégié.

Les données sont dans `data/suggestions.json` (écriture atomique ; suggestions, votes et décisions écrits tout de suite).
