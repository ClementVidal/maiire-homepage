// Contenu du site : modifie ce fichier pour ajouter un outil ou un lien.
//
// Outil :
//   id         identifiant unique (sert d'ancre : /#lc3-mapper)
//   name       nom affiché
//   type       "app" (application) ou "m4l" (device Max for Live)
//   tagline    une phrase
//   description paragraphe(s)
//   features   liste de points (les essentiels)
//   details    sections repliables « En savoir plus » [{ title, items: [...] }] (optionnel)
//   requires   prérequis (texte court)
//   version    version actuelle, ou null
//   download   URL du fichier ou de la page de release ; null = « Bientôt disponible »
//   note       remarque d'installation (optionnelle, HTML autorisé)
//   links      liens secondaires [{ label, url }]

window.MAIIRE = {
  contactEmail: "", // ex. "contact@maiire.com" ; vide = bouton masqué

  // Liens vers les plateformes (affichés sous les vidéos)
  music: [
    { label: "YouTube", url: "https://www.youtube.com/@Maiire-Music" },
    // { label: "Bandcamp", url: "https://..." },
    // { label: "Spotify", url: "https://..." },
    // { label: "Instagram", url: "https://..." },
  ],

  // Vidéos YouTube affichées dans « Musique » (la plus récente en premier).
  // id = ce qui suit « watch?v= » dans l'adresse de la vidéo.
  videos: [
    { id: "uahl5lalGAw", title: "Lichen" },
    { id: "Y07UB3ZcLWk", title: "Frêne" },
    { id: "Pekyv5l8XHc", title: "Contour" },
    { id: "KGjKX2vvr4w", title: "Écorce" },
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
      tagline: "Jusqu'à 16 knobs, chacun pilote jusqu'à 4 paramètres de Live à la fois.",
      description:
        "Un device Max for Live (Audio Effect) qui regroupe les paramètres de ton set sous 2, 4, 8 ou 16 knobs. Chaque knob pilote jusqu'à 4 cibles (paramètre de device, macro de rack, volume, pan, send), chacune avec sa propre plage Min / Max. Le son traverse le device sans changement : il se pose sur n'importe quelle piste. Il fonctionne seul, et prend tout son sens avec un Novation Launch Control 3.",
      features: [
        "Mapping en deux clics : bouton Map, puis clic sur un paramètre dans Live",
        "Plage Min / Max par cible (Min > Max inverse le sens)",
        "8 presets de valeurs, rappelables depuis le device, le LC3 ou en MIDI",
        "Tout est sauvé avec le Set : cibles, plages, noms, couleurs, presets",
        "Knobs exposés comme paramètres Live, pour l'automation et Push",
      ],
      details: [
        {
          title: "Dans Live",
          items: [
            "Un knob sans nom prend celui de sa première cible (« Feedback (Echo) »)",
            "Noms et couleurs personnalisables, avec la palette de Live",
            "Knobs 1 à 16 rangés en banks pour Push",
          ],
        },
        {
          title: "Avec le Launch Control 3",
          items: [
            "Encodeurs = knobs, LEDs aux couleurs des knobs",
            "Écrans avec le nom et la vraie valeur du paramètre (1.20 kHz, -6.0 dB)",
            "8 boutons = presets (Shift + bouton pour enregistrer)",
            "4 banques : chaque LC3 Mapper choisit la sienne. Track < > passe d'un LC3 Mapper à l'autre dans la banque, Page Up / Down d'une banque à l'autre",
            "Mode édition (Shift + Page Down) : mapper des paramètres, régler les plages et la couleur sans toucher la souris",
            "Shift + Page Up : montre dans Live le LC3 Mapper en cours",
          ],
        },
        {
          title: "Dans le téléchargement",
          items: [
            "Un seul fichier .amxd à glisser dans Live",
            "Un manuel PDF (en anglais)",
          ],
        },
      ],
      requires: "Ableton Live 12.4 · Max 9.1.4 · Novation Launch Control 3 (optionnel)",
      version: null,
      download: null,
      links: [],
    },
  ],
};
