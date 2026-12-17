# MAIIRE — site

Site statique (HTML, CSS, JS, sans build) qui présente MAIIRE et propose ses outils en téléchargement.

## Modifier le contenu

Tout le contenu éditable est dans `data.js` :

- `tools` : les outils (Push Synchronizer, devices Max for Live…). Pour en ajouter un, copie un bloc et change ses champs.
- `music` : les liens vers les plateformes (Bandcamp, Spotify…).
- `contactEmail` : l'adresse du bouton Contact (vide = bouton masqué).

Pour un device Max for Live, dépose le fichier `.amxd` (ou un `.zip`) dans `downloads/` et mets `download: "downloads/nom-du-fichier.zip"`. Tu peux aussi pointer vers une release GitHub.

## Aperçu local

```bash
python3 -m http.server 8000
```

## Déploiement

Le dossier peut être déployé tel quel sur Vercel, Netlify ou GitHub Pages (aucune commande de build).
