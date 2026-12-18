# MAIIRE — site

Site statique (HTML, CSS, JS, sans build) qui présente MAIIRE et propose ses outils en téléchargement.

Le site est en anglais : tout le texte visible (dans `data.js` et les fichiers HTML/JS) doit rester en anglais.

## Modifier le contenu

Tout le contenu éditable est dans `data.js` :

- `devices` : les devices Max for Live, par nom de dossier du dépôt `max-for-live-devices` (`["lc3-mapper"]`). Tout le reste vient du `README.md` du device sur GitHub, lu en direct (voir « Devices Max for Live »). Pour un nouveau device, ajoute son dossier ici.
- `tools` : les outils hors de ce dépôt (Push Synchronizer), décrits ici. Pour en ajouter un, copie un bloc et change ses champs.
- `music` : les liens vers les plateformes (YouTube, Bandcamp, Spotify…).
- `videos` : les vidéos YouTube de la section Musique (`id` = ce qui suit `watch?v=`).
- `contactEmail` : l'adresse du bouton Contact (vide = bouton masqué).

Pour un device Max for Live, dépose le fichier `.amxd` (ou un `.zip`) dans `downloads/` et mets `download: "downloads/nom-du-fichier.zip"`. Tu peux aussi pointer vers une release GitHub.

## Pages outil

Chaque outil a sa page : `/tools/<id>` (par ex. `/tools/lc3-mapper`). Elle est générée par `tool.html` + `tool.js` à partir de `data.js` et des README des devices ; la réécriture d'URL est dans `vercel.json`. Ajouter un outil dans `data.js` crée aussi sa page.

## Devices Max for Live

Le navigateur lit le `README.md` de chaque device sur `main` (https://raw.githubusercontent.com/ClementVidal/max-for-live-devices/main/<dossier>/README.md) et en tire la carte et la page : `# Nom`, `## Summary` (sous-titre), `## Description`, `## Details` (les `###` deviennent « How it works »), `## Requirements` (étiquettes ; les `Optional:` ne sont pas affichés) et `## Links` (`Download` = bouton principal, `Manual` = lien à côté, `Changelog` = changelog de la page ; les autres ne sont pas affichés). Ces sections sont fixes et vérifiées par la CI du dépôt ; la lecture est la même que `.github/scripts/device_readme.py` (portée dans `ui.js`, `parseDeviceReadme`). Une modification du README poussée sur `main` apparaît sur le site sans redéployer.

## Changelogs

Le champ `changelog` de `data.js` est lu en direct par le navigateur : la carte de l'accueil en tire la version et les notes de la dernière version, la page outil le changelog complet. Une nouvelle release apparaît donc sur le site sans redéployer :

- **Push Synchronizer** : lu en direct sur https://www.push-synchronizer.com/changelog.json (généré depuis `CHANGELOG.md` du dépôt `push-synchronizer`). Rien à faire : une nouvelle version y apparaît toute seule.
- **LC3 Mapper** : lu en direct sur https://raw.githubusercontent.com/ClementVidal/max-for-live-devices/main/lc3-mapper/CHANGELOG.md (dépôt `max-for-live-devices`, en anglais). Rien à faire : chaque entrée poussée sur `main` y apparaît (GitHub met jusqu'à 5 minutes à rafraîchir ce fichier).

## Vidéos

La section Music affiche les dernières vidéos de la chaîne YouTube, lues en direct par `api/videos.js` (une fonction Vercel qui lit le flux de la playlist « Videos » de la chaîne, sans les Shorts). Une vidéo publiée apparaît sur le site dans la demi-heure, sans rien changer ici. `videosShown` dans `data.js` règle le nombre de vignettes ; `videos` n'est qu'une liste de secours si YouTube ne répond pas.

## Aperçu local

```bash
python3 -m http.server 8000
```

En local, la réécriture de `vercel.json` ne s'applique pas : ouvre `tool.html?id=lc3-mapper`.

## Déploiement

Le site est déployé sur Vercel (projet `maiire-homepage`) : chaque push sur la branche de production le met à jour. Aucune commande de build. Sur un autre hébergeur, il faudra reproduire la réécriture `/tools/:id` → `/tool.html`.
