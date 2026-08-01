# Commandes Claude Code

## Installation de Superpowers

```
/plugin marketplace add obra/superpowers-marketplace
/plugin install superpowers@superpowers-marketplace
```

Redemarrer Claude Code apres l'installation.

Autres plugins du meme marketplace :
- `elements-of-style@superpowers-marketplace` : qualite d'ecriture
- `superpowers-dev@superpowers-marketplace` : developpement de plugins

## Demarrage

```bash
cd hybrid-method
claude
```

## Prompts utiles pour ce projet

Landing page produit :
"Cree la landing page du programme Perte de poids dans /programmes/perte-de-poids.html.
Reprends exactement le design system de assets/css/style.css. Structure ecom orientee
conversion : hero produit, ce que tu recois, preuve, prix 98 $/mois ou 999 $/an, FAQ, CTA.
Respecte les regles de contenu du CLAUDE.md."

Brancher la VSL :
"Ajoute la source video assets/video/vsl.mp4 dans #vid et verifie que l'autoplay muet,
l'activation du son au clic et le passage en mini-fenetre fonctionnent."

Passe qualite :
"Verifie l'accessibilite : contrastes, attributs alt, navigation clavier, focus visible,
et prefers-reduced-motion pour toutes les animations."

Performance :
"Convertis les images en AVIF et WebP avec fallback, ajoute loading=lazy et les
dimensions explicites, puis mesure le poids total de la page."

Conversion Shopify :
"Transforme index.html en sections Liquid Online Store 2.0. Une section par bloc,
avec le schema pour rendre les textes et images editables dans l'editeur de theme."
