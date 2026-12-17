// Contenu du site : modifie ce fichier pour ajouter un outil ou un lien.
//
// Outil :
//   id         identifiant unique (sert d'ancre : /#lc3-mapper)
//   name       nom affiché
//   type       "app" (application) ou "m4l" (device Max for Live)
//   tagline    une phrase
//   description paragraphe(s)
//   features   liste de points
//   requires   prérequis (texte court)
//   version    version actuelle, ou null
//   download   URL du fichier ou de la page de release ; null = « Bientôt disponible »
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
      tagline: "Synchronise tes projets Ableton entre ton ordinateur et Push 3 en mode Standalone.",
      description:
        "Une application macOS qui synchronise les projets Ableton Live, la User Library et les Factory Packs entre ton ordinateur et un Ableton Push 3 en mode Standalone, via SSH.",
      features: [
        "Projets Live synchronisés dans les deux sens",
        "User Library et Factory Packs",
        "Connexion SSH directe au Push 3",
      ],
      requires: "macOS · Ableton Push 3 (Standalone)",
      version: "0.4.0",
      download: "https://github.com/ClementVidal/push-synchronizer-release/releases/latest",
      note:
        "L'application n'est pas signée par Apple. Après l'avoir copiée dans Applications, autorise-la dans le Terminal :<code>sudo xattr -rd com.apple.quarantine \"/Applications/Push Synchronizer.app\"</code>",
      links: [
        { label: "Site du projet", url: "https://push-synchronizer-website.vercel.app/" },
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
