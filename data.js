// Contenu du site : modifie ce fichier pour ajouter un outil ou un lien.
//
// Outil :
//   id         identifiant unique (sert d'ancre : /#lc3-mapper)
//   name       nom affiché
//   type       "app" (application) ou "m4l" (device Max for Live)
//   tagline    une phrase
//   description paragraphe(s)
//   features   liste de points (les essentiels)
//   details    sections repliables « En savoir plus » [{ title, items: [...] }] (optionnel)
//   requires   prérequis (texte court)
//   version    version actuelle, ou null
//   download   URL du fichier ou de la page de release ; null = « Bientôt disponible »
//   note       remarque d'installation (optionnelle, HTML autorisé)
//   links      liens secondaires [{ label, url }]

window.MAIIRE = {
  contactEmail: "", // ex. "contact@maiire.com" ; vide = bouton masqué

  music: [
    // { label: "Bandcamp", url: "https://..." },
    // { label: "Spotify", url: "https://..." },
    // { label: "SoundCloud", url: "https://..." },
    // { label: "Instagram", url: "https://..." },
  ],

  tools: [
    {
      id: "push-synchronizer",
      name: "Push Synchronizer",
      type: "app",
      tagline: "Synchronise ton contenu Ableton Live entre ton Mac et un Push 3 en mode Standalone.",
      description:
        "Une app macOS qui garde tes projets, ta User Library et tes packs alignés entre le Mac et le Push 3, par le réseau local, sans copier les fichiers à la main.",
      features: [
        "Chaque projet classé : synchronisé, désynchronisé (avec le côté le plus récent), seulement sur le Mac ou seulement sur le Push",
        "Synchronisation guidée, dans le sens choisi, qui ne supprime jamais un sample enregistré sur le Push",
        "Dépendances d'un set : samples, presets et packs manquants repérés et copiés",
        "User Library comparée et copiée dans les deux sens",
        "Packs comparés, avec la liste de ceux à installer sur le Push",
      ],
      details: [
        {
          title: "Projets",
          items: [
            "Pour chaque projet : statut, sets, fichiers pas encore des deux côtés",
            "Pour chaque set : statut du .als et des fichiers qu'il référence",
            "Pages Samples, Backup et Readme",
          ],
        },
        {
          title: "Synchronisation",
          items: [
            "Le bouton « Sync… » ouvre un assistant qui copie Mac → Push par défaut, ou dans l'autre sens",
            "Il peut d'abord supprimer les vieux backups et les samples inutilisés",
            "Les transferts passent par rsync en SSH",
          ],
        },
        {
          title: "Connexion",
          items: [
            "Au premier lancement, un assistant génère une clé SSH à coller dans push.local/ssh",
            "L'app se connecte une seule fois en root pour autoriser la clé, puis tout passe par l'utilisateur « ableton »",
          ],
        },
        {
          title: "Et aussi",
          items: [
            "Renommage et suppression des deux côtés",
            "Projets favoris et tags",
            "Infos sur le Push (température…)",
            "Mises à jour automatiques",
          ],
        },
      ],
      requires: "macOS · Ableton Push 3 en mode Standalone, sur le même réseau",
      version: "0.4.0",
      download: "https://github.com/ClementVidal/push-synchronizer-release/releases/latest",
      links: [
        { label: "push-synchronizer.com", url: "https://push-synchronizer.com" },
        { label: "Toutes les versions", url: "https://github.com/ClementVidal/push-synchronizer-release/releases" },
      ],
    },
    {
      id: "lc3-mapper",
      name: "LC3 Mapper",
      type: "m4l",
      tagline: "Assigne les contrôles du Launch Control XL 3 aux paramètres de ton set Live.",
      description:
        "Un device Max for Live pour mapper le Novation Launch Control XL 3 dans Ableton Live.",
      features: [],
      requires: "Ableton Live Suite (ou Max for Live) · Novation Launch Control XL 3",
      version: null,
      download: null,
      links: [],
    },
  ],
};
