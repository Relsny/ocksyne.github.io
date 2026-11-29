Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Rappel personnalisé

Chaque membre programme un rappel : dans le salon (avec sa mention) ou en message privé, une fois ou répété. Le staff peut aussi programmer un message dans un salon choisi, avec un rôle à prévenir, un titre, une couleur et une image. Les rappels sont enregistrés sur disque et survivent aux redémarrages.

Aucune installation : la commande `/rappel` est prête dès que le module est activé.

## Commandes

- `/rappel creer quand: message:` avec, en option, `lieu:` (ici ou mp), `repeter:` (quotidien, hebdo, intervalle), `nom:`, `couleur:`, et pour le staff `salon:`, `role:`, `image:`.
- `/rappel liste` : vos rappels en attente avec un bouton 🗑️ pour chacun (staff : `tous:true` pour tout le serveur).
- `/rappel supprimer id:` : supprime un rappel (le vôtre ; le staff peut supprimer n’importe lequel).
- `/rappel fuseau nom:` : votre fuseau horaire (Paris par défaut ; sans option, affiche le vôtre).

Tout est affiché à vous seul, sauf le rappel lui-même.

## Dire « quand »

| Vous écrivez | Le rappel part |
|---|---|
| `10m`, `2h`, `1j 3h`, `1h30`, `90 min`, `2 semaines` | dans cette durée |
| `demain 9h`, `après-demain 18h`, `lundi 18h30` | ce jour-là, à cette heure (sans heure : 09:00) |
| `18:00` | aujourd’hui si c’est à venir, sinon demain |
| `25/12 18:00`, `25/12/2027 18:00`, `2027-12-25 09:30` | à cette date (jour/mois sans année : la prochaine fois) |

Les heures sont comprises à l’heure de Paris par défaut (heure d’été et d’hiver comprises), ou dans le fuseau réglé avec `/rappel fuseau`. Une durée comme `2h` ne dépend pas du fuseau. Minimum 1 minute, maximum 1 an. `10` seul est refusé (précisez `10m`, `10h` ou `10j`), `18h` seul veut dire 18 heures.

## Répétition

- `quotidien` : chaque jour à la même heure locale ; `hebdo` : chaque semaine, même jour et même heure ; `intervalle` : toutes les X (la durée donnée dans `quand`, 15 minutes au minimum).
- L’heure reste la même à l’heure locale malgré le changement d’heure (09:00 reste 09:00 à Paris).

## Où et comment le rappel arrive

- `lieu:ici` (par défaut) : dans le salon, avec la mention de l’auteur. `lieu:mp` : en message privé.
- MP fermés : le rappel est posté dans le salon où il a été créé, avec la mention (et la note « MP fermés : posté ici »). Salon inaccessible : il passe en MP. Si rien n’est possible, il est signalé dans `/rappel liste`.
- Format : `⏰ **Rappel :** votre texte`, puis une ligne discrète `Message programmé • chaque vendredi à 18:00`. Avec `nom:`, `couleur:` ou `image:`, le rappel est un encadré.
- **Aucune mention de masse** : seuls l’auteur (dans un salon) et le rôle choisi par le staff sont prévenus ; `@everyone` et `@here` écrits dans le texte sont neutralisés.

## Fiabilité

- Chaque rappel est écrit sur disque avant de dire « enregistré » ; le bot vérifie toutes les 15 secondes.
- **Après un arrêt** : un rappel échu depuis moins de 24 h est envoyé au redémarrage avec « ⏱️ en retard de… ». Au-delà de 24 h, il n’est pas envoyé et apparaît dans `/rappel liste` (« Manqués pendant l’arrêt du bot »). Un rappel répété manqué n’est envoyé qu’une fois, puis reprend son rythme.
- Pas de doublon : un rappel envoyé est retiré (ou reprogrammé) tout de suite, même si le bot s’arrête juste après. Pannes passagères de Discord : nouvelle tentative toutes les 15 secondes pendant 5 minutes.
- 60 rappels au plus par passage (le reste suit 15 secondes plus tard).

## Limites

25 rappels par membre, 300 par serveur, texte de 1 000 caractères, titre de 80, programmation à un an au plus, intervalle d’au moins 15 minutes.

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens (seulement pour les encadrés). Pour prévenir un rôle non mentionnable : Mentionner @everyone, @here et tous les rôles.

## Intents

`Guilds`. Aucun intent privilégié.

Les données sont dans `data/rappels.json` (écriture atomique). L’ancien format du module (rappels de salon) est converti automatiquement au premier démarrage.
