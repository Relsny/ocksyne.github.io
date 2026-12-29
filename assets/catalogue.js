/* Prix et packs : une seule liste pour toutes les pages. */
window.DCAS = {
 "discord": "sir_ocksyne",
 "libreMin": 5,
 "libreDisc": 0.12,
 "modules": {
  "antidoublons": {
   "name": "Anti-doublons",
   "price": 30,
   "page": "bot/anti-doublons.html"
  },
  "avatars": {
   "name": "Avatars interdits",
   "price": 20,
   "page": "bot/avatars-interdits.html"
  },
  "boutique": {
   "name": "Boutique",
   "price": 20,
   "page": "bot/boutique.html"
  },
  "vocal": {
   "name": "Sous-titres vocaux",
   "price": 15,
   "page": "bot/sous-titres-vocaux.html"
  },
  "economie": {
   "name": "Économie",
   "price": 12,
   "page": "bot/economie.html"
  },
  "tickets": {
   "name": "Tickets support",
   "price": 12,
   "page": "bot/tickets-support.html"
  },
  "antiraid": {
   "name": "Anti-spam & anti-raid",
   "price": 10,
   "page": "bot/anti-spam-anti-raid.html"
  },
  "candid": {
   "name": "Candidatures staff",
   "price": 10,
   "page": "bot/candidatures-staff.html"
  },
  "xp": {
   "name": "Niveaux & XP",
   "price": 10,
   "page": "bot/niveaux-xp.html"
  },
  "stream": {
   "name": "Annonces Twitch / YouTube",
   "price": 8,
   "page": "bot/annonces-twitch-youtube.html"
  },
  "logs": {
   "name": "Logs du serveur",
   "price": 8,
   "page": "bot/logs-du-serveur.html"
  },
  "osu": {
   "name": "Stats osu! / jeux",
   "price": 8,
   "page": "bot/stats-osu-jeux.html"
  },
  "invites": {
   "name": "Suivi des invitations",
   "price": 8,
   "page": "bot/suivi-des-invitations.html"
  },
  "absences": {
   "name": "Tableau d’absences staff",
   "price": 8,
   "page": "bot/tableau-d-absences-staff.html"
  },
  "verif": {
   "name": "Vérification anti-bot",
   "price": 8,
   "page": "bot/verification-anti-bot.html"
  },
  "warns": {
   "name": "Avertissements",
   "price": 6,
   "page": "bot/avertissements.html"
  },
  "giveaways": {
   "name": "Giveaways",
   "price": 6,
   "page": "bot/giveaways.html"
  },
  "moderation": {
   "name": "Modération",
   "price": 6,
   "page": "bot/moderation.html"
  },
  "reactroles": {
   "name": "Rôles à boutons",
   "price": 6,
   "page": "bot/roles-a-boutons.html"
  },
  "anniv": {
   "name": "Anniversaires",
   "price": 5,
   "page": "bot/anniversaires.html"
  },
  "bienvenue": {
   "name": "Bienvenue & départ",
   "price": 5,
   "page": "bot/bienvenue-depart.html"
  },
  "custom": {
   "name": "Commandes personnalisées (×5)",
   "price": 5,
   "page": "bot/commandes-personnalisees-5.html"
  },
  "embed": {
   "name": "Créateur d’embeds",
   "price": 5,
   "page": "bot/createur-d-embeds.html"
  },
  "suggestions": {
   "name": "Suggestions",
   "price": 5,
   "page": "bot/suggestions.html"
  },
  "staffactif": {
   "name": "Activité du staff",
   "price": 4,
   "page": "bot/activite-du-staff.html"
  },
  "compteurs": {
   "name": "Compteurs de membres",
   "price": 4,
   "page": "bot/compteurs-de-membres.html"
  },
  "sondages": {
   "name": "Sondages",
   "price": 4,
   "page": "bot/sondages.html"
  },
  "boost": {
   "name": "Message de boost",
   "price": 3,
   "page": "bot/message-de-boost.html"
  },
  "rappels": {
   "name": "Rappel personnalisé",
   "price": 3,
   "page": "bot/rappel-personnalise.html"
  },
  "sauvegarde": {
   "name": "Sauvegarde de serveur",
   "price": 3,
   "page": "bot/sauvegarde-de-serveur.html"
  },
  "traduction": {
   "name": "Traduction des messages",
   "price": 3,
   "page": "bot/traduction-des-messages.html"
  },
  "autostart": {
   "name": "Démarrage automatique avec le PC",
   "price": 2,
   "page": "bot/demarrage-automatique-avec-le-pc.html"
  },
  "voctemp": {
   "name": "Salons vocaux temporaires",
   "price": 2,
   "page": "bot/salons-vocaux-temporaires.html"
  },
  "themeperso": {
   "name": "Thème Discord personnalisé (Vencord)",
   "price": 8,
   "solo": true,
   "page": "theme/theme-discord-personnalise.html"
  },
  "fauxbadges": {
   "name": "Faux badges de profil (thème Vencord)",
   "price": 5,
   "solo": true,
   "page": "theme/faux-badges-de-profil.html"
  },
  "badgesserveur": {
   "name": "Faux badges de serveur (thème Vencord)",
   "price": 5,
   "solo": true,
   "page": "theme/faux-badges-de-serveur.html"
  }
 },
 "packs": [
  {
   "id": "essentiel",
   "name": "Pack Essentiel",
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
   ],
   "price": 42
  },
  {
   "id": "communaute",
   "name": "Pack Communauté",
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
   ],
   "price": 100
  },
  {
   "id": "ultime",
   "name": "Pack Ultime",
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
   ],
   "price": 232
  }
 ],
 "tpacks": [
  {
   "id": "streamer",
   "name": "Pack Streamer",
   "modules": [
    "stream",
    "bienvenue",
    "reactroles",
    "embed",
    "compteurs",
    "giveaways",
    "boost"
   ],
   "price": 32
  },
  {
   "id": "gaming",
   "name": "Pack Gaming / osu!",
   "modules": [
    "osu",
    "xp",
    "giveaways",
    "sondages",
    "bienvenue",
    "reactroles"
   ],
   "price": 34
  },
  {
   "id": "secu",
   "name": "Pack Sécurité",
   "modules": [
    "verif",
    "antiraid",
    "logs",
    "moderation",
    "warns",
    "avatars",
    "antidoublons"
   ],
   "price": 77
  }
 ]
};
