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
- **4 programmes** (aucun prix sur le site : le prix vit sur les landing pages) :
  1. **Perte de poids / remise en forme** : full body 2 à 3x/semaine, mouvements
     simples sur machines pour les débutants, cardio dominant (zone 2 + tempo),
     cardio incliné en fin de séance pour la dépense.
  2. **Prise de masse / muscle sec** (titres en français, pas d'anglicisme sur les
     cartes) : 70 % muscu, 30 % course, split push/pull/legs x2 ou upper/lower,
     séries courtes de 3 à 6 reps sur les polyarticulaires, course limitée à 1 ou
     2 sorties légères par semaine.
  3. **Athlète hybride / performance complète** : mix course et musculation,
     3 séances de muscu et 3 sorties de course par semaine, polyarticulaires en
     4 à 6 reps, priorité à la force sans prise de masse, course placée avant la
     musculation les jours combinés.
  4. **Alpiniste / haute montagne** : préparation montagne et expédition, force
     fonctionnelle sans gain de masse excessif (souvent 3 reps max sur les
     polyarticulaires), gym 4 à 5x/semaine, sortie dénivelé ou rucking le dimanche,
     progression plafonnée à 15 % par semaine.

  Ces spécificités sont la matière des versos de cartes : quatre puces par carte,
  pas plus (`.fc` a `overflow:hidden`, une cinquième serait rognée).

  **Le recto s'adresse à la personne, le verso décrit la méthode.** Chaque
  paragraphe de carte ouvre sur la situation de son profil avant de promettre
  quoi que ce soit : « Tu as déjà essayé, souvent seul », « la barre ne monte
  plus », « l'un mange toujours l'autre », « un sommet en tête et une date ».
  Ne pas retomber dans la description de produit au recto, c'est le seul endroit
  de la page où le visiteur doit se reconnaître.

- **Palier premium** (chat support 7 jours avec un coach, appel de suivi mensuel
  en visioconférence). **Pas affiché sur la page à ce jour** : le brief décrit
  l'abonnement de base comme automatisé, sans contact 1:1, et l'offre premium se
  vend par appel. Matière pour les landing pages. Avant de le mettre en page,
  trancher s'il s'agit d'un palier distinct ou de ce que reçoit tout abonné :
  les deux versions ne promettent pas la même chose à l'acheteur.
- L'offre premium montagne (high ticket, vente par appel) reste vendue par appel.
  Le 4e profil du site est la porte d'entrée vers elle, pas la vente elle-même.

## Règles de contenu (à respecter)

- Ne jamais présenter Xavier comme nutritionniste (titre protégé au Québec, ODNQ).
  Le contenu nutrition reste général et non clinique : repères, repas types, recettes.
- Pas de faux lien de causalité entre la perte de poids et l'Everest.
  **Cette règle est aujourd'hui enfreinte dans la Q&A**, à la demande : la
  réponse « Je pars de quel niveau ? » dit « il a commencé par perdre 40 lb, et
  aujourd'hui il monte l'Everest. Comme quoi, rien n'est impossible. » La copie
  a été fournie telle quelle et posée telle quelle. C'est le seul endroit du
  site où les deux faits se touchent : si la règle est rétablie, c'est là.
- **Ne rien affirmer sur le tournage des vidéos.** « Filmé de face et de profil »
  et « filmé sous deux angles » ont été retirés : c'est faux. Le site dit
  seulement que chaque mouvement est filmé, avec le tempo, les repères et les
  erreurs. Le format réel des vidéos reste à documenter avant d'en reparler.
- **Le « 200 lb de physique athlétique » ne va pas dans le chapitre 01.** Posé à
  côté de « 40 lb de trop », il se lit comme son poids de départ, ce qui est faux.
  Le seul chiffre du chapitre est les 40 lb perdues.
- Ne pas répéter le nom de la marque dans le corps du texte de l'ascension.
- Pas de tirets longs (— ou –) dans les livrables : utiliser deux-points, virgules ou traits d'union.
- Pas de stats médias (700 k abonnés, 150 M de vues) dans la section ascension.
- Vérifier qu'une même formule ne revient pas d'un bloc à l'autre. Le hero,
  le chapeau de l'ascension et le chapitre 01 se suivent à la lecture :
  ils ont déjà eu trois fois « un gars ordinaire » et deux fois « a bâti un système ».

## Design system

Thème clair, épuré, haut de gamme. Tout est dans `assets/css/style.css`,
variables en haut du fichier. Pas de dégradé sur le fond de section (`.prod` est
en `#F4F6F8` uni). **Un grain existe désormais** : `body::after`, SVG feTurbulence
en surimpression fixe à 3,8 %, ajouté à la demande contre la règle d'origine.

- Fond `#FFFFFF`, surfaces `#F7F8F9` / `#EFF1F3` / `#E4E7EA`
- Texte `#0B0D0F`, secondaire `#5C636B`, discret `#8B929A`
- **Un seul bleu ciel d'accent**, décliné en trois valeurs de la même teinte :
  `--acc:#1B6CF0`, `--acc-d:#1557C8` (survol), `--acc-soft:rgba(27,108,240,.10)` (aplats).
  Il sert partout : mots accentués des titres, boutons pleins en blanc dessus,
  pastilles, UI du téléphone.
  `#1B6CF0` donne 4,72:1 sur blanc, dans les deux sens : passe AA.
  Ne pas remonter vers un bleu plus clair sans revérifier : `#0284C7` tombe déjà à 4,1
  et le cyan d'origine `#6FE7FF` est inutilisable en thème clair (1,4:1).
  L'ancien `#0378C8` (4,64:1) a été remplacé à la demande.
- **Le bleu ne sert qu'à deux choses** : le mot accentué des titres et le bouton
  primaire. Pas de halo bleu sous les boutons (remplacé par une ombre neutre),
  pas de numéro de carte en bleu (gris `--mut`), bascule de langue en version
  fantôme, texte bleu sur blanc translucide flouté plutôt que pilule pleine.
- **Chiffres** : un seul chiffre en bleu par chapitre de l'ascension, celui qui porte
  le propos (`.st b.key`). Tous les autres restent en encre, la taille suffit à les
  mettre en valeur. Ne pas colorer les chiffres dans le corps du texte.
