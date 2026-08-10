# Héberger The Hybrid Method sur GHL

Deux fichiers, au choix selon ce que GHL te laisse faire.

| Fichier | Quand l'utiliser |
|---|---|
| `hybrid-method.html` | page vierge en **code personnalisé complet** (avec `<html>`, `<head>`, `<body>`) |
| `hybrid-method-bloc.html` | **élément de code** posé dans une section (style + balisage + scripts seulement) |

Les deux contiennent le CSS et le JS en clair. Il n'y a **rien d'autre à héberger que les images**.

---

## 1. Héberger les 11 images

| Fichier | Poids |
|---|---|
| `asc-01-transformation.jpg` | 211 Ko |
| `asc-02-endurance.jpg` | 339 Ko |
| `asc-03-altitude.jpg` | 439 Ko |
| `asc-04-everest.jpg` | 416 Ko |
| `cta-wide.jpg` | 303 Ko |
| `hero-summit-mob.jpg` | 317 Ko |
| `hero-summit.jpg` | 409 Ko |
| `prog-alpiniste.jpg` | 321 Ko |
| `prog-athlete-hybride.jpg` | 489 Ko |
| `prog-muscle-lean.jpg` | 348 Ko |
| `prog-perte-de-poids.jpg` | 282 Ko |
| **total** | **3,8 Mo** |

Elles sont dans `assets/img/`. Deux options :

- **médiathèque GHL** : téléverse les 11, récupère le préfixe d'URL commun ;
- **le dépôt que tu utilises déjà** (`jerome4432/hybrid-assets`) : pousse-les et sers-les par
  `https://cdn.jsdelivr.net/gh/jerome4432/hybrid-assets@SHA/`.
  Épingle un sha, pas `@main` : jsDelivr garde `@main` en cache pendant des heures.

## 2. Un seul rechercher-remplacer

Dans le fichier choisi, remplace **`assets/img/`** par ton préfixe, barre oblique finale comprise.
17 occurrences pour 11 fichiers : le hero est servi par `<picture>`, ses sources apparaissent plusieurs fois.

## 3. Vérifier que le collant tient

**Toute la chorégraphie de la page repose sur `position:sticky`** : le rideau du hero, la scène des
quatre chapitres, la sortie vers la section méthode. Un seul conteneur du constructeur en
`overflow:hidden`, `transform`, `filter`, `backdrop-filter` ou `contain` et **plus rien ne colle**.
Mesuré : avec un `overflow:hidden` sur un parent, `.hero` part à -422 px au lieu de rester à 0.

Colle ceci dans la console de l'aperçu GHL. Il remonte toute la chaîne des ancêtres et nomme le coupable.

```js
(()=>{const c=[];
for(const sel of ['.heropiste','.hero','.ascpiste','.ascscene']){
 let n=document.querySelector(sel); if(!n){c.push(sel+' ABSENT');continue;}
 for(let a=n.parentElement;a&&a!==document.documentElement;a=a.parentElement){
  const s=getComputedStyle(a),m=[];
  if(s.transform!=='none')m.push('transform');
  if(s.overflow==='hidden'||s.overflowY==='hidden')m.push('overflow:hidden');
  if(s.filter!=='none')m.push('filter');
  if(s.backdropFilter!=='none')m.push('backdrop-filter');
  if(s.contain!=='none')m.push('contain');
  if(m.length)c.push(sel+' < '+a.tagName.toLowerCase()+(a.className?'.'+String(a.className).split(' ')[0]:'')+' : '+m.join(', '));
 }}
console.log(c.length?c.join('\n'):'AUCUN, le collant fonctionnera');})()
```

S'il remonte quelque chose, deux sorties : neutraliser le conteneur fautif par une règle CSS
(`.la-classe{overflow:visible;transform:none}`), ou servir la page hors du constructeur, sur un
hébergement statique pointé par un sous-domaine.

## 4. Ce qui reste chargé depuis l'extérieur

| Ressource | Origine |
|---|---|
| Inter et Chivo Mono | `fonts.googleapis.com` |
| `model-viewer` (téléphone 3D) | `ajax.googleapis.com` |
| `phone.glb` et les 4 captures d'écran | `cdn.jsdelivr.net` |

Rien à faire, mais si GHL applique une politique de sécurité de contenu, ces trois domaines doivent
être autorisés.

## 5. Détails à ne pas oublier

- **Variante bloc** : le titre de page, la meta description et l'attribut `lang` ne sont pas dans le
  fichier, ils se règlent dans les paramètres de la page GHL.
- La page pose des règles sur `html` et `body` (`overflow-x:clip`, `scroll-snap-type`). Elles
  s'appliquent globalement : si GHL en pose d'autres, elles peuvent entrer en conflit.
- Le poster du téléphone est intégré en `data:` URI, il n'y a pas de fichier SVG à héberger.
- Vérifié en navigateur : les deux fichiers se comportent à l'identique de l'original à 390 px et
  1440 px, y compris à l'intérieur d'un conteneur, sans erreur console ni requête en échec.
- **Non vérifiable ici : iOS Safari.** Le collant et le `clip-path` animé y divergent de Chrome.
