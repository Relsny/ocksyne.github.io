Code crédité par son auteur (DCAS / sir_ocksyne) — modification interdite. Assemblage de modules achetés autorisé.

# Candidatures staff

Un panneau public avec un bouton **Postuler**, un formulaire Discord (fenêtre pop-up) en une ou plusieurs étapes, et chaque candidature publiée pour le staff avec les boutons **Accepter / Refuser / Mettre en attente**. Le candidat reçoit la décision en message privé, avec votre message si vous en écrivez un.

## Installation (2 minutes)

1. Un membre qui gère le serveur tape `/candidatures setup salon:` avec l’identifiant du salon (clic droit sur le salon, « Copier l’identifiant du salon »), sa mention ou son lien. Le panneau « Postuler » y est publié **une seule fois**.
2. Dans l’écran de réglages qui s’ouvre, cliquez sur **Révision** et donnez l’identifiant du salon où le staff reçoit les candidatures. Sans lui, personne ne peut postuler.
3. Facultatif : **Rôles** (examinateurs, rôle donné à l’acceptation), **Questions**, **Poste et texte**, **Délais et âges**, **Journal**.

`/candidatures change salon:` déplace le panneau (le nouveau est publié, l’ancien retiré). `/candidatures panneau` le republie.

## Réglages (`/candidatures config`, visibles de vous seul)

- **Ouvrir / Fermer** : fermé, le bouton du panneau est grisé et le panneau l’annonce. Les candidatures déjà reçues restent traitables.
- **Panneau** : salon du panneau public. **Révision** : salon des candidatures, par identifiant.
- **Rôles** : *examinateurs* (peuvent décider, prévenus à chaque candidature ; sans rôle, seuls ceux qui gèrent le serveur décident) et *rôle donné* au candidat accepté.
- **Questions** : une question par ligne, 15 au plus, 45 caractères chacune. Ajoutez `| court` (réponse sur une ligne) ou `| facultatif`. Une fenêtre Discord contient **5 questions** : au-delà, le formulaire se fait en 2 ou 3 étapes (bouton **Continuer**), les réponses sont gardées 30 minutes.
- **Poste et texte** : le poste (« Modérateur ») et le texte du panneau.
- **Délais et âges** : délai avant de pouvoir repostuler après un refus (7 jours par défaut, 0 = aucun), âge minimum du compte Discord, ancienneté minimum sur le serveur.
- **Fil** : un fil de discussion s’ouvre sous chaque candidature. **MP** : message privé au candidat. **Journal** : un salon où arrivent les nouvelles candidatures et les décisions.
- **Republier le panneau**, **Vérifier** (permissions, salons, rôles).

## Pour les candidats

- Un membre ne peut avoir **qu’une candidature en cours** (nouvelle ou en attente).
- Refus : nouvelle candidature possible après le délai réglé. Les conditions (âge du compte, ancienneté) et le délai sont expliqués avec une date.
- Les réponses sont limitées pour que le message du staff reste lisible : 1 000 caractères par réponse jusqu’à 3 questions, moins quand il y en a plus (253 pour 15 questions).

## Pour le staff

Chaque candidature arrive avec le compte et la date d’arrivée du membre, ses réponses, et les boutons :

- **Accepter** / **Refuser** ouvrent une fenêtre pour un message facultatif, envoyé au candidat en message privé et affiché sur la candidature. Le rôle choisi est donné automatiquement à l’acceptation (si le bot le peut : sinon vous êtes prévenu et pouvez le donner à la main). Une décision est définitive.
- **Mettre en attente** marque la candidature comme à revoir (pas de message privé).
- `/candidatures liste` : les candidatures à traiter. `/candidatures info numero:` : une candidature et ses boutons (utile si le message a été supprimé).
- Si le message d’une candidature ou le panneau est supprimé, il est **republié** (à la prochaine décision ou mise à jour, et au démarrage du bot).

## Fiabilité

Chaque candidature et chaque décision sont écrites sur disque tout de suite (écriture atomique) dans `data/candidatures.json` ; les boutons déjà publiés continuent de fonctionner après un redémarrage. Un double clic ou deux examinateurs en même temps ne créent ni doublon ni double décision. Seul le formulaire en cours de saisie (30 minutes) est perdu si le bot redémarre.

L’ancien format du module (`/candidature salon|questions|panneau`) est converti automatiquement : le salon du staff devient le salon de révision, les questions et les candidatures déjà reçues sont reprises, et les anciens boutons continuent de fonctionner. L’ancien fichier est conservé sous le nom `candidatures.json.ancien`.

## Mentions

Seul le rôle des examinateurs est prévenu, à l’arrivée d’une candidature. Aucune mention de masse n’est possible : les réponses des candidats ne notifient personne.

## Permissions du bot

Voir le salon, Envoyer des messages, Intégrer des liens (panneau, révision, journal) ; Créer des fils publics et Envoyer des messages dans les fils (fil de discussion, facultatif) ; Gérer les rôles (rôle donné, facultatif : le rôle du bot doit être placé **au-dessus** du rôle donné).

## Intents

`Guilds`. Aucun intent privilégié.
