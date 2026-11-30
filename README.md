# Course Vélo (application web)

Jeu de course cycliste, installable comme une application et utilisable hors connexion.

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | le jeu (cartes et logique intégrées) |
| `manifest.webmanifest` | description de l’application (nom, couleurs, icônes) |
| `sw.js` | service worker : mise en cache pour le mode hors connexion |
| `icons/` | icônes de l’application (192, 512, maskable, iPhone/iPad, favicon) |
| `.nojekyll` | demande à GitHub Pages de publier les fichiers tels quels |

## Publier gratuitement sur GitHub Pages

1. Créez un compte sur <https://github.com> (gratuit), puis cliquez sur **New repository**.
2. Nommez le dépôt, par exemple `course-velo`, laissez-le **Public**, puis **Create repository**.
3. Cliquez sur **uploading an existing file**, glissez **tout le contenu de ce dossier** (le dossier `icons` compris, ainsi que `.nojekyll`) et validez avec **Commit changes**.
   - Si `.nojekyll` n’apparaît pas dans votre explorateur de fichiers (fichier caché), ce n’est pas grave : le jeu fonctionne sans.
4. Ouvrez **Settings > Pages**. Dans **Build and deployment**, choisissez **Deploy from a branch**, la branche **main** et le dossier **/ (root)**, puis **Save**.
5. Après une à deux minutes, le jeu est en ligne à l’adresse `https://VOTRE-NOM.github.io/course-velo/`.

Les chemins sont relatifs : le jeu fonctionne dans un sous-dossier comme `/course-velo/` sans réglage.

## Installer l’application

- **Chrome, Edge (ordinateur, Android)** : icône d’installation dans la barre d’adresse, ou menu **Installer Course Vélo**.
- **iPhone, iPad (Safari)** : bouton Partager, puis **Sur l’écran d’accueil**.
- Une fois ouvert une première fois en ligne, le jeu fonctionne hors connexion.

## Mettre à jour le jeu

1. Remplacez `index.html` dans le dépôt (**Add file > Upload files**, même nom).
2. Au prochain lancement en ligne, la nouvelle version est chargée automatiquement. Si vous modifiez aussi les icônes ou le manifeste, changez le numéro de version dans `sw.js` (`course-velo-v1` devient `course-velo-v2`).

## Sauvegardes de parties

Les sauvegardes sont stockées dans le navigateur de l’appareil (une sauvegarde par navigateur et par adresse). Elles ne sont pas partagées entre appareils : utilisez **Menu > Sauvegarde > Télécharger une copie**, puis **Charger une partie > fichier** pour les déplacer.

## Tester en local avant de publier

Le service worker ne fonctionne pas en ouvrant `index.html` directement. Dans ce dossier :

```
python3 -m http.server 8080
```

puis ouvrez <http://localhost:8080>.
