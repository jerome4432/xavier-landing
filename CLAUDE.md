# The Hybrid Method — site

Site vitrine (one-page) pour l'offre de coaching hybride de Xavier Ladouceur.
Objectif : lien en bio Instagram, conversion vers 3 programmes.

## Contexte business

- **Offre** : abonnement 98 $/mois ou 999 $/an, coaching automatisé (aucun contact 1:1).
  Plan qui s'adapte semaine par semaine, vidéos de démonstration, guides nutrition.
- **Xavier Ladouceur** : plus jeune Québécois à avoir gravi l'Everest (8 849 m, printemps 2026,
  à 23 ans). Ironman Texas 11 h 28, marathon de Montréal 3 h 27, 5 ultramarathons,
  6 sommets +6 000 m, Aconcagua en solo avec 80 lb, 3x Kilimandjaro (36 personnes guidées),
  Ojos del Salado à 21 ans, 48 h+ dans la death zone, 1 sauvetage à la descente.
  Point de départ : 40 lb perdues, 200 lb de physique athlétique à l'année.
- **3 programmes** (pas de prix sur les cartes, le prix vit sur les landing pages) :
  1. Perte de poids / remise en forme
  2. Muscle lean / prise de masse
  3. Athlète hybride / performance complète
- **4e ICP hors de ce site** : offre premium montagne (high ticket, vente par appel).

## Règles de contenu (à respecter)

- Ne jamais présenter Xavier comme nutritionniste (titre protégé au Québec, ODNQ).
  Le contenu nutrition reste général et non clinique : repères, repas types, recettes.
- Pas de faux lien de causalité entre la perte de poids et l'Everest.
- Ne pas répéter le nom de la marque dans le corps du texte de l'ascension.
- Pas de tirets longs (— ou –) dans les livrables : utiliser deux-points, virgules ou traits d'union.
- Pas de stats médias (700 k abonnés, 150 M de vues) dans la section ascension.

## Design system

Tout est dans `assets/css/style.css`, variables en haut du fichier.

- Fond `#08090A`, surfaces `#0E1013` / `#15181C`
- Accent cyan électrique `#6FE7FF` (halo `rgba(111,231,255,.30)`)
- Texte `#F4F6F7`, secondaire `#9BA3AA`, discret `#666E76`
- Display : **Archivo 800**, `font-stretch:105%`, `letter-spacing:-.042em`, majuscules
- Texte courant : **Hanken Grotesk 300**
- Rayon standard `--r:22px`, boutons en pilule `999px`
- Grain de film léger en surimpression (`body::after`)

## Structure de la page

1. Nav (logo typographique + liens + CTA)
2. Hero : titre massif + VSL verticale (reel 9:16)
3. **L'ascension** : 4 chapitres (transformation, endurance, altitude, Everest),
   rail vertical à points, chiffres fantômes, photos 4:5, pastilles d'altitude
4. **La méthode** : 3 points + maquette de téléphone animée (arrive de la droite, tour sur elle-même)
5. **Les programmes** : 3 cartes
6. CTA final avec le prix

## Comportements JS (`assets/js/main.js`)

- Nav qui se teinte au scroll
- Révélations au scroll (`[data-r]`)
- Téléphone : `[data-spin]`, arrivée + rotation 360°
- **VSL** : autoplay muet au chargement, son au premier clic n'importe où,
  passage automatique en mini-fenêtre en haut à droite quand on scrolle au-delà,
  bouton de fermeture. **La source vidéo n'est pas encore branchée** :
  ajouter `<source src="assets/video/vsl.mp4" type="video/mp4">` dans `#vid`.

## À faire

- [ ] Brancher la vraie VSL (format reel 9:16)
- [ ] Remplacer les photos par des versions haute résolution (les actuelles viennent d'aperçus)
- [ ] Créer les 3 landing pages produits (structure ecom, prix, FAQ, checkout)
- [ ] Shooting photo hero art-dirigé (le vrai palier de qualité restant)
- [ ] Intégration Shopify : sections Liquid + app d'abonnement