- **Typographie** : deux familles, chargées depuis Google Fonts par un `<link>`
  dans le `<head>` (avec `preconnect` vers `fonts.googleapis.com` et
  `fonts.gstatic.com`).
  - `--font-display: 'Inter', sans-serif` : **titres en 800**, majuscules sur les
    gros titres, **texte courant en 400**. Elle porte la quasi-totalité de la page,
    y compris les boutons, les cartes et l'UI du téléphone.
  - `--font-mono: 'Chivo Mono', monospace` : réservée aux accents techniques.
    **Chivo Mono et pas Space Mono, pour une seule raison :** le zéro de Space
    Mono porte un point central et cette fonte n'a aucune variante pour
    l'enlever, ses seules fonctions OpenType étant `ccmp`, `dnom`, `frac`,
    `numr`. Aucun CSS ne peut retirer ce point. En changer était le seul moyen.
    Chasse 0,600 em contre 0,612, hauteur d'œil quasi identique, donc la
    substitution ne déplace pas la mise en page.
    **Toute mono de remplacement doit être vérifiée sur ce point** : la plupart
    marquent leur zéro d'un point ou d'une barre, c'est leur usage d'origine.
    Sur Google Fonts, seules Chivo Mono, Azeret Mono et Courier Prime ont un
    zéro nu. Azeret Mono est plus typée mais 6 % plus large et 10 % plus haute
    d'œil, elle demanderait de revérifier les surtitres les plus longs.
    **Exactement six règles**, à ne pas étendre sans décision :
    `.hero .kick` (« THE »), `.hero .by` (ligne de signature),
    `.asc .st b` et `.asc .st>div>span` (valeurs et libellés de stats),
    `.asc .alt b` et `.asc .alt span` (pastilles de stats sur les photos).
  - Une règle `h1,h2,h3,h4,h5,h6` à faible spécificité pose la display sur tous
    les titres. Les règles nommées (`.card h3`, `.feat h4`) gardent la main sur
    le poids et la taille.
  - **Space Mono n'existe qu'en 400 et 700.** Écrire les poids explicitement :
    un `font-weight:600` déclaré serait résolu en 700 par le navigateur sans
    rien signaler. Toutes les règles mono sont en 700, sauf `.hero .by` en 400
    dont seul le `<b>` du nom monte à 700.
  - **Pas de `tabular-nums` ni de crénage négatif sur les éléments mono.** Une
    monospace a déjà des chiffres de même chasse, et un crénage négatif défait
    la grille qui est justement la raison de l'employer sur des nombres.
  - Deux éléments sont volontairement restés sur Inter alors qu'ils ressemblent
    aux rôles mono : `.card .r` (sous-titre de carte, qui se lit comme un
    surtitre) et `.ui .sum` (bloc de stats de l'app du téléphone). Ils ne
    figuraient pas dans la commande, et l'UI du téléphone est un objet à part.
  - Le montage auto-hébergé d'origine (Cabinet Grotesk, Satoshi, Clash Display)
    est conservé commenté dans `assets/css/fonts.css`, qui n'est plus chargé.
    Les `.woff2` sont toujours dans `assets/fonts/`. C'est le chemin de retour.
  - Si on y revient : **`format('woff2')`, jamais `format('woff2-variations')`.**
    Une chaîne de format non reconnue fait écarter la source entière et la fonte
    retombe silencieusement sur `system-ui`, sans erreur en console.
- **Pas de cache-busting automatique.** Les liens vers `fonts.css`, `style.css` et
  `main.js` portent un `?v=N` à incrémenter à la main quand un changement doit
  arriver chez quelqu'un qui a déjà visité la page. Sans ça, une modification de
  CSS peut rester invisible pendant des jours.
- Rayon standard `--r:20px`, boutons en pilule `999px`
- Ombres douces et courtes (`--sh1` à `--sh3`), jamais de halo coloré
- **Largeur verrouillée** : `overflow-x:clip` sur `html` et `body`. Le téléphone
  attend son entrée à plusieurs centaines de pixels hors cadre et un élément en
  `visibility:hidden` occupe toujours sa place : sans ce verrou la page part en
  glissade latérale sur mobile. `clip` et pas `hidden` : `hidden` crée un conteneur
  de défilement (il casse `position:sticky` et il est ignoré par Safari iOS quand
  il n'est posé que sur `body`). Repli en `hidden` via `@supports not`.

## Structure de la page

0. **Bascule de langue `FR / EN`, dans la ligne de credits du hero.** Elle n'a
   plus de barre a elle : celle-ci volait environ 80 px avant que la page
   commence. « by Xavier Ladouceur » a gauche, « FR / EN » a droite, **meme
   ligne de base**, hairline pleine largeur au-dessus.
   Mono 12 px, interlettrage .12em, langue active en **noir** et non en bleu,
   inactive en gris, separateur « / » en gris clair. Ni pilule, ni fond, ni
   sticky, ni fixed.
   **La meme hauteur de ligne des deux cotes n'est pas cosmetique** : la
   signature etait en `line-height:1.6` et les boutons en `normal`, ce qui
   decalait les lignes de base de 3,2 px malgre `align-items:baseline`.
   La zone de tap de 45 px vient d'un `::after` en absolu (`inset:-13px -10px`),
   qui ne deplace pas la ligne de base.
1. **Hero.** Pas de paragraphe descriptif. L'ordre est : titre, accroche
   Everest, ligne de donnees, ligne de credits, boutons.

   **`HYBRID` est en bleu**, `METHOD` en encre. Le titre etait passe tout noir,
   puis remis en bleu a la demande : c'est le mot accentue du titre, meme
   grammaire que les autres sections.

   **`sommet de l'Everest` est mis en evidence par la GRAISSE, pas par une
   couleur.** Le bleu reste au titre et au bouton ; colorer du corps de texte
   ferait un troisieme emploi et redonnerait un signal a rien.

   **Plus aucun filet dans le hero.** Ni au-dessus de la signature, ni avant le
   CTA. Le seul trait restant est le souligne du lien « Voir la methode ».

   **La signature est posee juste sous `METHOD` et reprend EXACTEMENT le
   traitement du `THE` au-dessus** : Chivo Mono 11 px, interlettrage .34em,
   capitales, gris `--mut`. Verifie par comparaison des styles calcules, les
   quatre proprietes sont identiques. La bascule FR/EN reste a sa droite sur la
   meme ligne.

   **La ligne de donnees `8 849 M · MAI 2026` a ete retiree** apres avoir ete
   ajoutee : altitude et date en trop.

   **L'Everest est l'accroche, plus une legende.** Inter 20 px, poids 500,
   30ch : premiere phrase en encre, c'est le fait ; seconde en gris, elle fait
   le pont vers le bouton et ne doit pas peser autant. Le filet de 22 px et le
   traitement mono capitales ont ete supprimes. **Une seule mention de
   l'Everest dans tout le hero** : ne pas en remettre dans un surtitre.
   Sous elle, une seule donnee en mono 11 px gris : « 8 849 M · MAI 2026 ».
   **La date est mai 2026, pas 2025** : le brief situe l'ascension au printemps
   2026.
   A 375 px l'accroche passe sur quatre lignes a 20 px : elle descend a **19 px
   sous 390 px de fenetre**, conformement a la regle « reduire le corps avant de
   toucher au texte ». Trois lignes aux trois largeurs.

   **La photo est le FOND du hero**, pas une bande sous le texte : un `<img>`
   plein cadre en `z-index:-2`, derriere le contenu. Un `<img>` et non un
   `background-image` : il compte comme LCP et accepte `fetchpriority="high"`.
   `filter:saturate(.92)` pour que le bleu du bouton reste le seul element
   vraiment sature de l'ecran.

   **DEUX COUCHES DE LA MEME PHOTO, une seule requete reseau.** Le recadrage en
   `cover` etait le probleme de fond : sur un viewport haut il zoome et sacrifie
   soit le sujet, soit la crete.
   - `.hfond` en `z-index:-3` : `cover`, `center top`, `blur(22px) saturate(.9)`,
     `scale(1.12)`. Elle n'a aucune lisibilite a porter, elle existe pour que la
     photo soit PRESENTE derriere le titre, sans bord franc. **Le `scale` n'est
     pas decoratif** : sans lui le flou laisse des bords transparents sur les
     quatre cotes.
   - `.hbg` en `z-index:-2` : **aucun `object-fit`, aucun recadrage**, collee en
     bas, `width:100%`, `height:auto`. Son bord haut se fond dans la couche
     floue par `mask-image` sur 130 px. `scale(1.08)` avec
     `transform-origin:bottom center`, jamais plus.
   Les deux `<img>` pointent la meme source : **une seule requete photo**,
   verifie a 375, 390, 430, 390x900 et 1440x900.

   **LA CIBLE DE COMPOSITION N'EST PAS ATTEIGNABLE AVEC CETTE PHOTO.**
   Demontre par recherche exhaustive sur tous les recadrages possibles
   (x0, largeur, ciel ajoute) : **zero solution** ou les trois cibles coexistent.
   La raison est dans l'image : **la crete est PLUS BASSE que la tete** et a sa
   droite. Remonter la tete vers 62-70 % pousse mecaniquement la crete sous le
   pli, les deux sont anti-correlees.
   - Fichier paysage d'origine, pleine largeur : couche de 246 px, **tete a
     85 %**, crete a y=847 pour un pli a 844. Rendu : un grand flou et une
     bande nette presque entierement sous le pli.
   - Etat retenu, tirage vertical en source : **tete a 71-75 %** selon la
     largeur, crete visible en bas a droite, aucune ligne de texte sur le
     visage. Deux cibles sur trois.
   **La suite appartient a la photo, pas au CSS** : il faut un tirage vertical
   ou Xavier est plus petit dans le cadre et ou la crete passe AU-DESSUS de sa
   tete, pas en dessous.

   **Le depassement du hero est passe de 140 px a 40 px** : il poussait toute la
   couche nette vers le bas et Xavier n'apparaissait que par la tete.

   **ART DIRECTION : deux fichiers, pas un seul recadre par CSS.**
   `<picture>` sert `hero-summit-mob.jpg` (4:5, 1504x1880) sous 768 px et
   `hero-summit.jpg` (paysage) au-dessus, chacun avec son propre
   `object-position` : **6 % 50 % en mobile, 40 % 50 % au-dessus**.

   **Pourquoi un second fichier etait obligatoire, et pas un reglage.** Avec
   `object-fit:cover`, la largeur de source visible vaut
   `largeurBoite x (hauteurSource / hauteurBoite)`. Sur un hero de 390 x 1048 et
   une source de 1400 px de haut, cela fait **521 px**. Xavier mesure **600 px**
   de large dans la source (x 21 a 46 %, y 41 a 100 %, coordonnees relevees sur
   grille). Il ne pouvait donc **pas** tenir entier, quel que soit
   l'`object-position` : la seule variable restante est la hauteur du fichier.

   **Le fichier mobile contient une extension de ciel de 480 px**, generee par
   extrapolation lineaire amortie des lignes 0 et 150, lissee puis fondue sur
   90 px a la jonction. Elle porte la hauteur a 1880 px, donc la fenetre a
   700 px, et Xavier tient avec 100 px de marge. Cette zone vit sous la partie
   la plus opaque du voile, on ne la voit jamais.
   **Premiere version rejetee** : l'extrapolation colonne par colonne amplifiait
   le bruit du ciel en **stries verticales** visibles. Il faut lisser les lignes
   de reference horizontalement avant d'extrapoler.
   Le script de generation est dans le dossier de travail de la session ; si les
   photos changent, il faut le rejouer, pas recadrer en CSS.

   **Le voile HORIZONTAL a ete supprime, pas reduit.** Mesure faite dans les
   trois etats (`.5/62 %`, `.4/45 %`, absent). Le voile vertical est recale sur
   la composition a deux couches : opaque jusqu'a 30 %, transparent a 62 %.
   Contraste du texte encre remesure apres ce recalage, sur les cinq formats :
   **7,90:1 au pire** (430 x 844), toujours au-dessus des 7:1. Il ne pouvait
   donc que laver le sujet. Ne pas le remettre sans remesurer.

   **`isolation:isolate` sur `.hero` n'est pas decoratif.** Sans contexte
   d'empilement, un enfant en z-index negatif passe **derriere le fond du
   parent**, donc derriere la couleur de placeholder, et l'image disparait.

   **`inset:-32px 0` et non `inset:0`.** La parallaxe de 26 px translate
   l'image ; sur une boite exactement a `inset:0` elle decouvrirait un bord,
   ce que la consigne interdit justement. Le rab de 32 px de chaque cote reste
   superieur a la course.

   **Le blanc du hero est produit par le VOILE**, il n'y a plus de fond blanc
   uni : `.voile` en `z-index:-1`, degrade vertical `#FBFCFD` vers transparent a
   74 %, plus un degrade horizontal leger qui protege la colonne de texte si le
   ciel remonte. Le placeholder sous l'image est `#82918A`, la teinte moyenne
   mesuree de la photo, pour eviter le flash blanc puis le pop.

   **`.hero::after` fait le raccord avec la section suivante**, 140 px de fondu
   vers `--bg`. Il vit **entierement sous le pli**, donc il n'eclaircit rien de
   ce qu'on voit a l'arret.

   **Contraste mesure**, pixel par pixel sous chaque ligne de texte, en
   masquant le texte pour lire le fond reel :
   - **texte encre : 12,3:1 au pire** (390 px, le lien « Voir la methode »),
     tres au-dessus des 7:1 demandes ;
   - gris `--mut` a 2,95:1 et `--ink2` a 4,7:1. **Ce n'est pas la photo** : le
     fond mesure sous ces lignes est le blanc du voile. Sur blanc pur ces gris
     donnaient deja 3,18:1 et 4,9:1, le voile a coute environ 7 %. C'est un
     choix de palette anterieur, pas une regression.

   **Le sujet apparait SOUS le lien « Voir la methode », jamais derriere.**
   Verifie a 375, 390 et 430 px : le texte finit a 459-479 px, sa tete arrive
   vers 555 px.

   **Le hero fait `100svh + 140px`, le bas du socle tombe SOUS le pli.** Verifie a 375, 390 et 430 px. La coupe remplace l'indicateur de defilement, il n'y en a aucun.

   **La VSL a ete SORTIE du hero.** Son rectangle couvrait la moitie droite de
   la photo, pile sur la ligne de crete, ce qui est exactement ce qui empechait
   l'image de dire « Everest ». Le balisage a ete retire de `<header>` ; les
   regles `.vsl`, `.vsl.pip` et le module JS restent en place, un simple collage
   suffit a la remettre ailleurs. **La VSL n'a plus de place dans la page** :
   c'est a arbitrer quand la vraie video existera.

   **`width:100%` sur `.hero>.wrap` n'est pas decoratif.** `.hero` est un
   conteneur flex en colonne, donc `.wrap` y est un element flex, et son
   `margin:0 auto` sur l'axe transversal **empeche l'etirement** : il se
   retrecit a la largeur de son contenu. Sans cette ligne le bloc texte tombait
   a 517 px au lieu de 1240 et se centrait sur desktop.

   **Le `THE` est sur sa propre ligne au-dessus de `HYBRID`**, mono 11 px, .34em,
   gris. Pose sur la ligne de base il flottait a gauche de `METHOD` comme un mot
   perdu. Titre en `clamp(52px,15.5vw,78px)`, `line-height:.88`,
   `letter-spacing:-.035em`, entierement noir.

   **Le bleu ne subsiste QUE sur le bouton primaire.** Verifie : aucun texte
   bleu dans le hero, un seul fond bleu. La langue active est noire, la pastille
   du bouton son de la VSL etait le dernier bleu residuel.

   **Deux boutons empiles, alignes a gauche, 20 px d'ecart.** Un seul plein ;
   « Voir la methode » est un lien souligne d'une hairline.

   **Revelation a l'ouverture** : titre, accroche, donnee, credits, boutons,
   80 ms d'ecart, `translateY(18px)`, 700 ms. Declaree **uniquement sur
   `.hero.ready`**, posee au second `requestAnimationFrame` : au montage le hero
   n'a aucune transition (verifie : `transition-duration` a 0s), et c'est
   l'arrivee de la classe qui declenche la cascade. Neutralisee en
   `prefers-reduced-motion`, parallaxe comprise.

   La photo porte `width`, `height` et `fetchpriority="high"`. Rab de 64 px pour
   26 px de parallaxe : **toujours garder le rab superieur a la course**.

1bis. **TRANSITION DU HERO : VOLET INVERSE.** Le hero est enveloppe dans
   `.heropiste`, 190svh, et passe en `position:sticky; top:0; height:100svh;
   overflow:hidden`. Il colle donc pendant **90svh**, et c'est la course du
   volet. Un panneau clair `.hvolet` en `inset:0` est revele du bas vers le haut
   par `clip-path`, de `inset(100% 0 0 0)` a `inset(0)`, **entre 18 % et 68 %**
   de la progression, courbe `t<.5 ? 4t³ : 1-(-2t+2)³/2`. Pendant ce temps la
   photo derive de 0 a -8 % et grandit de 1 a 1,06, et `.hombre` monte a 20 %.
   Aucun `mask-image`, aucun degrade : **c'est le bord du panneau qui avance,
   jamais celui de l'image.**

   **LES DEUX VOLETS SONT CHAINES, et c'est la seule construction qui tienne.**
   Le volet clair est **plein cadre** (`inset:0`) et `.asc` remonte
   d'**exactement 100svh** en passant **AU-DESSUS** de la piste du hero : la
   scene photo est donc superposee au hero colle, et la premiere photo monte
   par-dessus le volet clair dans le meme geste.
   `.asc` **et** `.ascscene` sont en `background:transparent` : sans ca, la
   partie non encore revelee de la scene recouvrirait le volet en aplat gris.

   Trois contraintes que rien d'autre ne satisfait ensemble :
   - **le hero doit disparaitre entierement** a la fin du volet, donc le volet
     doit etre plein cadre. Un volet a la hauteur de son contenu laissait le
     hero visible au-dessus de lui, etat permanent qui se lit comme un blocage.
   - **on ne doit jamais voir d'ecran gris**, donc la photo doit arriver tout de
     suite apres. Sans chainage elle monte pendant la sortie du hero, avec
     jusqu'a **366 px de gris nu** mesures entre le bas du volet et le haut de
     la photo.
   - **le chapitre 1 doit avoir tout son creneau**. Avec un volet qui sort par
     dessus la scene, il en recouvrait le haut pendant 543 px, soit 80 % du
     creneau : la tete du sujet etait cachee presque tout du long.

   **`pre` n'est plus l'entree de la piste dans le viewport, il est CHAINE sur
   le volet du hero.** `COURSE_PRE` vaut 45 % du maintien du hero, c'est-a-dire
   la course qui reste apres la fin du volet (revele de 30 a 55 %), et
   `pre = 1 - (gy - scrollY) / COURSE_PRE`. Sans ce recalage la photo
   apparaitrait par-dessus le hero des le premier pixel de defilement.
   `COURSE_PRE` est relu dans `mesurer()` : il depend de la hauteur de
   `.heropiste`, **si elle change il suit tout seul**.

   **TROIS TEMPS sur une piste de 200svh**, soit 844 px de course a 390 :
   - **30 a 42,5 %** le volet monte. En pourcentage c'est plus court qu'avant,
     mais la course ayant double, la **vitesse en pixels est inchangee** :
     l'etat intermediaire moitie hero moitie panneau tient toujours en **78 a
     84 px**, 9 a 10 % d'un ecran.
   - **42,5 a 60 %** rien ne bouge, le titre de section est seul a l'ecran :
     **282 a 330 px** de temps d'arret.
   - **60 a 100 %** la photo du chapitre 1 monte par-dessus.

   **Ce temps d'arret est le reglage important, pas la duree du volet.** Dans la
   version precedente la photo commencait a monter a l'instant meme ou le volet
   finissait : le titre n'avait **aucun** temps d'arret et se faisait recouvrir
   aussitot. Ralentir seul n'y aurait rien change, les phases etant
   proportionnelles. Titre lisible sans photo dessus, mesure : **366 a 426 px**,
   45 % d'une hauteur d'ecran, contre environ 115 px avant.

   **La phase du volet et `COURSE_PRE` sont les deux moities d'un meme
   reglage** : `COURSE_PRE` vaut 40 % du maintien, ce qui fait demarrer la photo
   a 60 %. Si l'une bouge, l'autre doit suivre, sinon la photo recouvre le titre
   ou laisse un trou.

   Verifie : a 42,5 %, 55 %, 80 % et 100 % de la progression, **zero pixel du
   hero visible** aux trois largeurs.

   **CONTENU DE LA MICRO-SECTION** : kicker « LE PARCOURS », titre, puis un
   paragraphe. Rien d'autre.
   - paragraphe `.ascsub` : 17 px, `line-height:1.5`, `--ink2`, `max-width:36ch`,
     **24 px sous le titre**. **Son « y » renvoie a « au toit du monde » : il ne
     doit jamais etre eloigne du titre ni affiche seul.**
   - une ligne d'annees « 2019 → 2026 » en mono a ete posee sous le paragraphe
     puis **retiree** : elle n'a plus sa place ici. La famille mono reste donc a
     sept regles.

   **LE BLOC DE TEXTE ARRIVE EN UN SEUL MORCEAU, apres le rideau, et ce n'est
   pas cosmetique.** Le rideau monte par le bas : il decouvre donc les annees,
   puis le paragraphe, puis le titre. **Le paragraphe etait affiche seul**,
   mesure. `.hvolet .wrap` est donc masque pendant toute la montee et parait
   d'un coup entre 42,5 et 50 % de la course (`--hvtx`, plus 14 px de montee).
   Conditionne a `.heropiste.ready`, posee par le JS : sans script le texte
   reste visible, **aucun etat par defaut invisible**.
   Verifie au balayage, tous les 8 px de scroll, aux quatre formats : **zero
   image ou le paragraphe est visible sans son titre**.

   **Hauteur de la micro-section : 47 a 52 % de l'ecran**, sous la limite de
   60 %, corps a 17 px partout. Une reduction a 16 px sous 390 px a existe le
   temps ou une ligne d'annees s'ajoutait sous le paragraphe et poussait le bloc
   a 61 % : elle est tombee avec elle.

   **LE VOLET PORTE LE TITRE DE SECTION, IL NE LE DUPLIQUE PAS.** La
   micro-section `.ascintro` a ete SUPPRIMEE du flux : son contenu vit
   maintenant dans `.hvolet`. La commande demandait deux exemplaires, le volet
   puis la vraie section en dessous, pour que le raccord soit invisible. **La
   geometrie l'interdit**, et le calcul est court :
   - le hero colle sur 100svh, donc la vraie section n'arrive au haut de l'ecran
     que **100svh apres le decollage** : on verrait le titre partir par le haut,
     puis revenir. Duplication visible.
   - la remonter de `-100svh` (le motif utilise par `.prod`) la fait au
     contraire entrer par le bas **des le debut du maintien** : elle est visible
     a partir de `scrollY > haut - 84px`, mesure a l'ecran. Elle recouvrait le
     bas du hero pendant toute la montee du volet.
   - pour qu'elle reste cachee jusqu'a la fin du volet il faudrait un maintien
     `H` tel que `0,68 H <= H - 844`, soit **H >= 312svh**, donc une piste de
     412svh de defilement mort.
   Un seul exemplaire est la seule sortie. Le volet joue exactement le role de
   l'ancienne micro-section : plus aucune image ne touche une autre image.

2. **Le parcours** (`#asc`) : quatre chapitres, une scene collante, tout
   pilote au scroll. **Le hero est une section a part et ne doit pas etre
   touche.**

   **MICRO-SECTION DE TITRE**, entre le hero et la scene photo. Fond gris froid
   de la page, hauteur dictee par le contenu, `padding:88px 0 76px`. Kicker
   « LE PARCOURS » en mono avec une hairline pleine largeur dessous, puis le
   titre : « DU PREMIER KILOMETRE » en encre, « AU TOIT DU MONDE » en accent.
   Rien d'autre.
   **Elle resout la coupe a l'entree** : plus aucune image ne touche une autre
   image, c'est elle qui fait le pont. Le titre de section a donc quitte la
   premiere photo, qui n'affiche plus que le titre de son chapitre.
   Mesuree a **35 a 39 % de la hauteur d'ecran** sur 375x812, 390x844, 430x932
   et 430x844. **Le titre est en `7.8vw` et non `8.4vw`** : a 8,4 elle atteignait
   40,2 % sur un 430x844, au-dessus de la limite. Les paddings etant chiffres
   dans la commande, c'est le titre qui a cede.

   **Le fond de la section ET de la scene est le GRIS de la page, pas le noir.**
   C'est lui qu'on voit sous la premiere photo pendant qu'elle monte. Avec du
   noir on verrait un panneau sombre avant la photo.

   **L'ouverture est liee a l'ENTREE de la piste dans le viewport, pas a son
   collage.** Sur le collage, la photo ne commencait a monter qu'une fois la
   piste en haut de l'ecran : on voyait un ecran entier de gris vide sous le
   titre. La progression `pre` vaut 0 quand le haut de la piste touche le bas du
   viewport et 1 quand il touche le haut.
   **Le degrade sombre du texte suit la meme progression** : seul, il dessinait
   un panneau sombre sur le gris de la micro-section.

   **La fusion hero + parcours a ete essayee puis ANNULEE.** Pour supprimer la
   ligne de coupe entre la photo du hero et la premiere photo du parcours, il
   faut qu'elles soient deux couches de la meme scene collante : deux elements
   dans deux sections differentes ne peuvent pas se raccorder sans couture,
   aucun cadrage ne resout ca. Cette fusion a ete construite, elle marchait,
   **et elle a ete rejetee** : elle changeait le comportement du scroll des le
   hero. **La coupe a l'entree de la section est donc assumee.** Ne pas
   retenter la fusion sans accord explicite.

   **`object-position` par photo, et sa composante VERTICALE est inerte sur
   mobile.** Les quatre sources font 1400 x 1750 (4:5) : dans une boite de
   390 x 844, `cover` met l'echelle a `max(390/1400, 844/1750) = 0.4823`, donc
   **toute la hauteur est visible et seul l'horizontal est rogne**. Le `18 %`
   de la photo 1 ne sert donc qu'au desktop, ou la boite devient plus large que
   haute et ou le rognage bascule sur la verticale. Valeurs en place :
   `center 18%`, `50% 30%`, `46% 34%`, `62% 30%`.
   **Si une tete parait coupee, verifier d'abord ce qui la recouvre** : le cas
   rencontre n'etait pas un cadrage mais le volet du hero qui sortait par-dessus
   la scene.

   **LA SORTIE N'EST PAS DIVISIBLE, et c'est ce qui fixe la longueur de la
   piste.** `.prod` remonte sur **exactement une hauteur d'ecran** : son
   `margin-top:-100svh` est impose par le fait qu'elle doit atteindre le haut de
   l'ecran pile quand la scene se decolle. La sortie prend donc 100svh quoi
   qu'il arrive.
   Les cinq creneaux ne sont donc **plus egaux** : les quatre chapitres se
   partagent `course - 100svh`, la sortie prend le dernier ecran.
   `partSortie = vh / course`, **et surtout pas `vh / gh`** : `P` est normalise
   sur la course (`gh - vh`), pas sur la hauteur de piste. Avec `gh` au
   denominateur les bornes de creneau tombent a cote et le dernier chapitre
   demarre trop tard, ce qui a ete mesure.

   **Piste a 650svh.** Course 550svh, dont 100 pour la sortie et 450 pour les
   quatre chapitres, soit **112,5svh chacun**. Maintien lisible par chapitre
   536 a 615 px selon la largeur, transition 357 a 410 px, creneau complet
   110 % d'un ecran. Document a 10 667 px a 390.

   **Historique du reglage, pour ne pas refaire le trajet** : 80svh par chapitre
   a l'origine, descendu a 37,5 (piste 350svh) sur une demande de raccourcir,
   **ce qui allait dans le mauvais sens** : la demande de fond etait de
   ralentir. Remonte a 112,5 (piste 650svh), meme amplitude que le
   raccourcissement mais signe oppose.
   **Plancher a connaitre : sous 350svh de piste la sortie mange plus d'un
   creneau**, `.prod` commence a remonter des le chapitre 3 et recouvre
   entierement le chapitre 4. Mesure.

   **Structure** : `.ascpiste` de 650svh, `.ascscene` collante de 100svh, enfant
   direct, sans `overflow` ni `transform` sur un parent, sinon le sticky saute
   sur iOS Safari. Cinq creneaux : quatre chapitres, puis un dernier ou la
   section suivante monte par-dessus.

   **La transition occupe les 40 DERNIERS pourcents du creneau**, pas la moitie.
   Les 60 premiers portent la choregraphie du titre de section et l'entree du
   texte de chapitre, qui sans cette place se chevauchaient.

   **Titre de section et titre du chapitre 1 sont sur LA MEME horloge**, celle
   du creneau 0 : titre plein jusqu'a 22 %, sorti a 32 %, creux jusqu'a 40 %,
   chapitre 1 de 40 a 55 %. Verifie : le titre est a 0 avant que le texte du
   chapitre depasse 0.

   **Sortie sans ecran noir** : `.prod` porte `margin-top:-100svh` et
   `z-index:2`, c'est le scroll reel qui la revele du bas vers le haut pendant
   que la derniere photo derive de -8 % et grandit a 1,06. L'aplat `.ascnuit`
   qui ramenait au noir a ete supprime.

   **Volet montant + derive** : entrante en `clip-path` de `inset(100%)` a
   `inset(0)` avec `scale` 1,08 vers 1 ; sortante en `translateY` 0 vers -8 % et
   `scale` 1 vers 1,06, opacite pleine jusqu'a 70 %. Courbe
   `t<.5 ? 4t³ : 1-(-2t+2)³/2`. `will-change` seulement sur les deux photos
   concernees.

   **L'INDICATEUR DU PARCOURS EST VERTICAL**, et c'est la seule section qui
   l'est : quatre segments empiles au bord droit, 6 px d'ecart, **40svh** de
   haut, centres, **16 px** du bord, 1 px au repos et 2 px sur l'actif. Le
   remplissage descend **du haut vers le bas**, dans le sens du scroll
   (`flex-direction:column`, `::after` ancre en `top`). Franchis en blanc, actif
   en **`#1B6CF0`**, a venir en `rgba(255,255,255,.22)`.
   **`position:absolute` et non `sticky`** : `.ascscene` est deja collante, et
   deux collants imbriques ne fonctionnent pas, le second etant borne par le
   premier. Dans une scene epinglee l'absolu donne exactement le meme rendu.
   Les barres horizontales restent inchangees ailleurs : une seule
   construction, deux orientations.

   **LE RAIL D'ALTITUDE A ETE ENTIEREMENT SUPPRIME** : le rail vertical, ses
   quatre points et l'odometre de metres en haut a droite. Il donnait un rendu
   bon marche. A sa place, **la meme barre a quatre segments que partout
   ailleurs** (`.ascbar`), posee en bas de la scene, largeur calee sur la
   colonne de texte et non sur l'ecran. Actif en **`#1B6CF0`**, franchis en
   blanc, a venir en `rgba(255,255,255,.22)`.
   **Il n'y a plus aucun chiffre, aucun point, aucune graduation nulle part** :
   une seule forme d'indicateur de progression sur tout le site. Le code de
   l'odometre (`poserOdo`, colonnes, `ALT`) a ete retire du pilote ; les cadrans
   `[data-dial]` des blocs de stats, eux, sont un autre objet et restent.

   **Les gros chiffres sont en `#2D6CF6`**, leur libelle en mono blanc a 55 %,
   titre et paragraphe en blanc. La section ne contient aucun bouton.

   **Piege de mesure : le point actif du rail est en blanc plein et tombe dans
   la boite d'une ligne de paragraphe.** Une sonde de contraste qui ne masque
   pas `.rail` y lit 1,00:1.
   **Le libelle a 55 % de blanc plafonne a 5,96:1 meme sur du noir pur.**

   En `prefers-reduced-motion` : le pilote ne tourne pas du tout. Le neutraliser
   en CSS ne suffirait pas, les styles inline qu'il pose gagnent contre la
   feuille.

**Aucun filet entre les blocs, et aucune arête non plus.** Les bordures qui
séparaient les sections (`.prod`, `.faq`, `.fin`) et les quatre chapitres de
l'ascension (`.asc .row`) ont été retirées. Les fonds teintés ne commencent plus
net : `.fin` a un `::before` qui fait émerger sa photo au lieu de la poser sur
une arête. `.prod` et `.faq` sont en revanche **en `#F4F6F8` plat**, tous les
deux à la demande : le raccord avec la section blanche du dessus se voit, c'est
un arbitrage assumé au profit d'un fond uni identique d'un bloc à l'autre. **Ne pas revenir à un `background`
plat** : sans filet, une couleur qui démarre franchement redessine exactement la
limite qu'on cherchait à effacer. Restent seulement les filets de **structure
interne**, qui appartiennent à un composant et non à la mise en page :
la liste de la méthode (`.feat`), le bloc de stats de l'ascension (`.asc .st`)
et les pieds de carte (`.card .go`, `.card .bgo`).

**Aucun surtitre ni chiffre décoratif nulle part.** Ont été retirés à la
demande, dans cet ordre : les surtitres de section (`L'ASCENSION`, `LA MÉTHODE`,
`LES PROGRAMMES`), les surtitres de chapitre (`01 / L'ALTITUDE`), puis les gros
chiffres fantômes en filigrane derrière chaque chapitre. Chaque bloc s'ouvre
maintenant directement sur son titre. **Il ne reste donc plus aucune
numérotation visible des quatre chapitres**, leur ordre ne tient plus qu'à la
lecture. Le `THE` du hero reste : il fait partie du logotype `THE HYBRID METHOD`,
ce n'est pas un surtitre.
3. **La méthode** : 4 points (plan qui se réécrit sur les données, supports visuels
   par exercice, ordonnancement force/endurance/mobilité, nutrition) + téléphone 3D
   animé, collant dans sa colonne pour suivre la lecture de la liste.

   **DEUX PILOTES POUR L'ACTIF, jamais les deux en meme temps.** Sur mobile
   c'est `brancherPiste`, lu depuis `scrollLeft`. **Sur desktop la piste n'est
   plus un defileur**, `scrollWidth - clientWidth` vaut 0, l'actif retombait
   donc sur le premier point et y restait pour toujours : `maj()` sort
   immediatement quand la piste ne defile pas, et un second pilote prend la
   main. Il choisit le point dont le centre est le plus proche de **42 % de la
   hauteur d'ecran**, et le **curseur reprend la main au survol**
   (`pointerenter`, ignore si `pointerType === 'touch'`), jusqu'a ce qu'il
   quitte la liste. Positions mesurees a l'entree et au redimensionnement,
   jamais par image.
   Repere d'actif : filet bleu de 44 px sur la hairline du haut, meme grammaire
   que le filet vertical du carrousel mobile.
   **Les inactifs sont a 62 % sur desktop et 34 % sur mobile.** Sur mobile un
   seul panneau est a l'ecran, la valeur ne coute rien ; sur desktop les quatre
   sont visibles ensemble et `#4A5158` a 34 % sur le gris de la page donne
   **1,73:1**, illisible. A 62 % on mesure **2,97:1**.

   **Sur mobile les 4 points deviennent des panneaux à faire glisser** (`.feats`,
   `min(78vw,340px)`), sans boîte : pas de fond, pas de rayon, pas d'ombre, une
   simple hairline verticale entre eux. Le premier colle à la gouttière gauche
   (ni filet ni padding gauche), la piste déborde bord à bord à droite.

   **Panneau actif à 1, inactifs à 0,34**, plus un filet bleu de 1 × 22 px posé
   sur la hairline. L'actif est celui dont le bord gauche est le plus proche du
   bord utile de la piste, lu depuis `scrollLeft` et jamais depuis un index.

   **Piège d'opacité à connaître** : la révélation en cascade veut `opacity:1`
   sur tous les enfants, l'état actif la veut à 0,34 sur les inactifs. Les deux
   se battaient et l'atténuation ne s'appliquait jamais. La révélation s'arrête
   donc à 0,34 et seul `.actif` remonte à 1, sa spécificité (0,5,0) passant
   devant celle de la révélation (0,4,0). Ne pas résoudre ça par `!important`.

   *(ancienne version, conservée pour mémoire)* (`.feats`,
   `scroll-snap-type:x mandatory`, `scroll-snap-align:start`,
   `scroll-padding-left:24px` égal à la gouttière pour que la carte active
   s'aligne sur le bord gauche du texte).

   **Largeur de carte : `calc(100% - 8px)`, et ce n'est pas arbitraire.** Pour un
   dépassement de 20 px sur la carte suivante, il faut
   `fenêtre - 24 (gouttière) - 12 (gap) - 20 (peek)`. La piste ayant 48 px de
   padding, `100%` vaut `fenêtre - 48`, d'où `100% - 8px`. Un calcul posé sur la
   boîte de contenu de la piste donne 80 px de dépassement, pas 20.

   Masque en dégradé sur les 40 derniers pixels, barre de progression de 2 px et
   compteur `01 / 04` en mono. Pas de pastilles. L'indicateur est lu depuis
   `scrollLeft`, jamais depuis un index : le glissement au doigt s'arrête où il
   veut, un index se désynchroniserait.

   **Le padding vertical de la piste n'est pas décoratif** : `overflow-x:auto`
   force `overflow-y` à `auto`, l'ombre des cartes serait rognée sans lui.

   **`.pgrid>*{min-width:0}` est indispensable et non cosmétique.** Un élément de
   grille a `min-width:auto` par défaut et refuse de se réduire sous la taille de
   son contenu : la piste, large de 2600 px, faisait déborder la colonne hors de
   la fenêtre, et `overflow-x:clip` rognait alors le texte au lieu de le laisser
   défiler. Le symptôme ressemblait à un texte coupé, la cause était une colonne
   trop large.
4. **Les programmes** (« Découvre ton profil ») : 4 cartes qui se retournent au clic.

   **Carrousel horizontal sous 1025 px**, même grammaire que la piste `.feats` :
   `scroll-snap-type:x mandatory`, `scroll-padding-left` égal à la gouttière,
   masque en dégradé sur les 40 derniers pixels, barre de progression de 2 px
   sans compteur. Grille de quatre colonnes au-delà.

   **Largeur de carte `min(84vw,380px)`, et le calcul se pose sur la FENÊTRE.**
   À 375 px, 84vw vaut 315 : la carte occupe 24 à 339, le gap de 12 amène la
   suivante à 351, il reste exactement 24 px de dépassement avant le bord.
   Mesuré 24 px à 375, 26 à 390, 33 à 430.
   **Le padding vertical de la piste n'est pas décoratif** : `overflow-x:auto`
   force `overflow-y:auto`, l'ombre des cartes serait rognée sans lui.

   **Le calage vertical des cartes a été retiré.** Deux `scroll-snap`
   concurrents sur la même boîte piègent le geste au doigt.

   **La hauteur de la carte suit LE RECTO** : le verso est en
   `position:absolute; inset:0`, il ne participe pas au dimensionnement.

   **Le verso est en thème sombre** (`--noir:#0A0C10`), le recto reste clair :
   le contraste est voulu, le retournement doit être une révélation. Variables
   dédiées `--vtxt`, `--vmut`, `--vmut2`, `--vline`. Le bandeau photo se fond
   dans le fond par un dégradé qui **finit exactement sur `--noir`**, au lieu de
   flotter sur un aplat.

   **Le titre du profil est POSE SUR LA PHOTO** (`.card .im .cap`, en absolu au
   bas du cadre, sur un degrade noir a 55 %), surtitre au-dessus. Il a disparu
   un temps sans que la regle change : **la regle des legendes du telephone
   utilisait un selecteur `.cap` nu**, qui leur collait `opacity:0`,
   `.card .im .cap` ne declarant pas d'opacite. Les regles du telephone sont
   desormais scopees en `.caps .cap`. **Ne pas reintroduire de selecteur de
   classe nu sur `.cap`.**

   **Six blocs au verso** : bandeau photo 120 px avec flèche de retour **nue**
   (le rond précédent se lisait comme le bouton précédent de Safari), fiche
   technique en grille 2×2 (libellé mono espacé au-dessus, valeur en gros
   dessous), semaine type en 7 cellules de hauteur égale avec fond éclairci les
   jours d'entraînement, trois lignes d'approche sans puces ni filets, deux
   lignes de qualification précédées d'un filet, CTA pleine largeur.

   **La colorimétrie des quatre photos est CUITE dans les JPEG**, il n'y a plus
   aucun `filter` dans la carte. `saturate(.85) contrast(1.05) brightness(.95)`
   a été appliqué une fois pour toutes aux fichiers. Les trois fonctions sont
   linéaires en sRGB, donc elles se composent en une seule matrice de couleur :
   `saturate` par la matrice de la spec (luminance 0,213 / 0,715 / 0,072), puis
   `x -> b*c*x + b*(0,5 - 0,5c)`. Vérifié contre le rendu du navigateur :
   **écart nul sur 7 sondes sur 8, 4/255 au pire**, et le rendu de la section
   avant/après diffère de 0,45/255 en moyenne.
   **Raison, pas cosmétique** : un `filter` sur une image placée dans un
   sous-arbre en `backface-visibility:hidden` oblige WebKit à re-rendre la face
   au moment où elle se dévoile. **Si les photos sont réexportées, il faut leur
   réappliquer la colorimétrie, surtout pas remettre le `filter` CSS.** Le
   script de cuisson et les originaux non cuits sont dans le dossier de travail
   de la session. Le `drop-shadow` de la flèche de retour a été retiré pour la
   même raison.

   **Les deux faces portent `translateZ(0)`**, qui ne déplace rien mais force la
   création de leur couche composite dès le chargement. Sans lui, la face
   arrière n'est rastérisée qu'au moment où elle se dévoile.

   **La perspective vaut 2600 px et son origine est posée sur le bandeau**
   (`perspective-origin:50% 60px`), pas au centre de la carte. Ce n'est pas un
   réglage esthétique, c'est la correction d'un défaut visible.
   **Symptôme** : au clic, la photo apparaissait en gros puis rétrécissait avant
   de laisser place au verso. **Cause** : la face arrière devient visible à
   90 degrés, c'est-à-dire exactement au maximum de raccourci de perspective, et
   l'ampleur du raccourci croît avec la distance à l'origine de perspective. Le
   bandeau se trouvant à 292 px au-dessus du centre de la carte, il arrivait à
   186 px de haut au lieu de 120, soit **+55 %**, puis se rétractait pendant
   250 ms. La courbe `cubic-bezier(.16,1,.3,1)` aggravait la lecture : elle
   franchit les 90 degrés en 80 ms puis étale les 400 ms restantes sur la
   rétraction, ce qui transforme un raccourci en zoom.
   **Mesures à 390 px, hauteur maximale du bandeau pendant la rotation :**

   | perspective | origine | bandeau | écart |
   |---|---|---|---|
   | 1200 px | 50% 50% | 186 px | +55 % |
   | 1200 px | 50% 60px | 139 px | +16 % |
   | 2600 px | 50% 60px | **128 px** | **+7 %** |
   | none | — | 120 px | +0 % |

   Éloigner la perspective seule ne suffit pas : même à 5000 px il restait
   +13 %, parce que c'est l'écart à l'origine qui domine. **60 px est le milieu
   du bandeau, qui fait 120 px** : si la hauteur du bandeau change, cette valeur
   doit suivre. `perspective:none` donne zéro exactement, au prix de tout le
   relief : c'est la sortie si le résidu de 7 % gêne encore.

   **Aucune transition n'est déclarée hors de `.card.ready`.** La classe est
   posée au **second** `requestAnimationFrame` après le montage : le premier
   s'exécute avant la première image peinte, le second garantit qu'elle l'a été.
   Tant qu'elle n'est pas là, la carte n'a aucune transition, donc le premier
   rendu ne peut rien animer, ni la boîte de la photo, ni l'ombre, ni la
   bordure. **Ne jamais écrire `transition:all`**, seulement `transform` et
   `opacity`, et ne jamais remettre une transition sur `.card` sans `.ready`.
   **Conséquence de spécificité à ne pas oublier** : les règles de
   `prefers-reduced-motion` doivent elles aussi cibler `.card.ready` (0,3,0),
   sinon un `.card .in3d{transition:none}` (0,2,0) ne neutralise plus rien.

   **Les images portent `width="1000" height="1250"`** en plus de
   l'`aspect-ratio` CSS : les attributs réservent la boîte avant chargement même
   là où `aspect-ratio` n'est pas supporté (iOS antérieur à 15). Les quatre
   fichiers font **exactement 1000×1250, soit 4:5 au millième** : la boîte
   réservée est identique à la boîte finale, il n'y a pas de saut de ratio.
   L'image est en `display:block`, `width:100%`, `height:100%`,
   `object-fit:cover`, dans un cadre en `overflow:hidden`. Aucune animation de
   révélation ne porte de `scale` sur l'image : le `scale` appartient à la
   carte, jamais à l'image.

   **Le saut de taille au premier rendu n'a pas pu être reproduit** en Chrome
   headless, même réseau bridé à 350 kbit/s : la boîte est correcte avant que
   l'image arrive (`complete=false`, `naturalWidth=0`, cadre déjà à 326×407).
   Les remèdes ci-dessus ont été appliqués quand même, ils sont justes en soi.
   Sonder la mise en page pendant le chargement force un calcul de style avec
   une feuille incomplète : ce que la sonde voit alors n'est pas ce qui est
   peint, ne pas conclure sur cette base.

   **Trois constructions aplatissent le contexte 3D sur WebKit.** Symptôme
   commun : plus aucune rotation, seulement un échange de faces, la photo qui
   « se réaffiche ». La rotation elle-même était correcte, et mesurée : le
   `matrix3d` interpole bien de l'identité à 180 degrés en 500 ms.
   - **Un `mask-image` sur `.cards`**, qui servait au fondu des 40 derniers
     pixels. Un masque porté par un ANCÊTRE fait rendre tout le sous-arbre à
     plat. Le fondu est devenu un `::after` sur `.caroubox`, en surimpression,
     **hors de la chaîne 3D**. Même chose pour un `filter`.
   - **`-webkit-overflow-scrolling:touch` sur la piste**, qui la promeut dans sa
     propre couche et aplatit ce qu'elle contient. Sans effet depuis iOS 13.
   - **Une opacité inférieure à 1 sur `.card`.** La révélation au scroll la fait
     passer de 0 à 1 sur 1,15 s : un tap pendant ces deux secondes donnait un
     échange de faces. D'où
     `.cards[data-r][data-stagger]>.card.flip,.card.turning{opacity:1;transform:none;transition:none}`,
     spécificité (0,5,0), sans `!important`.
     **`transition:none` n'est pas optionnel** : gagner en spécificité ne change
     que la CIBLE de la transition en cours, la valeur calculée continue
     d'interpoler. Sans cette ligne l'opacité reste à 0,42 pendant la rotation,
     ce qui a été mesuré.

   **Les deux faces existent en permanence**, `display:flex` et
   `visibility:visible`, aucun montage conditionnel. `backface-visibility` et
   `transform-style` sont déclarés **avec et sans préfixe `-webkit-`**,
   obligatoire sur iOS Safari.

   **Le recto reste en `position:relative`, pas en `absolute`.** Les deux faces
   en absolu demanderaient une hauteur explicite, ce qui contredit « la hauteur
   suit le recto, jamais de hauteur en dur ». C'est le recto en flux qui
   dimensionne la carte.


   **Le plafond de 28 px sur les écarts passe par cinq
   entretoises flexibles** (`.bbd .sp`, `flex:1 1 12px; max-height:28px`), avec
   `gap:0` sur le conteneur pour ne pas compter deux fois.
   **`justify-content:space-between` seul ne peut pas être plafonné** : rien en
   CSS ne borne un espace distribué, et sans plafond les écarts montaient à
   40 px. Une cinquième entretoise a dû être ajoutée **entre le bandeau et la
   fiche** : avec quatre seulement, le reliquat non absorbé retombait sous le
   CTA, 36 px à 430 px et 60 px à 1024, au-dessus de la limite de 32.

   **Le verso ne tenait pas dans le recto tant qu'il portait deux lignes de
   qualification.** À 375 px il réclamait 658 px pour 592 disponibles, et il
   avait fallu rogner la fiche à 16 px, la cellule de semaine à 62 px et
   l'écart d'approche à 14 px. Le retrait de la ligne « Pas pour toi si » a
   rendu cette place : les valeurs demandées sont **restituées** (fiche 17 px,
   cellule 80 px, écart 18 px). Il reste peu de marge : **toute ligne ajoutée
   au verso débordera de nouveau**, et ces trois valeurs seraient la première
   chose à revérifier.

   **En grille desktop les cartes font 278 px, soit moins large que dans le
   carrousel** (315 à 380). Le texte y enveloppe davantage et débordait de
   25 px : un bloc `@media(min-width:1025px)` resserre la fiche, la semaine et
   l'approche pour ce cas seulement.

   **Une carte retournée revient au recto dès qu'elle sort du champ**
   (`IntersectionObserver`, seuil 0). Dans une piste horizontale on la perd de
   vue sans l'avoir refermée, et on la retrouverait au dos plus tard sans savoir
   pourquoi. Une seule carte retournée à la fois.

   **Rotation : 500 ms `cubic-bezier(.16,1,.3,1)`, perspective 1200 px**, fondu
   de 200 ms en `prefers-reduced-motion`. `pointer-events` suit l'état.

   **Le « rechargement » au retour du verso n'existe pas.** Vérifié à
   l'instrumentation : sur six retournements, **zéro requête réseau**, nœuds
   `<img>` identiques, `outerHTML` inchangé, toutes les images `complete`. Le
   site est en vanilla, il n'y a ni composant, ni re-render, ni remontage.
   C'était un artefact de rastérisation, à deux causes, toutes deux corrigées :
   `will-change:transform` sur `.in3d` (sans lui la couche composite est
   détruite à chaque fin de rotation et les deux photos sont re-rastérisées au
   retournement suivant), et **l'ombre déplacée sur `.in3d::after` avec
   l'opacité animée** au lieu de `box-shadow`, qui repeignait toute la carte à
   chaque image. Ne pas revenir à une animation de `box-shadow`.

   **Piège de mesure : le verso est en `rotateY(180deg)`**, donc tout
   `getBoundingClientRect()` sur son contenu renvoie une géométrie projetée en
   miroir. Mesurer `scrollWidth` contre `clientWidth`.

   **Vocabulaire proscrit sur les deux faces** : polyarticulaires → gros
   mouvements, hypertrophie → muscle, périodisation → plan qui se resserre,
   zone 2 → course facile, split push pull jambes → haut et bas du corps,
   rucking → marche avec sac, tempo → sortie plus rapide, force fonctionnelle →
   force utile, dénivelé → montée.

   **La copie des versos est en phrases complètes** depuis la dernière passe,
   nettement plus longue que les fragments d'origine. Elle tient, mais les
   entretoises sont déjà comprimées sous leur base de 12 px à 375 px (8,6 px
   mesurés) : **le verso est à sa limite**, et la consigne en cas de
   débordement est de réduire le corps du texte avant de couper de la copie.
   Deux lignes ouvrent sur « Pas besoin de », un tour que la section Q&A
   proscrit explicitement ; la règle n'y est pas étendue aux cartes, mais les
   deux blocs se lisent à la suite.

   **La copie de la carte Alpiniste est partiellement héritée** : la consigne
   d'origine s'arrêtait en plein milieu, à « Semaine : L Salle / M ». Semaine,
   approche et « Pour toi si » ont été repris de la version précédente ; la
   ligne « Pas pour toi si » a depuis été retirée des quatre cartes.

5. **Q&A** (`.faq`, `.qa`) : 6 questions **en dépliant**, une colonne, fond
   gris froid uni `#F4F6F8`, le même que `.prod`. **Pas de sous-titre** sous le
   h2 : la section s'ouvre sur les questions.

   **Pas de conteneur.** Le bloc arrondi (fond blanc, bordure, `border-radius`,
   ombre) a été retiré à la demande : chaque question est une ligne pleine
   largeur jusqu'à la gouttière, séparée par une hairline de 1 px, avec un filet
   au-dessus de la première et sous la dernière. Le filet du haut est porté par
   `.qa`, ceux du bas par chaque `.q` : la dernière ferme la série sans règle
   supplémentaire. L'ancien montage dessinait les filets avec un `gap:1px` sur
   fond de ligne, ce qui n'est plus possible sans conteneur.

   **Une seule réponse ouverte à la fois, la première l'est au chargement.**
   C'est l'inverse de la version précédente, où plusieurs pouvaient rester
   ouvertes. L'état de départ est écrit **dans le balisage** (`class="q open"` +
   `aria-expanded="true"`) autant que posé par le JS : rien ne s'anime au premier
   rendu, et la page reste juste si le JS ne s'exécute pas.

   Une colonne et non deux : dans une grille, un panneau qui s'ouvre pousse la
   cellule voisine du même rang et fait sauter une réponse qu'on ne lisait pas.

   **Le picto est un `+` gris qui pivote de 45 degrés en bleu.** Trait de 1 px
   sans graisse, 16 px. Il était bleu en permanence et se rétractait en `-`.
   `align-items:flex-start` sur le bouton, plus `margin-top:3.475px` sur le
   picto : il se cale sur la **première ligne** de la question, pas au centre
   vertical d'un intitulé qui passe sur deux lignes. Le chiffre est
   `(17 × 1,35 - 16) / 2`, à recalculer si la typo de la question change.

   Typo : question 17 px / 500 / 1,35, réponse 15 px / 1,62, 24 px de padding en
   bas. Zone de tap de 56 px minimum.

   **Les réponses sont justifiées, sans césure.** `hyphens:none` est explicite et
   voulu : aucun mot ne doit être coupé en fin de ligne. La conséquence est
   mesurée et assumée : la justification n'a plus que les espaces pour rattraper
   la ligne, et sur la colonne de 327 px à 375 px l'espace le plus étiré atteint
   18 px contre 4,2 px au naturel, soit **4,3 fois**. Une ligne de la première
   réponse le montre nettement. À 430 px on retombe à 2,7 fois, sur desktop à
   1,6 fois, ce qui ne se voit pas.
   Si ces blancs deviennent gênants, la sortie n'est pas de remettre la césure
   (refusée) mais de **ne justifier qu'au-dessus de 1025 px** et de laisser le
   mobile au fer à gauche, là où la colonne est trop étroite pour que la
   justification tienne sans coupure.

   **Gabarits de largeur : 30ch et 38ch sur mobile, levés au-delà de 1025 px.**
   Le bloc `@media(min-width:1025px)` qui les lève doit rester **après**
   `.qa .qp p` dans le fichier : à spécificité égale (0,2,1) c'est l'ordre qui
   tranche, et placé plus haut il ne s'applique tout simplement pas.
   Conséquence assumée : sur 1240 px de `.wrap`, la ligne fait 1160 px, soit
   **135 caractères**, très au-delà des 45 à 75 confortables. Le texte ne fait
   que trois lignes, ce qui limite les dégâts. Si ça devient illisible, la sortie
   est un `max-width` large (autour de 90ch) plutôt qu'un retour à 38ch.

   Rythme vertical, mesuré et vérifié à 375, 390 et 430 px : 96 px en haut de
   section, 48 px du titre à la première ligne, 40 px de la dernière ligne à la
   ligne de fermeture, 88 px en bas.
   **Attention en remesurant** : `.shead` et `.qmore` portent `data-r`, donc une
   translation de révélation de 22 px tant que `.in` n'est pas posé, et le h2
   porte `data-para`, donc une dérive de parallaxe. Une mesure prise avant que
   tout soit posé donne 26 px au lieu de 48 et 66 au lieu de 88. Il faut forcer
   `.in`, neutraliser `--py`, **et attendre la fin de la transition de 1,15 s** :
   à 900 ms il reste encore 2 px de reliquat.

   Accessibilité : `<button>` réel avec `aria-expanded` et `aria-controls`,
   panneau en `role="region"` relié par `aria-labelledby`.
   L'ouverture passe par `grid-template-rows` de `0fr` à `1fr`, seule façon
   d'animer vers une hauteur automatique sans mesurer le contenu en JS, sur
   400 ms `cubic-bezier(.16,1,.3,1)`, la réponse entrant de `translateY(8px)`.

   **Les six questions sont à la première personne**, dans cet ordre :
   « Mon plan est vraiment fait pour moi ? », niveau de départ, temps par
   semaine, équipement, apprentissage des mouvements, nutrition. **Espace
   insécable avant chaque `?`** (`&nbsp;`), côté français seulement.

   Les réponses ont été fournies telles quelles et sont **nettement plus
   longues** que la première version (la première fait dix lignes à 375 px).
   Le `max-width:38ch` les tient, mais la section mesure maintenant 1039 px de
   haut à 375 px contre 992 à 430 : ne pas rallonger davantage sans revoir le
   parti de la section.

   La version anglaise a été traduite par l'assistant, pas fournie : à relire.

   **Règle de ton, la plus importante de la section.** Ce sont des questions de
   **fonctionnement**, jamais des objections nommées. Le lecteur n'est pas
   quelqu'un qu'on rassure, c'est quelqu'un qui évalue un système : ça le flatte
   sans qu'il s'en aperçoive, et rien ne sent la vente forcée.

   Le titre annonce des **questions**, pas autre chose : « Les questions qui
   reviennent ». Le tour impersonnel normalise (d'autres les ont posées) sans
   désigner le lecteur.

   Ne jamais réintroduire :
   - un titre de section qui nomme l'hésitation (« Ce qui te retient » a été
     refusé) ;
   - un titre qui promet autre chose que des questions (« Les détails qui
     comptent » a été refusé aussi : la section répond à des questions) ;
   - des questions entre guillemets qui mettent ses faiblesses dans la bouche du
     lecteur (« Je n'ai pas le temps ») et lui plantent l'objection au lieu de
     la dissoudre. Le « je » des questions actuelles porte une demande, pas un
     aveu : « Je pars de quel niveau ? » n'est pas « Je suis trop débutant » ;
   - le vocabulaire de la réassurance : *rassure-toi*, *pas besoin d'être*,
     *même si tu*, *il suffit de*.

   Une septième question, « Et concrètement, la suite ? », a été retirée. Elle
   décrivait ce qui se passe après le clic, donc une page de programme qui
   n'existe pas encore.

   Chaque réponse s'appuie sur une capacité réelle du produit, jamais sur une
   promesse commerciale.

   **Ligne de fermeture** (`.qmore`) : « Une autre question ? Écris à Xavier en
   DM. », vers `https://www.instagram.com/xavier.ladouceur`, en `target="_blank"`
   avec `rel="noopener"`. C'est la seule URL externe de la page.

   **Deux objections volontairement absentes**, faute d'information :
   - *« Est-ce que je serai seul ? »*. L'offre de base est automatisée sans
     contact 1:1, le palier premium (chat, appel mensuel) n'est pas arbitré.
     C'est la 8e question naturelle une fois la décision prise.
   - *Prix, engagement, annulation, remboursement.* Rien n'est documenté et
     inventer une condition commerciale n'est pas acceptable. La dernière
     réponse renvoie ces points vers la page du programme, **qui n'existe pas
     encore** : à vérifier quand les landing pages seront faites.
6. **CTA final : AUCUNE TRANSITION.** La section finale est un bloc normal
   pose apres la Q&A. `position:relative`, pas de piste, pas de collant, pas de
   `clip-path`, pas de marge negative. Ecart mesure entre le bas de la Q&A et le
   haut de la section : **0 px**, recouvrement **0 px**.

   **Trois montages ont ete essayes puis refuses, dans cet ordre. Ne pas les
   refaire :**
   - **la carte qui se deplie** (`scale(.94)` vers 1, rayon 28 vers 0, `filter`
     sur la photo) : c'etait le seul mouvement de ce type de la page.
   - **le rideau sur une piste opaque, sans recouvrement** : un rideau ne peut
     se lever que sur quelque chose. Sans recouvrement il ne decouvrait que du
     vide, donc un ecran gris entre les deux sections.
   - **le rideau sur la Q&A** (piste remontee de 100svh, transparente, bornee
     par la sortie pour ne pas laisser de blanc) : il marchait, bande vide
     mesuree a 0 px, mais il embarquait par-dessus la Q&A.

   Le `::before` de `.fin` reste : ce n'est pas une transition au scroll mais le
   traitement de la section, qui fait **emerger** sa photo au lieu de la poser
   sur une arete. Il part du gris `#F4F6F8` de la Q&A et non du blanc.

7. **BARRE DE PROGRESSION A QUATRE SEGMENTS** (`.segs`), partout ou il y a
   quatre blocs : barre du telephone, les deux carrousels, rail du parcours.
   Segments separes de 6px, `flex:1`, **1px au repos et 2px sur l'actif avec
   `margin-block:-.5px`** pour que la ligne ne se decale pas. Franchis en
   `--ink`, actif en `--acc` et rempli progressivement, a venir en hairline.
   Largeur `min(56vw,220px)`, **calee sur le telephone et non sur l'ecran** : un
   trait plein pleine largeur se lit comme un chargement de navigateur, il ne
   dit pas combien de blocs il reste. Aucun compteur, aucune pastille.
   Le parcours a la meme construction en blanc (`--seg-vide:rgba(255,255,255,.22)`)
   et garde **seulement la** ses points d'altitude, qui encodent une echelle reelle.

   **Le JS n'ecrit que `--f` et `data-etat`**, un segment a la fois. Deux pieges
   mesures :
   - le rail doit se lire sur `(i + local)/N`, **pas** `(i + t)/N` : `t` est la
     progression de la transition vers le chapitre suivant et reste a 0 sur le
     dernier, dont le segment ne se remplissait donc jamais.
   - le seuil de `passe` est a **0,999 et non 1** : un segment plein a 0,9997
     restait `actif`, donc bleu et en 2px alors qu'il etait franchi.

   **La barre du telephone est pilotee par le module 3D, pas par la boucle de
   scroll de `main.js`.** La fin de la rotation d'arrivee n'est pas un evenement
   de scroll : branchee sur la boucle, la barre restait figee a zero tant que
   personne ne bougeait. `main.js` expose `window.THM_SEGS`, le module l'appelle.

8. **LIBELLE UNIQUE DES CTA : « Obtiens ton plan ».** Hero, section methode, les
   quatre boutons de carte et la section finale disent tous la meme chose, parce
   qu'ils menent tous au meme endroit. Le bouton secondaire du hero reste
   « Voir la methode ». **Le clic ouvre un formulaire de qualification puis un
   appel** : aucun libelle ne nomme Xavier et aucun ne promet d'agenda.
   **La microcopie a ete SUPPRIMEE des deux endroits** ou elle avait ete posee,
   sous le CTA du hero et sous celui de la section finale : dans le hero elle
   passait derriere la photo et devenait illisible. Le bouton reste seul. La
   phrase « 3 minutes de questions, puis un appel pour batir ton plan » n'existe
   plus dans la page.

9. **Les deux pistes collantes suivent les memes regles que la scene du
   parcours** : une seule fonction de progression par section, appelee depuis
   l'unique boucle `AUSCROLL`, valeurs ecrites image par image et **jamais par
   une transition CSS**, donc un arret a mi-course reste fige a mi-course.
   `will-change` seulement pendant que la section est en vue, via la classe
   `.actif` posee par un `IntersectionObserver`. Chaine des ancetres verifiee
   pour les deux : aucun `transform`, `overflow:hidden`, `filter`,
   `backdrop-filter` ni `contain`.
   **En `prefers-reduced-motion` les deux pistes perdent leur hauteur** et les
   sections redeviennent statiques, sinon on garderait 90svh de defilement ou
   rien ne se passe. Le volet, lui, **reste affiche** : il porte le titre de
   section, le masquer supprimerait un titre de la page.

10. **La jauge de defilement `.barre` n'a pas ete touchee.** C'est un objet
   different des barres a segments : elle mesure la page entiere, pas quatre
   blocs. Si c'est bien elle que visait « un trait bleu plein sur toute la
   largeur », c'est une ligne a supprimer.

## Systeme transversal

**DEUX REGIMES DE VITESSE, et ne pas les melanger.** Les scenes racontent,
l'interface repond. Un bouton a 500 ms se lit comme un retard, pas comme une
intention.
- **Scenes** (volets, revelations au scroll, fondus de section) : 500 a 700 ms,
  `cubic-bezier(.16,1,.3,1)`.
- **Interface** (boutons, liens, accordeon, toggle, cartes, etats actifs) :
  `--t-in:180ms` a l'entree, `--t-out:120ms` a la sortie. **La sortie est
  toujours plus rapide que l'entree** : on quitte un etat plus vite qu'on ne
  l'adopte. Deplacement de 2 a 4 px maximum, jamais plus.
- **Piege rencontre** : une meme propriete peut servir aux deux. Le panneau du
  carrousel utilise `opacity` pour sa revelation (scene, 600 ms) ET pour son
  etat actif (interface, 180 ms). Il faut deux regles, pas une.

**ETATS PILOTES PAR ATTRIBUT.** Le JS ne fait que changer une valeur, il ne
touche a aucun style inline, ne remonte aucun noeud, ne change aucun `src`.
`data-state="front|back"` sur les cartes, `data-state="open|closed"` sur les
lignes de Q&A, `data-state="active|inactive"` sur le toggle,
`data-active="true|false"` sur les panneaux. Les transitions vivent uniquement
en CSS.

**JETONS SEMANTIQUES SCOPES.** `--background`, `--foreground`,
`--muted-foreground`, `--border`, `--accent`, `--ring` sur `:root`, redefinis
par `.theme-dark`. **`.theme-dark` se pose SUR UNE SECTION, jamais sur `<html>`
ni `<body>`** : la page alterne clair, sombre, clair, un theme global serait
faux partout. Pose sur la section parcours et sur les quatre versos de carte.
Un composant ne connait plus sa couleur de fond.

**ANNEAU DE FOCUS PARTOUT**, sur `:focus-visible` uniquement : sur `:focus` il
apparaitrait aussi a la souris. `--ring` passe au blanc dans les sections
sombres.
**Piege de test : `element.focus()` en script ne declenche pas `:focus-visible`
dans Chrome.** Un audit qui appelle `focus()` conclut a tort que l'anneau
manque partout. Il faut envoyer de vraies tabulations
(`Input.dispatchKeyEvent`). Verifie ainsi : 10 types d'elements atteints, tous
avec anneau.
`<model-viewer>` a recu `tabindex="-1"` : il est decoratif et n'a rien a faire
dans l'ordre de tabulation.

**INDICATEUR GLISSANT DU TOGGLE** : position et largeur lues sur le bouton
actif, jamais codees en dur. « FR » et « EN » font la meme largeur aujourd'hui,
ce ne sera pas vrai du prochain libelle.

**ETATS DE BOUTON COMPLETS** : repos, `:hover`, `:focus-visible`, `:active` en
`scale(.985)`, `:disabled`. Plus `data-loading="true"` sur le CTA d'achat, qui
desactive le bouton, remplace le libelle par un indicateur et bloque les clics
multiples. La fleche avance de 4 px au survol ET a l'appui.
**Zone de tap de 44 px minimum partout**, obtenue par un `::after` en absolu
quand l'element est plus petit : il agrandit la cible sans deplacer le texte ni
le souligne.

**En `prefers-reduced-motion`** : les deplacements et les mises a l'echelle
tombent, **les changements d'opacite restent** : ils informent sans bouger.

**A NE PAS AJOUTER** : cartes a bordure 1 px avec rayon et texte gris neutre,
squelettes en shimmer, toasts. Ces motifs sont faits pour disparaitre dans une
interface d'application ; sur une page de vente ils donnent exactement le rendu
generique qu'on cherche a eviter.

## Comportements JS (`assets/js/main.js`)

- **Mobile : un bloc par écran** (`scroll-snap`). Sous 1025 px, chaque point de
  la méthode occupe 76svh et se cale au centre ; sous 620 px, chaque carte
  programme fait de même. Trois choix à ne pas défaire :
  - **`proximity` et jamais `mandatory`.** Mandatory force le calage même quand
    l'utilisateur veut seulement survoler la page. Piéger le scroll au doigt est
    bien pire que de ne pas caler.
  - **`scroll-snap-stop` reste à `normal`**, donc un geste ample peut sauter
    plusieurs blocs au lieu d'en imposer un à la fois.
  - **`vh` puis `svh` en double déclaration.** `svh` ignore la barre d'URL
    mobile, qui sinon fait sauter la hauteur des blocs à chaque apparition. La
    seconde ligne est simplement ignorée là où `svh` n'existe pas.

  Effet de bord connu : les quatre points de la méthode partagent un seul
  `data-stagger` sur leur conteneur, donc leur révélation se déclenche toute à
  l'entrée du bloc. Avec des blocs de 76svh, les trois derniers s'animent hors
  champ. Pour y remédier il faudrait un `data-r` par point.

- **Une seule boucle de scroll pour toute la page** (`AUSCROLL`, `image()`,
  `demander()`) : parallaxe, jauge de progression et bascule de la VSL en
  mini-fenêtre. Armée par le scroll, désarmée dès l'image écrite.

  **Aucune lecture de mise en page pendant le défilement.** C'était la cause du
  manque de fluidité : `getBoundingClientRect()` était appelé par élément et par
  image pour la parallaxe, et **à chaque événement de scroll** pour la VSL, sans
  passer par `requestAnimationFrame`. Chaque appel force un recalcul de mise en
  page, en concurrence avec le rendu WebGL du téléphone. Les positions sont
  maintenant mesurées une fois à l'entrée et au redimensionnement, puis déduites
  de `scrollY`. **Ne jamais réintroduire de lecture de layout dans `image()`.**

- **Parallaxe et jauge** (`[data-para]`, `.barre`) : Un
  `IntersectionObserver` avec 15 % de marge tient la liste des éléments visibles :
  les autres ne sont jamais calculés.
  - Photos de l'ascension : 34 px, fond du hero : 26 px, titres de section :
    14 px. Les titres dérivent un peu plus lentement que la page, ce qui garde du
    mouvement au passage d'une section à l'autre. Les images
    sont plus hautes que leur cadre (84 px et 64 px de rab) et coulissent dedans.
    **Toujours garder le rab supérieur à la course**, sinon un bord se découvre.
  - `translate` et `scale` sont utilisées comme **propriétés indépendantes**, pas
    via `transform`. Le zoom au survol garde ainsi sa transition de 1,6 s sans
    lisser la parallaxe, ce qui la rendrait molle et en retard sur le scroll.
  - La jauge est un filet d'accent de 2 px qui n'apparaît qu'après 60 % de
    hauteur d'écran : avant, elle n'apprend rien et encombre le haut de page.
  - La parallaxe est coupée en `prefers-reduced-motion`, la jauge reste : c'est
    une information, pas une décoration.
- **Révélations au scroll** (`[data-r]`, seuil 0,1 avec `rootMargin` de -4 % en
  bas) : opacité et 22 px de montée sur 1,15 s. Course allongée et durée étirée
  volontairement : plus le déplacement est court et rapide, plus l'œil perçoit un
  déclic plutôt qu'une arrivée.

  **`data-stagger`** sur les conteneurs de grille (liste de la méthode, cartes
  programmes, Q&A) : le conteneur ne bouge plus, ce sont ses enfants qui entrent
  l'un après l'autre, 90 ms d'écart, jusqu'à six. Une grille de six blocs qui
  apparaît d'un coup se lit comme un rideau qui tombe. La spécificité
  `[data-r][data-stagger]` (0,2,0) passe devant la règle générale sans
  `!important`.
- **Téléphone 3D** (`#phone3d`) : modèle glTF rendu par `model-viewer`
  (bibliothèque chargée depuis le CDN Google, avant `main.js`).

  **Mouvement : il arrive par la droite et finit son demi-tour écran face au
  lecteur.** Pas de rotation continue, pas de pilotage par la position de scroll.
  Les deux ont été essayés et refusés.
  - La glissade est une **translation CSS** (`@keyframes entree`, 1,9 s,
    `cubic-bezier(.36,.02,.2,1)`, délai 0,08 s), déclenchée par la classe `.in`.
  - La rotation est un **mouvement de caméra** piloté dans le module :
    `-16deg → 194deg`, même durée et même courbe, évaluée en JS. Un `rotateY` CSS
    ferait pivoter le canevas et non le modèle.
  - Puis une oscillation lente `194 ↔ 186deg` sur 18 s.

  **Angles mesurés sur le modèle, pas devinés** : le matériau d'écran est à
  Z = -0,0048 et les optiques à +0,0068, donc l'écran ne fait face à la caméra
  qu'aux alentours de 180°, et le dos aux alentours de 0.

  **Le modèle est masqué jusqu'au démarrage de la rotation**, ce qui supprime
  deux défauts : l'écran d'origine du modèle visible avant les captures, et le
  dos figé quand la section entre à moitié. Trois pièces : le matériau part en
  noir (`setBaseColorFactor([0,0,0,1])`) le temps que la première texture
  s'attache, `.pret` arrive quand les quatre textures sont posées, `.visible`
  au moment exact où `jouer()` démarre. À la sortie, `.visible` est retirée
  **avant** de replacer la caméra au départ, sinon on voit le dos se remettre.

  **`.pilote` est posée PAR LE MODULE, et c'est la clé.** L'opacité 0 est
  conditionnée à cette classe : `.stage.pilote model-viewer{opacity:0}`. Un
  module qui ne s'exécute pas (erreur de parsing, JS coupé) laisserait sinon le
  téléphone **invisible pour toujours**. Un `setTimeout` de 8 s le révèle aussi
  si le `.glb` ou les captures ne répondent jamais, avec la dalle noire plutôt
  que l'écran d'origine. **Aucun état par défaut invisible** : c'est la règle,
  une version antérieure l'a déjà enfreinte.

  **L'animation part à l'ENTRÉE du haut du téléphone**, pas à 55 % de section :
  `threshold:.12` et `rootMargin:'0px 0px -12% 0px'`. Elle gagne ainsi la course
  d'approche pour se terminer avant le premier changement d'écran.

  **L'écran reste le premier tant que le téléphone se retourne** (`enRotation`).
  Sans ce verrou, un scroll rapide fait défiler les quatre captures pendant que
  l'objet arrive encore, et on ne lit ni l'un ni l'autre.
  **Ce n'est pas réglable par `FENETRE`, c'est arithmétique** : le premier
  changement arrive après 1020 à 1176 px de course selon la largeur, soit 1,98 s
  à 520 px/s. Pour couvrir un lancer à 1500 px/s il faudrait 3000 px, quand le
  maintien collant entier n'en fait que 1688. Monter `FENETRE[0]` ne ferait que
  voler leur part aux écrans 2 à 4 sans jamais atteindre la cible. Vérifié en
  sautant d'un coup au milieu de la section : écran 0 pendant la rotation,
  écran 2 après.

  **Geste latéral** : un balayage horizontal franc (plus de 44 px, et 1,5 fois
  plus horizontal que vertical) avance ou recule d'un écran. Il n'écrit pas
  l'index, il pose un `decalageManuel` qui **s'ajoute** à la position de scroll,
  remis à zéro à la sortie de la section. Les écouteurs sont en `passive:true`
  et ne font aucun `preventDefault` : le scroll vertical n'est jamais capturé,
  vérifié en dispatchant de vrais événements tactiles.

  **Si on remet un jour `auto-rotate`** : il fait tourner le modèle, pas la
  caméra. Le vérifier avec `mv.turntableRotation`, jamais avec
  `getCameraOrbit().theta` qui reste constant. Cette confusion a déjà coûté un
  faux diagnostic.

  **LE DEFILEMENT VERTICAL NE PILOTE PLUS LES ECRANS.** L'enveloppe de 300svh
  et le `position:sticky` ont ete supprimes : `.stage` est un bloc normal en
  `min-height:100svh`, et le scroll de la page le traverse sans etre retenu ni
  ralenti. `indexScroll()` et tout calcul d'index base sur la position ont
  disparu, `FENETRE` avec eux. **Tout ce qui suit sur le pilotage au scroll,
  `.stage-wrap`, la mesure sur l'enveloppe et le calcul de `FENETRE`, est de
  l'HISTORIQUE** : plus rien de tout cela n'existe dans le code.
  **Les ecrans ne changent qu'au balayage horizontal** : tactile a plus de 44 px
  et 1,5 fois plus horizontal que vertical, molette horizontale avec verrou de
  420 ms. Tous les ecouteurs sont en `passive:true` et aucun ne fait de
  `preventDefault`. Legende et barre suivent l'index manuel.
  **`min-height` et non `height`** : la scene doit pouvoir grandir si telephone,
  legendes, barre et invite ne tiennent pas dans un ecran.
  **TROIS ENTREES A LA SOURIS**, parce qu'un pave sans defilement horizontal ne
  donnait aucun moyen de changer d'ecran sur desktop : les quatre segments de la
  barre sont de vrais `<button>` cliquables, les fleches gauche et droite
  naviguent quand la barre a le focus, et on peut **glisser a la souris sur le
  telephone** (`pointerdown/move`, seuil 44 px, `pointerType !== 'touch'`).
  Les segments etant devenus des boutons, les selecteurs de `.segs` visent
  `> *` et non `i`, et une zone de tap de 44 px est posee en `::before` sans
  deplacer la ligne.

  **Deux invites, une par mode de saisie**, choisies par
  `@media(hover:hover) and (pointer:fine)` : « Balaye pour voir les ecrans » au
  doigt, « Glisse, clique ou utilise les fleches » a la souris. On ne dit pas
  « balaye » a une souris. Elles sont en mono 10 px gris sous la barre et
  passent a `opacity:0` au premier geste, via `data-vu`.
  C'est une **septieme** regle mono, la commande d'origine en fixait six : ajout
  assume. Elle est en Chivo Mono comme le reste, pas en Space Mono, pour la
  raison documentee plus haut.
  **Le segment courant est force a l'etat actif** par le troisieme argument de
  `poserSegs` : sur un indicateur discret il est rempli a 100 % et serait sinon
  compte comme franchi, donc affiche en blanc au lieu du bleu.
  **L'observateur ne sert plus qu'a deux choses** : declencher la rotation
  d'arrivee et faire apparaitre le modele. Il ne pilote aucun ecran.

  *(historique)* **L'écran est piloté par le SCROLL, plus par une minuterie.** Le `setInterval`
  de 4 s a disparu : l'écran changeait sans rapport avec ce que faisait le
  lecteur. `.stage` est maintenant collant dans une enveloppe `.stage-wrap` de
  300svh, soit un quart d'écran de défilement par capture. Une fonction unique
  lit la progression et en déduit l'index, écrit dans `stage.dataset.screen`.

  **La progression se lit sur l'ENVELOPPE, jamais sur `.stage`.** C'est le piège
  central de ce montage : `.stage` est collant, son rectangle reste figé à
  `top:0` pendant tout le défilement, donc `getBoundingClientRect()` y renvoie
  toujours la même valeur et l'index ne bouge jamais. Le script fourni mesurait
  `.stage` ; il fallait mesurer `.stage-wrap`.

  **Le parent de `.stage` n'est plus collant.** `.pgrid>div:last-child` portait
  `position:sticky` : deux collants imbriqués ne fonctionnent pas, le second est
  borné par le premier. Vérifié qu'aucun ancêtre ne porte `transform`,
  `overflow:hidden`, `filter` ni `contain`.

  **Légendes et barre de progression n'ont aucun JS.** Elles se lisent sur
  `[data-screen="n"]`, les quatre légendes sont empilées en absolu pour que la
  hauteur ne bouge pas, et la barre est remplie à `(index+1)/4` par un
  `scaleX`. C'est de l'interface : sous 200 ms.

  **Le garde-fou sur `indexCourant` ne doit pas être retiré** : sans lui, une
  texture identique serait reposée à chaque image de défilement.
  Les quatre textures sont créées une seule fois au chargement du modèle.
  **Ne jamais appeler `createTexture` pendant le scroll.**

  **En `prefers-reduced-motion`, le changement d'écran RESTE** : c'est de
  l'information, pas de la décoration. Seuls la rotation d'arrivée, le
  balancement et le déplacement des légendes tombent.

  **`FENETRE` se calcule, elle ne se devine pas.** C'est l'intervalle de `brut`
  pendant lequel la scène est collée. Pour une enveloppe de N × 100svh, le
  collage arrive à `brut = 1/(N+1)` et la libération à `brut = N/(N+1)`, soit
  **`[0.25, 0.75]` pour 300svh** : les quatre captures se partagent alors des
  quarts égaux. Le `[0.18, 0.82]` d'origine débordait de 7 points de chaque côté
  et les dépensait hors maintien : 18 % pour les captures 1 et 4 contre 32 %
  pour celles du milieu, mesuré sur 49 positions. Si `.stage-wrap` change de
  hauteur, cette paire change avec elle.

  **Les captures sont servies par jsDelivr, pas par `raw.githubusercontent.com`.
  Après toute mise à jour des images dans le dépôt, purger le cache via
  `purge.jsdelivr.net`**, sinon l'ancienne version reste servie pendant des
  heures. Les quatre URL sont **épinglées sur un sha** de commit et non sur
  `@main`, ce qui rend la purge inutile : c'est le sha qu'on incrémente. Le
  `.glb` est resté sur `@main`, il ne change pas.

  **Ordre des écrans** : semaine (`screencalendar`), forme (`screenhaut`),
  récupération (`screenmetrics`), sorties (`screenintervals`). Les légendes sont
  positionnées par `[data-screen="n"]`, donc **elles suivent l'index** : changer
  l'ordre du tableau `SCREENS` sans réordonner les quatre `.cap-n` les
  désynchronise en silence.

  **Placement de la capture dans la dalle : `V POSITIF REMONTE L'IMAGE.**
  L'UV de la dalle est orientée à l'envers de l'intuition, vérifié au rendu.
  `DECALAGE` et `ECHELLE` décrivent une **fenêtre de lecture** `[v, v+échelle]`
  dans le PNG, calée sur les marges noires des fichiers sources (942 × 2041) :
  - le contenu **finit à `v = 0.9196` dans les quatre**, les 8,04 % restants
    sont du noir : c'est lui la bande noire du bas. La fenêtre s'arrête donc
    pile là. **`v + échelle` doit rester égal à 0.9196**, sinon le noir revient.
  - le contenu **commence entre 1,62 % et 3,09 %** selon la capture, trop haut
    pour passer sous l'encoche. Le décalage **négatif** lit au-dessus du fichier
    et le bord noir se prolonge, ce qui dégage le titre de l'app.

  **Une seule valeur se règle, `REGLAGE.v`, et l'échelle en découle** :
  `BAS - v`, jamais une constante, pour que le bas de la fenêtre reste collé à
  la fin du contenu quoi qu'on fasse du décalage. Valeur retenue : **`-0.062`**,
  soit `échelle = 0.9816`. Vérifié au rendu sur les quatre captures, titre
  dégagé et bas plein, y compris sur `screenhaut` dont la marge haute est la
  plus courte (1,62 %).

  **`regler(v)` est exposé sur `window`** pour affiner depuis la console sans
  toucher au fichier : `regler(-0.05)`, `regler(-0.08)`. Il renvoie la paire
  appliquée. **Valeur négative pour descendre la capture**, l'inverse de
  l'intuition. C'est un outil de réglage, pas une API : la valeur retenue
  redescend dans `REGLAGE.v`.

  **`CLAMP_TO_EDGE` (33071) sur `wrapS` et `wrapT` n'est pas optionnel** : le
  sampler est en `REPEAT` (10497) par défaut, et un décalage négatif ramènerait
  alors le BAS de la capture au-dessus de l'encoche.
  Si les PNG sont réexportés avec la marge intégrée, ces trois réglages
  redeviennent inutiles et la fenêtre repasse à `[0, 1]`.

  Le `<model-viewer>` porte `reveal="auto"` et un `poster` SVG léger : le `.glb`
  est le fichier le plus lourd de la page.

  **Régler le sampler après `setTexture`, jamais avant.** Le `Sampler` applique
  ses propriétés en parcourant la liste des textures three.js qui lui sont
  rattachées ; sur une texture pas encore attachée, cette liste est vide et
  l'appel est une non-opération totalement silencieuse.

  **Taille** : une seule variable, `--w` sur `.stage`. Desktop
  `min(592px, 88vh × 0,4901)`, soit 2x. Le plafond à 88vh évite que l'objet, qui
  ferait 1208 px de haut, dépasse la fenêtre d'un portable.

- **Bilingue FR / EN** (`.lang`, `setLang()`) : le français vit dans le HTML,
  l'anglais dans un attribut `data-en` sur le même élément (`data-en-aria` pour
  les `aria-label`). 121 chaînes couvertes, y compris l'UI du téléphone.

  Trois règles à tenir en ajoutant du contenu :
  1. **Jamais de `data-en` imbriqué dans un autre `data-en`.** La bascule remplace
     l'`innerHTML` du parent, ce qui détruit l'enfant : sa référence en mémoire
     pointe alors sur un nœud détaché et il ne se traduit plus jamais, en silence.
     Même chose pour un `[data-r]` placé à l'intérieur d'un `[data-en]`, qui
     perdrait son observateur de révélation.
  2. **Le français est capturé au chargement**, avant tout échange. Une arrivée
     directe en anglais (choix mémorisé) l'effacerait sinon, sans retour possible.
  3. Le balisage inline va dans la valeur de `data-en` (`<b>`, `<span class="acc">`),
     avec les guillemets échappés en `&quot;`.

  Défaut : français, quoi que dise `navigator.language`, l'audience est québécoise.
  Seul un choix explicite est mémorisé (`localStorage`, clé `thm-lang`, sous
  `try/catch` car Safari lève sur `file://`). `<html lang>` et la meta description
  suivent la bascule.
- **Chiffres à cadran** (`[data-dial]`, `buildDials()`) : chaque chiffre devient une
  colonne 0-9 masquée sur la hauteur d'un caractère, déclenchée au scroll
  (`IntersectionObserver`, seuil 0,6, joué une fois).

  **Le cadran anime une valeur numérique, pas des colonnes.** Les colonnes ne
  sont qu'un affichage : `rendre(d, valeur, pose)` place chacune d'après le rang
  décimal. C'est ce qui permet des comportements différents sans toucher au
  balisage, seule la courbe change. Piloté en `requestAnimationFrame` et non par
  une transition CSS : un dépassement amorti ne s'écrit pas avec une Bézier.

  **Trois comportements, un par nature de mesure.** Ne pas les uniformiser, la
  différence est le propos.
  | Valeur | Mode | Comportement |
  |---|---|---|
  | `40 lb` | `balance` | monte à 44, redescend à 39,5, oscille et se pose à 40 |
  | `11:28`, `3:27`, `48:00` | `chrono` | part très vite, longue décélération |
  | `8 849 m` | `altim` | montée régulière qui ne ralentit qu'à l'approche |
  | `6`, `36` | *(aucun)* | pas de `data-dial`, texte statique |

  **Deux mécaniques de colonne, et il ne faut pas les confondre.**
  - *Colonne lente* (celle qu'on lit) : elle suit la valeur réelle et ne tourne
    qu'au report, sur les dix derniers pour cent de son intervalle, comme un
    tambour entraîné par un ergot. C'est ce qui rend le mouvement crédible.
  - *Colonne rapide* : si suivre la valeur la ferait défiler à plus de 1,2 cran
    par image, elle est bornée à quatre tours et atterrit sur son chiffre. Sur
    `8 849 m` la colonne des unités traversait 49 crans par image, soit cinq
    tours entre deux rafraîchissements : ça scintille, ça ne tourne pas.

  **Le piège à ne jamais réintroduire.** Une première version faisait rouler
  toutes les colonnes en continu puis les remettait au net sur les 15 derniers
  pour cent. Ça paraît anodin et c'est faux : à ce moment-là les colonnes hautes
  sont à mi-course (sur `11:28`, les dizaines valent 2,79) et le rattrapage les
  fait **reculer** de 0,79 em. Résultat, un faux rebond de balance plaqué sur
  tous les cadrans, en lutte avec le mouvement en avant, donc saccadé. La
  formule actuelle est monotone par construction : une colonne ne recule que si
  la valeur recule, ce qui n'arrive que sur le mode balance, où c'est voulu.

  Les heures s'écrivent avec deux-points (`11:28`, `48:00`) et non `11 h 28` :
  ça accentue la lecture en compteur. Le `48:00` de la death zone a perdu son `+`
  au passage, la nuance « plus de 48 heures » reste portée par le paragraphe
  au-dessus. C'est un choix assumé : quatre chiffres au lieu de deux donnent un
  bien meilleur cadran.

  Cinq points à ne pas défaire :
  0. **La colonne compte onze cases, 0 à 9 plus un 0 de bouclage.** À la position
     10 elle montre le même glyphe qu'à la position 0 : le passage se fait sans
     saut visible. Retirer la onzième case ferait clignoter chaque report.
  1. **Le texte réel est doublé dans un `.vh` hors écran.** Sans lui, un lecteur
     d'écran annonce la bande entière, soit vingt et un chiffres au lieu d'un.
     Le cadran lui-même est en `aria-hidden`.
  2. **La valeur en clair vit dans un `WeakMap`, plus dans le DOM.** Une fois le
     cadran construit, `textContent` ne vaut plus rien. `buildDials()` relit le
     DOM seulement si l'élément ne contient pas déjà de cadran, ce qui est le cas
     juste après une bascule de langue.
  3. **`buildDials()` est appelé à la fin de `setLang()`**, jamais avant la
     capture du français : sinon c'est le balisage du cadran qui serait mémorisé
     comme version française et la bascule ne saurait plus revenir.
  4. **`.asc .st>div>span` et pas `.asc .st span`.** Le cadran met des `span`
     dans le `b` ; un sélecteur descendant large leur collerait le style du
     libellé, 9,5 px en gris.

  Deux endroits volontairement sans cadran : les pastilles sur les photos
  (`.asc .alt`), dont le conteneur est en `align-items:baseline` alors qu'une
  boîte en `overflow:hidden` a une ligne de base synthétisée, ce qui décalerait
  le nombre par rapport à son libellé ; et les chiffres de l'app dans le
  téléphone, où animer du texte force une re-rastérisation de l'écran à chaque
  image (piège n°4 du téléphone 3D).
- **Cartes programmes** : un clic (ou Entrée / Espace) retourne la carte et révèle
  l'approche au dos, `Échap` la referme. L'invite au recto est `Découvrir`,
  le libellé du verso reste `L'approche` (il nomme le contenu, il n'appelle pas
  le clic). Un clic sur un lien du dos suit le lien
  au lieu de retourner la carte.
- **VSL** : autoplay muet au chargement, son au premier clic n'importe où,
  passage automatique en mini-fenêtre en haut à droite quand on scrolle au-delà,
  bouton de fermeture. **La source vidéo n'est pas encore branchée** :
  ajouter `<source src="assets/video/vsl.mp4" type="video/mp4">` dans `#vid`.

## À faire

- [ ] Brancher la vraie VSL (format reel 9:16)
- [x] Remplacer les photos par des versions haute résolution
      (sources dans `Photos Xavier/`, exports web dans `assets/img/`)
- [ ] Créer les 3 landing pages produits (structure ecom, prix, FAQ, checkout)
- [ ] Shooting photo hero art-dirigé (le vrai palier de qualité restant)
- [ ] Intégration Shopify : sections Liquid + app d'abonnement
