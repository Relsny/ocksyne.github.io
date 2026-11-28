Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Tickets support

Un bouton (ou un menu) par catégorie ouvre un salon privé avec le staff. Fermeture avec confirmation, transcript HTML envoyé dans un salon, archivage ou suppression. Un seul ticket ouvert par membre.

## Mise en place

1. Intent privilégié **Message Content** activé dans le portail Discord (sinon le texte des transcripts est vide).
2. `/ticket setup salon:<identifiant du salon>` (mention ou lien acceptés) ouvre un panneau de configuration visible de vous seul, mis à jour sur place.
3. Réglez le panneau (titre, description, couleur, image, boutons ou menu), les catégories (jusqu’à 25 : emoji, nom, description), les rôles du staff, la catégorie de salons des tickets, le salon des transcripts (obligatoire), le modèle de nom (`ticket-{numero}`, `{pseudo}`, `{categorie}`) et la fermeture (suppression ou archivage, message privé, message d’accueil).
4. **Envoyer** publie le panneau **une seule fois**. Un second `/ticket setup` est refusé et renvoie vers `/ticket change`.
5. `/ticket change` rouvre le même panneau : **Mettre à jour le panneau** modifie le message sur place (il est renvoyé s’il a été supprimé).

## Commandes

- `/ticket setup salon:` : choisit le salon du panneau (Gérer le serveur).
- `/ticket change` : modifie le panneau publié (Gérer le serveur).
- `/ticket fermer` : ferme le ticket du salon, avec confirmation (auteur ou staff).
- `/ticket ajouter membre:` / `/ticket retirer membre:` : staff, dans un ticket ouvert.

Ne touche pas à `/setup` ni `/change` du module Vérification.

## Permissions du bot

Gérer les salons, Voir le salon, Envoyer des messages, Intégrer des liens, Joindre des fichiers, Voir les anciens messages.

## Intents

`Guilds`, `Message Content` (privilégié). Pas de Server Members.

## Données

`data/tickets.json` (configuration, compteur, tickets en cours) et `data/tickets-images/` (image du panneau), sur cet ordinateur. Un transcript contient au plus les 2 000 derniers messages.
