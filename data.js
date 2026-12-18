// Contenu du site : modifie ce fichier pour ajouter un outil ou un lien.
//
// Outil (les devices Max for Live, eux, sont lus dans leur README : voir `devices`) :
//   id         identifiant unique (sert d'ancre : /#lc3-mapper)
//   name       nom affiché
//   type       "app" (application) ou "m4l" (device Max for Live)
//   tagline    une phrase
//   description paragraphe(s)
//   features   liste de points (les essentiels)
//   details    sections repliables « En savoir plus » [{ title, items: [...] }] (optionnel)
//   requires   prérequis (texte court)
//   version    seulement pour un outil sans changelog (sinon la version vient du changelog)
//   download   URL du fichier ou de la page de release ; null = « Bientôt disponible »
//   note       remarque d'installation (optionnelle, HTML autorisé)
//   links      liens secondaires [{ label, url }]
//   changelog  URL lue en direct par le navigateur (optionnel) : donne la version, les notes de la
//              dernière version sur l'accueil et le changelog de la page outil. JSON au format de
//              https://www.push-synchronizer.com/changelog.json :
//              [{ version, date, summary, sections: [{ kind?, entries: [...] }] }]
//              (kind : Added, Changed, Fixed, Removed ; markdown permis : `code`, **gras**, [lien](https://…)),
//              ou d'un CHANGELOG.md de device Max for Live (URL finissant par .md :
//              `- **<version>** (date): résumé`, détails en sous-liste indentée de 2 espaces)

window.MAIIRE = {
  contactEmail: "", // ex. "contact@maiire.com" ; vide = bouton masqué

  // Liens vers les plateformes (icônes sous les boutons du hero).
  // icon = clé de icons.js ; handle = texte sous le nom.
  music: [
    { label: "YouTube", icon: "youtube", handle: "@Maiire-Music", url: "https://www.youtube.com/@Maiire-Music" },
    { label: "Spotify", icon: "spotify", handle: "MAIIRE", url: "https://open.spotify.com/artist/5bszt2vZ9TVSBvQHU7RYFr" },
    { label: "SoundCloud", icon: "soundcloud", handle: "maiire", url: "https://soundcloud.com/maiire" },
    { label: "TikTok", icon: "tiktok", handle: "@maiire_music", url: "https://www.tiktok.com/@maiire_music" },
    { label: "LANDR", icon: "landr", handle: "Network profile", url: "https://network.landr.com/users/maiire" },
    // { label: "Instagram", icon: "instagram", handle: "@...", url: "https://..." },
  ],

  // Vidéos de « Music » : lues en direct sur la chaîne YouTube (api/videos.js), les
  // `videosShown` plus récentes. La liste ci-dessous ne sert que de secours, si YouTube
  // ne répond pas : inutile de la tenir à jour.
  videosShown: 4,
  videos: [
    { id: "uahl5lalGAw", title: "Lichen" },
    { id: "Y07UB3ZcLWk", title: "Frêne" },
    { id: "Pekyv5l8XHc", title: "Contour" },
    { id: "KGjKX2vvr4w", title: "Écorce" },
  ],

  // Devices Max for Live : un dossier du dépôt max-for-live-devices par device. Tout le reste
  // (nom, textes, prérequis, liens, téléchargement, changelog) vient de son README.md sur
  // GitHub, lu en direct : il suffit d'ajouter ici le dossier d'un nouveau device.
  devices: ["lc3-mapper"],

  // Outils hors de ce dépôt, décrits ici
  tools: [
    {
      id: "push-synchronizer",
      name: "Push Synchronizer",
      type: "app",
      tagline: "Keep your Ableton Live content in sync between your Mac and a Push 3 in Standalone mode.",
      description:
        "A macOS app that keeps your projects, User Library and packs aligned between your Mac and Push 3, over your local network, with no manual file copying.",
      features: [
        "Every project gets a status: synced, out of sync (showing which side is newer), Mac only or Push only",
        "Guided sync in the direction you choose, which never deletes a sample recorded on the Push",
        "Set dependencies: missing samples, presets and packs are spotted and copied",
        "User Library compared and copied both ways",
        "Packs compared, with the list of those to install on the Push",
      ],
      details: [
        {
          title: "Projects",
          items: [
            "For each project: status, sets, files not yet on both sides",
            "For each set: status of the .als and of the files it references",
            "Samples, Backup and Readme pages",
          ],
        },
        {
          title: "Sync",
          items: [
            "The “Sync…” button opens a wizard that copies Mac → Push by default, or the other way",
            "It can first delete old backups and unused samples",
            "Transfers use rsync over SSH",
          ],
        },
        {
          title: "Connection",
          items: [
            "On first launch, a wizard creates an SSH key to paste into push.local/ssh",
            "The app connects as root only once, to authorise the key; after that everything goes through the “ableton” user",
          ],
        },
        {
          title: "And also",
          items: [
            "Rename and delete on both sides",
            "Favourite projects and tags",
            "Push info (temperature…)",
            "Automatic updates",
          ],
        },
      ],
      requirements: [
        { text: "macOS" },
        { text: "Ableton Push 3 in Standalone mode, on the same network" },
      ],
      download: "https://github.com/ClementVidal/push-synchronizer-release/releases/latest",
      links: [
        { label: "push-synchronizer.com", url: "https://push-synchronizer.com" },
        { label: "All releases", url: "https://github.com/ClementVidal/push-synchronizer-release/releases" },
      ],
      // Lu en direct sur le site de Push Synchronizer : toujours à jour.
      changelog: "https://www.push-synchronizer.com/changelog.json",
    },
  ],
};
