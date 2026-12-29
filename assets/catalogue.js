/* Prix et packs : une seule liste pour toutes les pages. */
window.DCAS = {
 "discord": "sir_ocksyne",
 "libreMin": 5,
 "libreDisc": 0.25,
 "modules": {
  "antidoublons": {
   "name": "Anti-doublons",
   "price": 30,
   "page": "anti-doublons.html"
  },
  "avatars": {
   "name": "Avatars interdits",
   "price": 20,
   "page": "avatars-interdits.html"
  },
  "boutique": {
   "name": "Boutique",
   "price": 20,
   "page": "boutique.html"
  },
  "vocal": {
   "name": "Sous-titres vocaux",
   "price": 15,
   "page": "sous-titres-vocaux.html"
  },
  "economie": {
   "name": "Économie",
   "price": 12,
   "page": "economie.html"
  },
  "tickets": {
   "name": "Tickets support",
   "price": 12,
   "page": "tickets-support.html"
  },
  "antiraid": {
   "name": "Anti-spam & anti-raid",
   "price": 10,
   "page": "anti-spam-anti-raid.html"
  },
  "candid": {
   "name": "Candidatures staff",
   "price": 10,
   "page": "candidatures-staff.html"
  },
  "xp": {
   "name": "Niveaux & XP",
   "price": 10,
   "page": "niveaux-xp.html"
  },
  "stream": {
   "name": "Annonces Twitch / YouTube",
   "price": 8,
   "page": "annonces-twitch-youtube.html"
  },
  "logs": {
   "name": "Logs du serveur",
   "price": 8,
   "page": "logs-du-serveur.html"
  },
  "osu": {
   "name": "Stats osu! / jeux",
   "price": 8,
   "page": "stats-osu-jeux.html"
  },
  "invites": {
   "name": "Suivi des invitations",
   "price": 8,
   "page": "suivi-des-invitations.html"
  },
  "absences": {
   "name": "Tableau d’absences staff",
   "price": 8,
   "page": "tableau-d-absences-staff.html"
  },
  "verif": {
   "name": "Vérification anti-bot",
   "price": 8,
   "page": "verification-anti-bot.html"
  },
  "warns": {
   "name": "Avertissements",
   "price": 6,
   "page": "avertissements.html"
  },
  "giveaways": {
   "name": "Giveaways",
   "price": 6,
   "page": "giveaways.html"
  },
  "moderation": {
   "name": "Modération",
   "price": 6,
   "page": "moderation.html"
  },
  "reactroles": {
   "name": "Rôles à boutons",
   "price": 6,
   "page": "roles-a-boutons.html"
  },
  "anniv": {
   "name": "Anniversaires",
   "price": 5,
   "page": "anniversaires.html"
  },
  "bienvenue": {
   "name": "Bienvenue & départ",
   "price": 5,
   "page": "bienvenue-depart.html"
  },
  "custom": {
   "name": "Commandes personnalisées (×5)",
   "price": 5,
   "page": "commandes-personnalisees-5.html"
  },
  "embed": {
   "name": "Créateur d’embeds",
   "price": 5,
   "page": "createur-d-embeds.html"
  },
  "suggestions": {
   "name": "Suggestions",
   "price": 5,
   "page": "suggestions.html"
  },
  "staffactif": {
   "name": "Activité du staff",
   "price": 4,
   "page": "activite-du-staff.html"
  },
  "compteurs": {
   "name": "Compteurs de membres",
   "price": 4,
   "page": "compteurs-de-membres.html"
  },
  "sondages": {
   "name": "Sondages",
   "price": 4,
   "page": "sondages.html"
  },
  "boost": {
   "name": "Message de boost",
   "price": 3,
   "page": "message-de-boost.html"
  },
  "rappels": {
   "name": "Rappel personnalisé",
   "price": 3,
   "page": "rappel-personnalise.html"
  },
  "sauvegarde": {
   "name": "Sauvegarde de serveur",
   "price": 3,
   "page": "sauvegarde-de-serveur.html"
  },
  "traduction": {
   "name": "Traduction des messages",
   "price": 3,
   "page": "traduction-des-messages.html"
  },
  "autostart": {
   "name": "Démarrage automatique avec le PC",
   "price": 2,
   "page": "demarrage-automatique-avec-le-pc.html"
  },
  "voctemp": {
   "name": "Salons vocaux temporaires",
   "price": 2,
   "page": "salons-vocaux-temporaires.html"
  },
  "themeperso": {
   "name": "Thème Discord personnalisé (Vencord)",
   "price": 8,
   "solo": "theme"
  },
  "fauxbadges": {
   "name": "Faux badges de profil (thème Vencord)",
   "price": 5,
   "solo": "theme"
  },
  "badgesserveur": {
   "name": "Faux badges de serveur (thème Vencord)",
   "price": 5,
   "solo": "theme"
  },
  "srv-ultimate": {
   "name": "Serveur Ultimate (création ou rénovation)",
   "price": 99.99,
   "solo": "serveur"
  },
  "srv-premium": {
   "name": "Serveur Premium (création ou rénovation)",
   "price": 69.99,
   "solo": "serveur"
  },
  "srv-standard": {
   "name": "Serveur Standard (création ou rénovation)",
   "price": 39.99,
   "solo": "serveur"
  },
  "srv-basique": {
   "name": "Serveur Basique (création ou rénovation)",
   "price": 14.99,
   "solo": "serveur"
  }
 },
 "packs": [
  {
   "id": "essentiel",
   "name": "Pack Essentiel",
   "price": 25,
   "modules": [
    "bienvenue",
    "reactroles",
    "verif",
    "moderation",
    "sondages",
    "compteurs",
    "embed",
    "custom",
    "boost",
    "autostart"
   ]
  },
  {
   "id": "communaute",
   "name": "Pack Communauté",
   "price": 55,
   "modules": [
    "bienvenue",
    "reactroles",
    "verif",
    "moderation",
    "sondages",
    "compteurs",
    "embed",
    "custom",
    "boost",
    "autostart",
    "tickets",
    "logs",
    "warns",
    "antiraid",
    "giveaways",
    "suggestions",
    "absences",
    "invites",
    "rappels"
   ]
  },
  {
   "id": "ultime",
   "name": "Pack Ultime",
   "price": 99,
   "modules": [
    "antidoublons",
    "bienvenue",
    "reactroles",
    "verif",
    "tickets",
    "logs",
    "moderation",
    "warns",
    "antiraid",
    "avatars",
    "sondages",
    "giveaways",
    "xp",
    "economie",
    "suggestions",
    "anniv",
    "absences",
    "osu",
    "vocal",
    "stream",
    "invites",
    "candid",
    "rappels",
    "boost",
    "embed",
    "compteurs",
    "custom",
    "autostart",
    "boutique",
    "sauvegarde",
    "traduction",
    "staffactif",
    "voctemp"
   ]
  }
 ],
 "tpacks": [
  {
   "id": "streamer",
   "name": "Pack Streamer",
   "price": 20,
   "modules": [
    "stream",
    "bienvenue",
    "reactroles",
    "embed",
    "compteurs",
    "giveaways",
    "boost"
   ]
  },
  {
   "id": "gaming",
   "name": "Pack Gaming / osu!",
   "price": 22,
   "modules": [
    "osu",
    "xp",
    "giveaways",
    "sondages",
    "bienvenue",
    "reactroles"
   ]
  },
  {
   "id": "secu",
   "name": "Pack Sécurité",
   "price": 45,
   "modules": [
    "verif",
    "antiraid",
    "logs",
    "moderation",
    "warns",
    "avatars",
    "antidoublons"
   ]
  }
 ]
};
