# Focus Suite — site vitrine

Site statique pur (HTML/CSS/JS vanilla) : zéro framework, zéro build, zéro script
externe, zéro tracker, aucune requête réseau hors domaine. Tout le contenu est en
français.

## Arborescence

```
site/
├── index.html          # page unique (hero, fonctionnalités, téléchargements,
│                       #  mises à jour auto, confidentialité, changelog, footer)
├── styles.css          # monde « bureau en mode focus » (voir DESIGN.md à la racine)
├── app.js              # ancres smooth scroll + bouton copier (aucun appel réseau)
├── assets/logo.svg     # logo (aussi en favicon)
├── downloads/          # artefacts déposés par le script de release (W3)
│   └── .gitkeep
├── latest.json         # manifeste de mise à jour (schéma tauri-plugin-updater v2)
├── CHANGELOG.md        # changelog publié
└── README.md           # ce fichier
```

Les deux boutons de téléchargement pointent vers des liens relatifs :
`downloads/focus-suite_latest_x64.msi` (installateur) et
`downloads/focus-suite_latest_portable.zip` (portable).

## Test en local

```bash
python3 -m http.server 8080 -d site
# puis ouvrir http://localhost:8080/
```

## Déploiement sur GitHub Pages (tâche W4)

1. Créer un dépôt public séparé, ex. `gh repo create focus-suite-site --public`.
2. Pousser le contenu de `site/` sur la branche `gh-pages` de ce dépôt.
3. Activer Pages : `gh api repos/<owner>/focus-suite-site/pages -X POST -f source[branch]=gh-pages -f source[path]=/`.
4. Le site est servi sur `https://arthurlenancker-boop.github.io/focus-suite-site/`.
5. Domaine perso plus tard : fichier `CNAME` à la racine du site (voir `CNAME.example`).
6. L'endpoint de l'updater dans `src-tauri/tauri.conf.json` pointe sur l'URL réelle
   du `latest.json` : `https://arthurlenancker-boop.github.io/focus-suite-site/latest.json`.

## Audit « zéro tracker »

```bash
grep -RnE "https?://|<script[^>]+src=\"http|@import|url\\(http|analytics|track" site/
# ne doit rien renvoyer (hors commentaires/README de déploiement)
```
