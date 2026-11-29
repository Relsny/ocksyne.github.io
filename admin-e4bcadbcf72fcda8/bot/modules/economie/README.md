Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Économie

Une monnaie propre au serveur : récompense quotidienne avec série, virements avec confirmation, boutique de rôles (permanents ou temporaires) et d’objets, inventaire, classement des plus riches.

## Commandes des membres

- `/daily` : récompense quotidienne (« 💰 Récompense quotidienne », solde et série). Une fois toutes les 20 h ; la série repart à 1 après 48 h sans récompense. Montant : base + bonus × (jours de série − 1), plafonné (par défaut 100 + 25 par jour, plafond au jour 10 : 250 au jour 7).
- `/balance membre:` : solde, rang et série (le vôtre par défaut).
- `/pay membre: montant:` : virement, avec une confirmation visible par vous seul, puis une annonce publique. Pas de virement à soi-même ni à un bot ; minimum et maximum réglables.
- `/boutique` : « 🛒 Boutique » (emoji + nom / prix) avec un menu pour acheter, après confirmation.
- `/inventaire` : objets (utilisables depuis le menu : le staff est prévenu) et rôles temporaires avec leur échéance.
- `/classement page:` : les plus riches, 10 par page ; seule la personne qui a lancé la commande change de page.

## Commandes du staff (« Gérer le serveur »)

- `/economie config` : panneau éphémère mis à jour sur place : monnaie (nom, emoji), quotidien (base, bonus par jour de série, plafond), virements (minimum, maximum), salon staff (identifiant, mention ou lien ; rôle à prévenir facultatif), boutique (25 articles au plus : ajouter, modifier, supprimer, prévenir le staff à l’achat), pause, vérification.
- `/economie donner membre: montant:`, `/economie retirer membre: montant:` (jamais sous 0), `/economie reset membre: inventaire:`, `/economie reset-serveur inventaire:` (avec confirmation).

## Articles de la boutique

- **Rôle** : donné à l’achat, permanent ou pour une durée (`7j`, `12h`, `1j 12h`, `90 min`). Un rôle temporaire est retiré automatiquement à l’échéance, même après un redémarrage du bot. Racheter un rôle temporaire actif prolonge sa durée ; un rôle déjà possédé n’est jamais racheté ; si Discord refuse, l’achat est remboursé.
- **Objet** : rangé dans l’inventaire (par exemple « Ticket giveaway »). Le membre l’utilise depuis `/inventaire` : le staff est prévenu dans le salon staff (sans salon staff, l’objet ne peut pas être utilisé).

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens ; Gérer les rôles pour la boutique de rôles (le rôle du bot doit être au-dessus des rôles vendus).

## Intents

`Guilds` seulement. Aucun intent privilégié.

## Données

Tout est dans `data/economie.json`. Chaque mouvement d’argent est écrit tout de suite (écriture atomique), les réglages dans la seconde, puis une dernière fois à l’arrêt. L’ancien format (soldes, derniers `/daily`, inventaires, boutique) est repris automatiquement.
