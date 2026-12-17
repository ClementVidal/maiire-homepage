# MAIIRE — site

Site statique (HTML, CSS, JS, sans build) qui présente MAIIRE et propose ses outils en téléchargement.

Le site est en anglais : tout le texte visible (dans `data.js` et les fichiers HTML/JS) doit rester en anglais.

## Modifier le contenu

Tout le contenu éditable est dans `data.js` :

- `tools` : les outils (Push Synchronizer, devices Max for Live…). Pour en ajouter un, copie un bloc et change ses champs.
- `music` : les liens vers les plateformes (YouTube, Bandcamp, Spotify…).
- `videos` : les vidéos YouTube de la section Musique (`id` = ce qui suit `watch?v=`).
- `contactEmail` : l'adresse du bouton Contact (vide = bouton masqué).

Pour un device Max for Live, dépose le fichier `.amxd` (ou un `.zip`) dans `downloads/` et mets `download: "downloads/nom-du-fichier.zip"`. Tu peux aussi pointer vers une release GitHub.

## Pages outil

Chaque outil a sa page : `/tools/<id>` (par ex. `/tools/lc3-mapper`). Elle est générée par `tool.html` + `tool.js` à partir de `data.js` ; la réécriture d'URL est dans `vercel.json`. Ajouter un outil dans `data.js` crée aussi sa page.

## Changelogs

Chaque page outil affiche le changelog donné par le champ `changelog` de `data.js` :

- **Push Synchronizer** : lu en direct sur https://www.push-synchronizer.com/changelog.json (généré depuis `CHANGELOG.md` du dépôt `push-synchronizer`). Rien à faire : une nouvelle version y apparaît toute seule.
- **LC3 Mapper** : `changelogs/lc3-mapper.json`, traduction anglaise de `lc3-mapper/CHANGELOG.md` (dépôt `max-for-live-devices`, écrit en français). À mettre à jour à chaque nouvelle version, avec le champ `version` de `data.js`.

## Aperçu local

```bash
python3 -m http.server 8000
```

En local, la réécriture de `vercel.json` ne s'applique pas : ouvre `tool.html?id=lc3-mapper`.

## Déploiement

Le site est déployé sur Vercel (projet `maiire-homepage`) : chaque push sur la branche de production le met à jour. Aucune commande de build. Sur un autre hébergeur, il faudra reproduire la réécriture `/tools/:id` → `/tool.html`.
