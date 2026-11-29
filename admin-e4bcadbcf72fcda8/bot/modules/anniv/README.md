Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Anniversaires

Chaque membre enregistre son jour et son mois (l’année est facultative). Le jour J, à l’heure choisie, le bot annonce l’anniversaire dans un salon, mentionne le membre si vous le souhaitez, et peut lui donner un rôle pendant 24 heures.

## Installation

- `/anniversaires setup salon:` : choisit le salon des annonces (identifiant, mention ou lien). Un second `/anniversaires setup` est refusé : utilisez `/anniversaires change salon:`.
- `/anniversaires config` : panneau (visible de vous seul, mis à jour sur place) : pause, salon, heure et fuseau (9 h, Europe/Paris par défaut), message, rôle du jour, mention du membre, Aperçu et Vérifier.
- Message d’annonce : variables `{membre}`, `{age}`, `{role}`, `{serveur}`, `{date}`. La ligne qui contient `{age}` disparaît quand l’âge est inconnu ou privé. Taper « défaut » dans la fenêtre rétablit le message d’origine.

## Pour les membres

- `/anniversaire definir jour: mois: annee: age_prive:` : l’année est facultative (elle sert à annoncer l’âge) ; `age_prive` n’affiche jamais l’âge aux autres. Le 29 février est accepté et fêté le 28 février les années non bissextiles.
- `/anniversaire voir membre:` et `/anniversaire retirer`.
- `/anniversaires prochains` : les prochains anniversaires du serveur.

## Pour le staff

- « Gérer le serveur » règle le module et peut utiliser l’option `membre` de `/anniversaire definir` et `/anniversaire retirer` pour un autre membre.
- Le rôle du jour est donné à l’annonce et retiré 24 h plus tard, même après un redémarrage du bot.

## Fonctionnement

- Le bot vérifie chaque minute. Une annonce est faite dès que l’heure choisie est passée, une seule fois par membre et par jour : après un arrêt, le bot rattrape au redémarrage les annonces du jour sans en refaire.
- Un anniversaire d’un jour entièrement manqué n’est pas annoncé le lendemain.

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens ; Gérer les rôles (rôle du jour, facultatif : le rôle du bot doit être au-dessus).

## Intents

`Guilds`. Aucun intent privilégié.

Les données sont dans `data/anniversaires.json` (écriture atomique ; dates, annonces et rôles écrits tout de suite). L’ancien format est repris automatiquement.
