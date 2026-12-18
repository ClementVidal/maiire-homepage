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
      requires: "macOS · Ableton Push 3 in Standalone mode, on the same network",
      download: "https://github.com/ClementVidal/push-synchronizer-release/releases/latest",
      links: [
        { label: "push-synchronizer.com", url: "https://push-synchronizer.com" },
        { label: "All releases", url: "https://github.com/ClementVidal/push-synchronizer-release/releases" },
      ],
      // Lu en direct sur le site de Push Synchronizer : toujours à jour.
      changelog: "https://www.push-synchronizer.com/changelog.json",
    },
    {
      id: "lc3-mapper",
      name: "LC3 Mapper",
      type: "m4l",
      tagline: "Up to 16 knobs, each controlling up to 4 Live parameters at once.",
      description:
        "A Max for Live device (Audio Effect) that gathers your set's parameters under 2, 4, 8 or 16 knobs. Each knob drives up to 4 targets (device parameter, rack macro, volume, pan, send), each with its own Min / Max range. Audio passes through unchanged, so it can sit on any track. It works on its own, and comes into its own with a Novation Launch Control 3.",
      features: [
        "Two-click mapping: press Map, then click a parameter in Live",
        "Min / Max range per target (Min > Max inverts the direction)",
        "8 knob-value presets, recalled from the device, the LC3 or via MIDI",
        "Everything is saved with the Set: targets, ranges, names, colours, presets",
        "Knobs exposed as Live parameters, for automation and Push",
      ],
      details: [
        {
          title: "In Live",
          items: [
            "An unnamed knob takes the name of its first target (“Feedback (Echo)”)",
            "Custom names and colours, from Live's palette",
            "Knobs 1 to 16 arranged in banks for Push",
          ],
        },
        {
          title: "With the Launch Control 3",
          items: [
            "Encoders = knobs, LEDs in the knobs' colours",
            "Displays show the name and the real parameter value (1.20 kHz, -6.0 dB)",
            "8 buttons = presets (Shift + button to store)",
            "4 banks: each LC3 Mapper picks its own. Track < > moves between LC3 Mappers in the bank, Page Up / Down between banks",
            "Edit mode (Shift + Page Down): map parameters, set ranges and colour without touching the mouse",
            "Shift + Page Up: shows the current LC3 Mapper in Live",
          ],
        },
        {
          title: "In the download",
          items: [
            "A single .amxd file to drop into Live",
            "A PDF manual",
          ],
        },
      ],
      requires: "Ableton Live 12.4 · Max 9.1.4 · Novation Launch Control 3 (optional)",
      download: "https://github.com/ClementVidal/max-for-live-devices/releases/download/lc3-mapper-latest/LC3-Mapper.zip",
      links: [
        { label: "All releases", url: "https://github.com/ClementVidal/max-for-live-devices/releases" },
      ],
      // Lu en direct sur la branche main de max-for-live-devices : toujours à jour.
      changelog: "https://raw.githubusercontent.com/ClementVidal/max-for-live-devices/main/lc3-mapper/CHANGELOG.md",
    },
  ],
};
