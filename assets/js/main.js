// CHIFFRES A CADRAN
  // Chaque suite de chiffres est remplacée par une colonne 0-9 répétée qui
  // descend jusqu'à sa valeur. Défini avant la bascule de langue parce que
  // setLang() appelle buildDials() : un const déclaré plus bas serait dans sa
  // zone morte au premier appel.
  const RAW = new WeakMap();          // valeur en clair, le DOM ne la porte plus
  const DIAL = new WeakMap();         // colonnes + cible, par element
  const DOUX = matchMedia('(prefers-reduced-motion:reduce)');

  // Chaque cadran anime UNE valeur numerique ; les colonnes ne sont qu'un
  // affichage. C'est ce qui permet des comportements differents sans toucher au
  // balisage : seule la courbe change.
  const COURBES = {
    // Balance : montee franche, depassement d'environ 10 %, puis oscillation
    // amortie qui repasse sous la cible avant de s'y poser. C'est le retour
    // d'un flechau, pas un compteur.
    balance:{ duree:2200, f(t,T){
      if(t<.42){ const u=t/.42; return T*1.10*(1-Math.pow(1-u,3)); }
      const u=(t-.42)/.58;
      return T + T*.10*Math.exp(-4.2*u)*Math.cos(5.6*u);   // continu en t=.42
    }},
    // Chronometre et altimetre : vitesse constante, puis freinage. C'est le geste
    // d'un instrument reel. Une simple decroissance exponentielle part en fleche
    // (le chrono demarrait a 36 crans par image, soit trois tours de colonne
    // entre deux rafraichissements) et ca se lit comme un scintillement, pas
    // comme une rotation. Le palier tient la vitesse dans le lisible.
    chrono:{ duree:2600, f:palier(.55,.72,3)   },   // freinage court et sec
    altim: { duree:3000, f:palier(.78,.90,2.4) },   // longue montee, arret doux
  };
  // part : fraction du temps a vitesse constante. atteint : fraction de la cible
  // atteinte a la fin de ce palier. frein : durete du freinage ensuite.
  function palier(part, atteint, frein){
    return function(t,T){
      if(t<part) return T*atteint*(t/part);
      const u=(t-part)/(1-part);
      return T*(atteint+(1-atteint)*(1-Math.pow(1-u,frein)));
    };
  }

  function esc(s){ return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  // Mecanique d'un compteur reel, et il n'y en a qu'une qui tienne.
  // La colonne des unites tourne en continu : c'est la roue rapide.
  // Les colonnes superieures ne bougent qu'au report, sur les dix derniers pour
  // cent de leur intervalle, exactement comme un tambour entraine par un ergot.
  //
  // Ne pas remplacer ca par un roulement continu sur toutes les colonnes suivi
  // d'une remise au net : la valeur finale les laisse a mi-course (8849 met les
  // milliers a 8,849) et le rattrapage les fait RECULER en fin d'animation, ce
  // qui plaque un faux rebond de balance sur tous les cadrans. C'est le defaut
  // qui a ete corrige ici.
  //
  // Cette formule est monotone : la position ne recule que si la valeur recule,
  // ce qui n'arrive que sur le mode balance, ou c'est justement voulu.
  const TOURS = 4;        // tours max d'une colonne bornee
  const SEUIL = 1.2;      // crans par image au-dela desquels on borne

  function rendre(d, v){
    const n = d.cols.length;
    v = Math.max(0, v);
    const prog = d.cible ? v/d.cible : 1;
    for(let i=0;i<n;i++){
      const rang = Math.pow(10, n-1-i);
      let pos;
      if(d.borne[i]){
        // Colonne trop rapide pour etre suivie a l'image : on lui fait faire un
        // nombre de tours borne et atterrir sur son chiffre. Elle reste lisible
        // comme une rotation au lieu de scintiller.
        pos = prog * ((Math.floor(d.cible/rang) % 10) + TOURS*10);
      } else if(i === n-1){
        pos = v % 10;                                   // roue rapide, continue
      } else {
        const q = v/rang, e = Math.floor(q), f = q-e;
        pos = (e % 10) + (f > .9 ? (f-.9)*10 : 0);      // report sur le dernier dixieme
      }
      d.cols[i].style.transform = 'translateY(-'+(((pos%10)+10)%10)+'em)';
    }
  }

  const dialObs = new IntersectionObserver(e=>e.forEach(x=>{
    if(!x.isIntersecting) return;
    dialObs.unobserve(x.target);
    const d = DIAL.get(x.target);
    if(!d) return;
    if(DOUX.matches){ rendre(d, d.cible); return; }      // pas d'animation, valeur posee
    const t0 = performance.now();
    (function pas(now){
      const t = Math.min(1,(now-t0)/d.duree);
      rendre(d, t===1 ? d.cible : d.f(t,d.cible));
      if(t<1) requestAnimationFrame(pas);
    })(t0);
  }),{threshold:.6});

  function buildDials(){
    document.querySelectorAll('[data-dial]').forEach(el=>{
      // Après une bascule de langue l'élément a été repeuplé en texte brut, on
      // le relit. Sinon il contient encore le cadran, dont la valeur n'est plus
      // lisible dans le DOM : elle vient du WeakMap.
      const raw = el.querySelector('.dial') ? RAW.get(el) : el.textContent.trim();
      if(!raw) return;
      RAW.set(el, raw);

      const mode = COURBES[el.dataset.dial] || COURBES.chrono;
      let html = '<span class="vh">'+esc(raw)+'</span><span class="dial" aria-hidden="true">';
      let chiffres = '';
      raw.split(/(\d)/).forEach(part=>{
        if(!part) return;
        if(/^\d$/.test(part)){
          chiffres += part;
          // 0 a 9 plus un 0 de bouclage : a la position 10 la colonne montre le
          // meme glyphe qu'a la position 0, le passage se fait sans saut.
          let bande = '';
          for(let i=0;i<10;i++) bande += '<span>'+i+'</span>';
          html += '<span class="reel"><span class="strip">'+bande+'<span>0</span></span></span>';
        } else {
          html += '<span class="fix">'+esc(part)+'</span>';
        }
      });
      el.innerHTML = html+'</span>';

      if(!chiffres) return;                     // valeur sans chiffre : rien a animer
      const cols = [...el.querySelectorAll('.strip')], cible = +chiffres;
      const images = mode.duree/16.7;
      // une colonne est bornee si suivre la valeur reelle la ferait defiler plus
      // vite que l'oeil et l'ecran ne suivent. Les colonnes lentes, celles qu'on
      // lit vraiment, gardent la mecanique de report.
      const borne = cols.map((_,i)=> (cible/Math.pow(10, cols.length-1-i))/images > SEUIL);
      const d = {cols, cible, borne, duree:mode.duree, f:mode.f};
      DIAL.set(el, d);
      rendre(d, 0);                             // au repos, le cadran est a zero
      dialObs.observe(el);
    });
  }

  // FR / EN : le français vit dans le HTML, l'anglais dans data-en (data-en-aria
  // pour les libellés d'accessibilité). On capture le français au chargement,
  // avant tout échange : une arrivée directe en anglais l'effacerait sinon, et il
  // n'y aurait plus moyen de revenir.
  const I18N=[...document.querySelectorAll('[data-en]')].map(el=>({el,fr:el.innerHTML,en:el.dataset.en}));
  const I18NA=[...document.querySelectorAll('[data-en-aria]')].map(el=>({el,fr:el.getAttribute('aria-label'),en:el.dataset.enAria}));
  const META={
    fr:"The Hybrid Method by Xavier Ladouceur : entrainement hybride force, endurance et mobilite. Plan adaptatif hebdomadaire.",
    en:"The Hybrid Method by Xavier Ladouceur: hybrid strength, endurance and mobility training. Adaptive weekly plan."
  };
  function setLang(l){
    const en = l==='en';
    I18N.forEach(x=>{x.el.innerHTML = en ? x.en : x.fr;});
    I18NA.forEach(x=>{x.el.setAttribute('aria-label', en ? x.en : x.fr);});
    document.documentElement.lang = l;
    const md=document.getElementById('metadesc');
    if(md) md.setAttribute('content',META[l]);
    document.querySelectorAll('#lang button').forEach(b=>{
      const on = b.dataset.lang===l;
      b.dataset.state = on ? 'active' : 'inactive';
      b.setAttribute('aria-pressed',on);
    });
    try{localStorage.setItem('thm-lang',l);}catch(e){}
    if(typeof poserIndicateur==='function') poserIndicateur();
    buildDials();   // la bascule vient d'écraser les cadrans par du texte brut
  }
  document.querySelectorAll('#lang button').forEach(b=>{
    b.addEventListener('click',()=>setLang(b.dataset.lang));
  });

  // Indicateur glissant du toggle. Position ET largeur sont lues sur le bouton
  // actif, jamais codees en dur : « FR » et « EN » font la meme largeur
  // aujourd'hui, ce ne sera pas vrai du prochain libelle.
  const ind = document.querySelector('.langind');
  function poserIndicateur(){
    if(!ind) return;
    const actif = document.querySelector('#lang button[data-state="active"]');
    if(!actif) return;
    const boite = actif.getBoundingClientRect();
    const base  = ind.parentElement.getBoundingClientRect();
    ind.style.width = boite.width + 'px';
    ind.style.setProperty('--x', (boite.left - base.left) + 'px');
  }
  addEventListener('resize', poserIndicateur, {passive:true});
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(poserIndicateur);

  // CTA d'achat : un seul clic compte. L'attribut porte l'etat, le JS ne
  // touche a aucun style.
  document.querySelectorAll('a.btn[href="#prog"],a.btn.bcta').forEach(b=>{
    b.addEventListener('click',()=>{
      if(b.dataset.loading==='true') return;
      if(b.getAttribute('href')==='#') { b.dataset.loading='true'; }
    });
  });
  // pas de bascule sur navigator.language : l'audience est québécoise, le français
  // est la valeur par défaut. Seul un choix explicite est mémorisé.
  // Les cadrans se construisent après la capture du français, jamais avant :
  // sinon c'est le balisage du cadran qui serait mémorisé comme version française.
  let dep='fr';
  try{ if(localStorage.getItem('thm-lang')==='en') dep='en'; }catch(e){}
  if(dep==='en') setLang('en'); else buildDials();

  // PARALLAXE ET JAUGE DE PROGRESSION
  // Une seule boucle rAF pour les deux, armee par le scroll et desarmee des que
  // l'image est ecrite : rien ne tourne quand la page ne bouge pas. Les elements
  // hors champ ne sont pas calcules, un IntersectionObserver tient la liste des
  // visibles avec 15 % de marge pour que la position soit deja bonne a l'entree.
  const AUSCROLL=[];   // tout ce qui doit reagir au scroll passe par ici
  const PARA=[...document.querySelectorAll('[data-para]')];
  const barre=document.getElementById('barre');
  const vus=new Set();
  let arme=false;

  // getBoundingClientRect() a chaque image forcait un recalcul de mise en page
  // par element et par frame, pendant le scroll, en concurrence avec le rendu
  // WebGL du telephone. La position dans le document est mesuree une seule fois
  // a l'entree et au redimensionnement, puis deduite de scrollY.
  function mesurer(el){
    const r=el.getBoundingClientRect();
    el.__top=r.top+scrollY; el.__h=r.height;
  }
  if(PARA.length){
    const paraObs=new IntersectionObserver(e=>e.forEach(x=>{
      if(x.isIntersecting){ mesurer(x.target); vus.add(x.target); }
      else vus.delete(x.target);
    }),{rootMargin:'15% 0px 15% 0px'});
    PARA.forEach(el=>paraObs.observe(el));
    addEventListener('resize',()=>vus.forEach(mesurer),{passive:true});
  }

  function image(){
    arme=false;
    const h=innerHeight, d=document.documentElement;
    if(!DOUX.matches) for(const el of vus){
      const top=el.__top-scrollY;                 // equivalent a rect.top, sans lecture
      // -1 quand le centre de l'element sort par le haut, +1 quand il entre par
      // le bas, 0 quand il est au milieu de l'ecran
      const p=Math.max(-1,Math.min(1,((top+el.__h/2)-h/2)/((h+el.__h)/2)));
      el.style.setProperty('--py',(p*(+el.dataset.para||0)).toFixed(1)+'px');
    }
    for(const f of AUSCROLL) f();
    if(barre){
      const max=d.scrollHeight-h;
      barre.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,d.scrollTop/max)):0).toFixed(4)+')';
      barre.classList.toggle('on', d.scrollTop>h*.6);
    }
  }
  // BARRE A QUATRE SEGMENTS. p va de 0 a 1 sur l'ensemble : chaque segment se
  // remplit sur son quart. On n'ecrit que --f et data-etat, la couleur et la
  // hauteur du segment actif vivent en CSS.
  // `actif` force un segment a l'etat actif meme s'il est plein : sur un
  // indicateur discret (le telephone) le segment courant est rempli a 100 %, il
  // serait sinon compte comme franchi et perdrait son bleu.
  function poserSegs(bar, p, actif){
    if(!bar) return;
    const segs = bar.children, n = segs.length;
    for(let k=0;k<n;k++){
      const f = Math.min(1, Math.max(0, p*n - k));
      const s = segs[k];
      s.style.setProperty('--f', f.toFixed(3));
      // seuil a .999 et non 1 : un segment plein a 0,9997 restait 'actif', donc
      // affiche en bleu et en 2px alors qu'il est franchi.
      const etat = k === actif ? 'actif' : (f >= .999 ? 'passe' : (f > 0 ? 'actif' : 'avenir'));
      if(s.dataset.etat !== etat) s.dataset.etat = etat;
    }
  }

  // PILOTE DE PISTE COLLANTE. Une seule fonction de progression par section,
  // appelee depuis l'unique boucle de scroll. La valeur est ecrite a chaque
  // image d'apres la position : ce n'est jamais une transition CSS, donc un
  // arret a mi-course reste fige a mi-course.
  const COURBE = t => t < .5 ? 4*t*t*t : 1 - Math.pow(-2*t + 2, 3)/2;
  function brancherVolet(el, phase, appliquer){
    if(!el) return;
    let haut = 0, course = 1;
    const mesurer = () => { const r = el.getBoundingClientRect();
      haut = r.top + scrollY; course = Math.max(1, r.height - innerHeight); };
    mesurer();
    addEventListener('resize', mesurer, {passive:true});
    // will-change seulement pendant que la section est en vue, retire ensuite
    let dedans = false;
    new IntersectionObserver(e=>e.forEach(x=>{
      dedans = x.isIntersecting;
      el.classList.toggle('actif', dedans);
      if(dedans) mesurer();
    }),{rootMargin:'10% 0px 10% 0px'}).observe(el);
    if(DOUX.matches) return;              // etat final pose par la feuille
    AUSCROLL.push(()=>{
      if(!dedans) return;
      const pr = Math.min(1, Math.max(0, (scrollY - haut)/course));
      appliquer(COURBE(Math.min(1, Math.max(0, (pr - phase[0])/(phase[1] - phase[0])))), pr, course);
    });
  }

  // 1. HERO : volet inverse revele du bas vers le haut
  const HERO = document.querySelector('.hero');
  // TROIS TEMPS, sur une course deux fois plus longue (piste de 200svh) :
  //   30 a 42,5 %  le volet monte. En pourcentage c'est plus court qu'avant,
  //                mais la course ayant double la VITESSE EN PIXELS est la
  //                meme : l'etat intermediaire moitie hero moitie panneau
  //                reste sous le quart d'ecran.
  //   42,5 a 60 %  rien ne bouge : le titre de section est seul a l'ecran.
  //                C'est ce temps d'arret qui manquait, la photo commencait a
  //                monter a l'instant meme ou le volet finissait.
  //   60 a 100 %   la photo du chapitre 1 monte par-dessus (voir COURSE_PRE).
  brancherVolet(document.getElementById('heropiste'), [.30,.425], (t, pr)=>{
    HERO.style.setProperty('--hvol',  (100 - 100*t).toFixed(2)+'%');
    HERO.style.setProperty('--hdy',   (-8*t).toFixed(3)+'%');
    HERO.style.setProperty('--hdz',   (1 + .06*t).toFixed(4));
    HERO.style.setProperty('--hdark', (.20*t).toFixed(3));
    // Le bloc de texte parait APRES le rideau, 42,5 a 50 % : il arrive d'un
    // seul morceau, jamais le paragraphe avant son titre.
    HERO.style.setProperty('--hvtx',
      Math.min(1, Math.max(0, (pr - .425) / .075)).toFixed(3));
  });

  // 2. SECTION FINALE : AUCUNE TRANSITION. Elle est posee apres la Q&A comme
  //    un bloc normal. Trois montages ont ete essayes et refuses, voir le CSS.

  // 3. BARRE DU TELEPHONE : c'est le module 3D qui la pilote, parce qu'il est
  //    seul a savoir quand sa rotation d'arrivee se termine. La brancher sur
  //    la boucle de scroll d'ici la laisserait figee sur la derniere valeur lue
  //    tant qu'aucun evenement de scroll n'arrive.
  window.THM_SEGS = poserSegs;

  function demander(){ if(!arme){ arme=true; requestAnimationFrame(image); } }
  addEventListener('scroll',demander,{passive:true});
  addEventListener('resize',demander,{passive:true});
  demander();

  // révélations
  const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target);}}),{threshold:.1, rootMargin:'0px 0px -4% 0px'});
  document.querySelectorAll('[data-r]').forEach(el=>io.observe(el));

  // PISTE DES 4 PANNEAUX : panneau actif et barre de progression.
  // L'actif est celui dont le bord gauche est le plus proche du bord gauche
  // utile de la piste. Lu depuis scrollLeft et non depuis un index : le
  // glissement au doigt s'arrete ou il veut, un index se desynchroniserait.
  function brancherPiste(piste, baro){
    if(!piste || !baro) return;
    const pans = [...piste.children], n = pans.length;
    // Positions mesurees une fois et au redimensionnement : une lecture de mise
    // en page par image pendant le glissement saccaderait le reste de la page.
    let bornes = [], gouttiere = 24;
    const mesurer = () => {
      const base = piste.getBoundingClientRect().left + piste.scrollLeft;
      bornes = pans.map(el => el.getBoundingClientRect().left + piste.scrollLeft - base);
      gouttiere = parseFloat(getComputedStyle(piste).paddingLeft) || 24;
    };
    let arme = false, actif = -1;
    const maj = () => {
      arme = false;
      const max = piste.scrollWidth - piste.clientWidth;
      // Sur desktop la piste n'est plus un defileur : max vaut 0, l'actif
      // retomberait sur le premier panneau et y resterait. C'est le pilote
      // vertical ci-dessous qui prend la main.
      if(max <= 0) return;
      const p = max > 0 ? piste.scrollLeft / max : 0;
      // p vaut 0 sur le premier panneau et 1 sur le dernier : ramene sur les
      // quatre segments, le dernier doit etre plein a l'arrivee.
      poserSegs(baro, (p * (n-1) + 1) / n);
      const cible = piste.scrollLeft + gouttiere;
      let best = 0, d = Infinity;
      bornes.forEach((b,i) => { const e = Math.abs(b - cible); if(e < d){ d = e; best = i; } });
      if(best !== actif){
        pans.forEach((el,i) => el.dataset.active = (i === best) ? 'true' : 'false');
        actif = best;
      }
    };
    piste.addEventListener('scroll', () => { if(!arme){ arme = true; requestAnimationFrame(maj); } }, {passive:true});
    addEventListener('resize', () => { mesurer(); maj(); }, {passive:true});
    mesurer(); maj();
  }
  const navs = [...document.querySelectorAll('.carounav')];
  brancherPiste(document.querySelector('.feats'), navs[0] && navs[0].querySelector('.baro'));
  brancherPiste(document.querySelector('.cards'), navs[1] && navs[1].querySelector('.baro'));

  // LISTE DE LA METHODE SUR DESKTOP : l'actif suit le scroll vertical, et le
  // curseur reprend la main quand il survole un point. Sur mobile c'est
  // brancherPiste, lu depuis scrollLeft, qui s'en charge : les deux ne tournent
  // jamais en meme temps.
  (function(){
    const liste = document.querySelector('.feats');
    if(!liste) return;
    const points = [...liste.children];
    const GRAND = matchMedia('(min-width:1025px)');
    let centres = [], survol = -1;
    // positions mesurees a l'entree et au redimensionnement, jamais par image
    const mesurer = () => { centres = points.map(el=>{
      const r = el.getBoundingClientRect(); return r.top + scrollY + r.height/2; }); };
    const poser = i => points.forEach((el,k)=>{
      const v = k===i ? 'true' : 'false';
      if(el.dataset.active !== v) el.dataset.active = v;
    });
    const suivre = () => {
      if(!GRAND.matches) return;
      if(survol >= 0){ poser(survol); return; }
      // 42 % de la hauteur d'ecran : un peu au-dessus du milieu, la ou l'oeil
      // se pose quand on lit une liste en defilant.
      const ref = scrollY + innerHeight * .42;
      let best = 0, d = Infinity;
      centres.forEach((p,k)=>{ const e = Math.abs(p - ref); if(e < d){ d = e; best = k; } });
      poser(best);
    };
    points.forEach((el,k)=>{
      el.addEventListener('pointerenter', ev=>{
        if(ev.pointerType === 'touch' || !GRAND.matches) return;
        survol = k; poser(k);
      });
    });
    liste.addEventListener('pointerleave', ()=>{ survol = -1; suivre(); });
    mesurer(); AUSCROLL.push(suivre);
    addEventListener('resize', ()=>{ mesurer(); suivre(); }, {passive:true});
    if(GRAND.addEventListener) GRAND.addEventListener('change', ()=>{ mesurer(); suivre(); });
    suivre();
  })();

  // SECTION PARCOURS
  // UNE SEULE fonction de progression pilote tout : clip-path, transform,
  // opacite des textes et remplissage de la barre en derivent.
  // Rien n'est declenche par une duree : si le doigt s'arrete au milieu, le
  // volet reste a mi-hauteur.
  // AUCUNE lecture de mise en page dans la boucle : les positions sont
  // mesurees a l'entree et au redimensionnement, puis deduites de scrollY.
  (function(){
    const asc = document.getElementById('asc');
    if(!asc) return;
    // En mouvement reduit le pilote ne tourne pas du tout. Le neutraliser en
    // CSS ne suffirait pas : les styles inline qu'il pose (clip-path,
    // transform) gagnent contre n'importe quelle regle de feuille.
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const piste  = document.getElementById('ascpiste');
    const photos = [...asc.querySelectorAll('.ascph')];
    const textes = [...asc.querySelectorAll('.chtx')];

    const grad   = asc.querySelector('.ascgrad');
    const rsegs  = asc.querySelector('.ascbar');
    const N = photos.length;

    // le premier texte sert de socle : c'est lui qui donne sa hauteur au bloc,
    // les trois autres sont en absolu par-dessus
    textes[0].classList.add('socle');

    // courbe demandee : cubique entrante puis sortante
    const cb = t => t<.5 ? 4*t*t*t : 1-Math.pow(-2*t+2,3)/2;
    const bornes = (v,a,b)=> v<a?0 : v>b?1 : (v-a)/(b-a);

    // 45 % du maintien du hero : c'est la part de course qui reste apres la
    // fin du volet clair (revele de 30 a 55 %).
    const PISTE_HERO = document.getElementById('heropiste');
    let COURSE_PRE = 1;
    let gy=0, gh=0, vh=innerHeight, marques=[];
    function mesurer(){
      vh = innerHeight;
      // 40 % du maintien du hero : la photo demarre a 60 % de la course, donc
      // apres le temps d'arret sur le titre. Cette valeur et la phase du volet
      // dans brancherVolet sont les deux moities d'un meme reglage, elles
      // doivent bouger ensemble.
      COURSE_PRE = PISTE_HERO
        ? Math.max(1, (PISTE_HERO.getBoundingClientRect().height - vh) * .40)
        : vh;
      const b = piste.getBoundingClientRect();
      gy = b.top + scrollY; gh = b.height;
    }

    function image(){
      arme = false;
      const course = Math.max(1, gh - vh);
      let P = (scrollY - gy) / course;
      P = P<0?0:P>1?1:P;

      // index du chapitre et progression de la transition en cours.
      // Chaque chapitre occupe un quart de la course : moitie de maintien,
      // moitie de transition vers le suivant.
      // cinq creneaux : quatre chapitres, puis la sortie ou la section
      // suivante monte par-dessus. La transition occupe les 40 DERNIERS
      // pourcents du creneau : les 60 premiers portent la choregraphie du
      // titre de section et l'entree du texte de chapitre.
      // LA SORTIE A UNE TAILLE FIXE, elle n'est plus un cinquieme de la course.
      // `.prod` remonte sur exactement une hauteur d'ecran : si on laisse les
      // cinq creneaux egaux, raccourcir la piste la fait demarrer de plus en
      // plus tot et elle finit par recouvrir les derniers chapitres.
      // Les quatre chapitres se partagent donc la course MOINS un ecran, et la
      // sortie occupe le dernier ecran, exactement.
      // vh / course, PAS vh / gh : P est normalise sur la course (gh - vh), pas
      // sur la hauteur de piste. Avec gh au denominateur les bornes de creneau
      // tombaient a cote et le dernier chapitre demarrait trop tard.
      const partSortie = Math.min(.9, vh / course);
      const q = P <= 1 - partSortie
        ? (P / (1 - partSortie)) * N
        : N + (P - (1 - partSortie)) / partSortie;
      let i = Math.floor(q); if(i>N-1) i = N-1;
      const local = Math.min(1, q - Math.floor(q));
      const sortie = (q >= N);
      const dernierChap = (i === N-1);
      let t = (!dernierChap && !sortie && local > .6) ? (local - .6) / .4 : 0;
      const e = cb(t);

      // --- photos : volet montant + derive ---
      // La toute premiere photo est elle aussi revelee par un volet montant,
      // par-dessus le gris de la micro-section : aucune image ne touche une
      // autre image, et rien n'apparait d'un coup.
      // L'ouverture est liee a l'ENTREE de la piste dans le viewport, pas a son
      // collage : sinon la photo n'commence a monter qu'une fois la piste en
      // haut de l'ecran, et on voit un ecran entier de gris vide sous le titre.
      // pre vaut 0 quand le haut de la piste touche le bas du viewport, 1 quand
      // il touche le haut.
      // pre est CHAINE sur le volet du hero, il ne se lit plus sur l'entree de
      // la piste dans le viewport. La scene est superposee au hero colle : la
      // premiere photo doit commencer a monter la ou le volet clair a fini,
      // c'est-a-dire sur les 45 derniers pourcents du maintien du hero, et
      // etre pleine au moment ou il se decolle. Sans ce recalage la photo
      // apparaitrait par-dessus le hero des le premier pixel de defilement.
      const pre = Math.min(1, Math.max(0, 1 - (gy - scrollY) / COURSE_PRE));
      const ouv = (i === 0) ? cb(pre) : 1;

      // le degrade du texte apparait AVEC la photo : seul, il dessinait un
      // panneau sombre sur le gris de la micro-section
      grad.style.opacity = ouv.toFixed(3);

      for(let k=0;k<N;k++){
        const ph = photos[k];
        if(k === i){                                   // sortante (ou seule)
          ph.style.opacity = t < .7 ? 1 : (1 - (t-.7)/.3);
          ph.style.clipPath = (k === 0 && ouv < 1)
            ? 'inset('+((1-ouv)*100).toFixed(2)+'% 0 0 0)' : 'inset(0 0 0 0)';
          ph.style.transform = (k === 0 && ouv < 1)
            ? 'scale('+(1.08-0.08*ouv).toFixed(4)+')'
            : 'translateY('+(-8*e).toFixed(3)+'%) scale('+(1+0.06*e).toFixed(4)+')';
          ph.style.willChange = t>0 ? 'clip-path,transform' : 'auto';
        } else if(k === i+1 && t>0){                   // entrante
          ph.style.opacity = 1;
          ph.style.clipPath = 'inset('+((1-e)*100).toFixed(2)+'% 0 0 0)';
          ph.style.transform = 'scale('+(1.08-0.08*e).toFixed(4)+')';
          ph.style.willChange = 'clip-path,transform';
        } else {
          ph.style.opacity = 0;
          ph.style.willChange = 'auto';
        }
      }

      // --- assombrissement de sortie sur les 40 derniers pourcents du dernier
      //     chapitre : plus aucun ecran intermediaire apres la section ---
      if(sortie){
        const es = cb(local);
        photos[N-1].style.transform =
          'translateY('+(-8*es).toFixed(3)+'%) scale('+(1+0.06*es).toFixed(4)+')';
      }

      // --- titre de section : sur la premiere photo, il remonte et s'efface
      //     sur les 30 premiers pourcents de la scene ---

      // --- textes : sortant sur les 40 premiers pourcents, creux de 40 a 60,
      //     entrant sur les 40 derniers ---
      for(let k=0;k<N;k++){
        const tx = textes[k];
        if(k === i){
          const a = bornes(t, 0, .40);
          const e0 = (k === 0) ? bornes(local, .05, .22) : 1;   // apres le volet
          tx.style.opacity = Math.min(1-a, e0).toFixed(3);
          tx.style.transform = 'translateY('+(-28*a + 28*(1-e0)).toFixed(1)+'px)';
        } else if(k === i+1 && t>0){
          const a = bornes(t, .60, 1);
          tx.style.opacity = a.toFixed(3);
          tx.style.transform = 'translateY('+(28*(1-a)).toFixed(1)+'px)';
        } else {
          tx.style.opacity = 0;
        }
      }

      // --- barre de progression, la meme que partout ailleurs. Le rail
      //     vertical, ses points d'altitude et l'odometre ont ete supprimes :
      //     un seul indicateur sur tout le site. ---
      // (i + local) et non (i + t) : t reste a 0 sur le dernier chapitre, qui
      // n'a pas de suivant vers lequel transiter, et le quatrieme segment ne se
      // remplissait jamais. `local` avance sur toute la duree du creneau.
      poserSegs(rsegs, Math.min(1, (i + (sortie ? 1 : local)) / N));
    }

    let arme = false;
    const demander = ()=>{ if(!arme){ arme = true; requestAnimationFrame(image); } };
    addEventListener('scroll', demander, {passive:true});
    addEventListener('resize', ()=>{ mesurer(); demander(); }, {passive:true});
    mesurer(); image();

    // les photos suivantes sont demandees des le montage : aucune ne doit se
    // charger pendant sa propre transition
    photos.slice(1).forEach(p=>{ p.loading='eager'; p.decode&&p.decode().catch(()=>{}); });
  })();

  // Q&A : une seule reponse ouverte a la fois, la premiere l'est au chargement.
  // L'etat de depart est aussi dans le balisage (class="q open" + aria-expanded),
  // donc rien ne s'anime au premier rendu et la page reste juste sans JS.
  document.querySelectorAll('.qa').forEach(qa=>{
    const tetes=[...qa.querySelectorAll('.qh')];
    const poser=(b,on)=>{
      b.parentElement.dataset.state = on ? 'open' : 'closed';
      b.setAttribute('aria-expanded',on?'true':'false');
    };
    tetes.forEach(b=>{
      b.addEventListener('click',()=>{
        const ouvre=b.parentElement.dataset.state!=='open';
        tetes.forEach(a=>poser(a,false));
        if(ouvre) poser(b,true);
      });
    });
    if(tetes[0]) poser(tetes[0],true);
  });

  // cartes programmes : clic = retournement, l'approche est au dos.
  // Une seule carte retournee a la fois : en ouvrir une referme les autres.
  const CARTES=[...document.querySelectorAll('.card')];
  CARTES.forEach(card=>{
    let minuteur=0;
    const flip=on=>{
      if((card.dataset.state==='back')===on) return;
      if(on) CARTES.forEach(a=>{ if(a!==card) fermer(a); });
      card.dataset.state = on ? 'back' : 'front';
      card.setAttribute('aria-expanded',on);
      // .turning porte l'ombre qui se creuse pendant la rotation, retiree a la
      // fin pour que l'animation puisse rejouer au retournement suivant
      card.classList.add('turning');
      clearTimeout(minuteur);
      minuteur=setTimeout(()=>card.classList.remove('turning'),500);
    };
    card._fermer=()=>flip(false);
    card.addEventListener('click',ev=>{
      if(ev.target.closest('a')) return;                       // le CTA du dos suit son lien
      flip(card.dataset.state!=='back');
    });
    card.addEventListener('keydown',ev=>{
      if(ev.key==='Enter'||ev.key===' '){ev.preventDefault();flip(card.dataset.state!=='back');}
      if(ev.key==='Escape') flip(false);
    });
  });
  function fermer(c){ c._fermer&&c._fermer(); }

  // .ready est posee au SECOND requestAnimationFrame : le premier s'execute
  // avant la premiere image peinte, le second garantit qu'elle l'a ete. Tant
  // qu'elle n'est pas la, aucune transition n'existe sur la carte, donc le
  // premier rendu ne peut rien animer.
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    CARTES.forEach(c=>c.classList.add('ready'));
    // le hero suit la meme regle : aucune transition n'existe avant .ready,
    // et c'est son arrivee qui declenche la revelation en cascade
    const hero=document.querySelector('.hero');
    if(hero) hero.classList.add('ready');
    const asc=document.getElementById('asc');
    if(asc) asc.classList.add('ready');
    document.querySelectorAll('.heropiste').forEach(p=>p.classList.add('ready'));
  }));

  // Une carte retournee revient au recto des qu'elle sort du champ : dans une
  // piste horizontale on la perd de vue sans l'avoir refermee, et on la
  // retrouverait au dos plus tard sans savoir pourquoi.
  if('IntersectionObserver' in window){
    const oeil = new IntersectionObserver(es=>{
      es.forEach(e=>{ if(!e.isIntersecting && e.target.dataset.state==='back') fermer(e.target); });
    }, {threshold:0});
    CARTES.forEach(c=>oeil.observe(c));
  }

  // VSL : autoplay muet, son au premier clic, mini-coin au scroll
  const vid=document.getElementById('vid'), vsl=document.getElementById('vsl'),
        slot=document.getElementById('vslslot'), pipx=document.getElementById('pipx');
  if(vid){
    vid.play&&vid.play().catch(()=>{});
    let closed=false;
    function enableSound(){
      if(!vid.muted) return;
      vid.muted=false; vid.volume=1; vsl.classList.add('on');
      vid.play&&vid.play().catch(()=>{});
    }
    document.addEventListener('click',enableSound,{once:true});
    pipx&&pipx.addEventListener('click',ev=>{ev.stopPropagation();closed=true;vsl.classList.remove('pip');});
    // Le basculement en mini-fenetre lisait la mise en page a CHAQUE evenement
    // de scroll, sans passer par requestAnimationFrame : c'etait la lecture la
    // plus couteuse de la page, et la plus frequente. Position mesuree une fois,
    // decision prise dans la boucle unique.
    let slotBas=null;
    const mesurerSlot=()=>{ slotBas=slot.getBoundingClientRect().bottom+scrollY; };
    mesurerSlot();
    addEventListener('resize',mesurerSlot,{passive:true});
    AUSCROLL.push(()=>{
      if(closed||slotBas===null) return;
      vsl.classList.toggle('pip', slotBas-scrollY<120);
    });
    demander();
  }
