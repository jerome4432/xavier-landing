# The Hybrid Method

Site one-page statique. Aucune dépendance, aucun build.

## Lancer en local

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

ou

```bash
npx serve .
```

## Structure

```
index.html
assets/
  css/style.css      design system + composants
  css/fonts.css      polices auto-hébergées
  js/main.js         nav, révélations, VSL, animations
  fonts/             Archivo + Hanken Grotesk (woff2 variables)
  img/               photos, logo
docs/                notes de projet
```

## Claude Code + Superpowers

```bash
cd hybrid-method
claude
```

Puis, dans Claude Code :

```
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
```

Redémarre Claude Code, puis vérifie avec `/help` que les skills sont chargées.

Le fichier `CLAUDE.md` est lu automatiquement à chaque session : il contient le contexte
business, les règles de contenu, le design system et la liste des tâches.
