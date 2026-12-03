/* Marvin Habitat : effets propres au projet. Le socle gère l'ouverture, le voile, l'en-tête, le menu,
   les mesures et la bibliothèque d'effets (titres en lignes, cascade, parallaxe, plein écran, mots géants, trace).
   Effets du plan (data-effet) : rangs-ardoise, pose-ardoise, reflet-toit, ardoises-bord, coup-de-rouleau,
   rouleau-bandeau, goutte-gouttiere, plan-rennes. */
import { demarrer, boucle, versObjet } from './socle/index.js?v=2';
import { init as initFormulaire } from './modules/fpe.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const petit = () => window.matchMedia('(max-width: 760px)').matches;

/* ---------- Premier écran de chaque page : titre ligne à ligne, puis le reste. ---------- */
const PREMIERS = '.ouv-texte > .surtitre, .devis-tete > .surtitre, .ouv-intro, .ouv-actions, .ouv-info, .devis-tete > .note';
function premierEcran(tl, t0) {
  const lignes = $$('.ouv-titre .ouv-ligne');
  if (lignes.length) tl.fromTo(lignes, { yPercent: 115, y: 0 }, { yPercent: 0, y: 0, duration: 0.8, stagger: 0.11, ease: 'power3.out' }, t0);
  const autres = $$(PREMIERS);
  if (autres.length) tl.fromTo(autres, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out' }, t0 + 0.15);
  const bord = $$('.bord-rangs span');
  if (bord.length) tl.fromTo(bord, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.05, ease: 'back.out(1.6)' }, t0 + 0.25);
}

/* ---------- Façades : bandeau révélé d'un coup de rouleau (effet long : lancé hors de la ligne de temps de l'intro). ---------- */
function rouleauBandeau() {
  const cadre = $('.bandeau-cadre');
  if (!cadre || !gsap) return;
  const media = $('.bandeau-media', cadre), rouleau = $('.rouleau--bandeau', cadre);
  const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } });
  tl.fromTo(media, { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.3 }, 0)
    .fromTo(rouleau, { x: 0, opacity: 1 }, { x: () => cadre.clientWidth, opacity: 1, duration: 1.3 }, 0);
}

/* ---------- Effets liés au défilement ---------- */
/* « Posez le toit » : les rangs de la photo se posent du bas vers le haut au défilement, puis la dernière ardoise
   attend, en bougeant doucement, qu'on la glisse (ou la touche) dans son trou ; le faîtage s'allume. */
function poserLeToit() {
  const section = $('.rangs');
  const scene = $('.toit-scene');
  if (!section || !scene || !ST) return;
  const rangs = $$('.toit-rang', scene).reverse();             /* du bas vers le haut */
  const etapes = $$('.rang-etape', section);
  const place = $('.toit-piece-place', scene), piece = $('.toit-piece', scene), trou = $('.toit-trou', scene);
  const aide = $('[data-toit-aide]'), fini = $('[data-toit-fini]');
  const colonne = () => window.matchMedia('(max-width: 900px)').matches;
  const decalage = () => Math.round(scene.getBoundingClientRect().top - section.getBoundingClientRect().top);
  const tl = gsap.timeline({
    scrollTrigger: {
      /* Ordinateur : la scène est collante, tout se joue pendant qu'elle est entière à l'écran.
         Téléphone : la scène suit le texte, le toit se pose pendant qu'elle traverse l'écran. */
      trigger: section, start: () => (colonne() ? `top+=${decalage()} 88%` : 'top 75%'), end: () => (colonne() ? `top+=${decalage() + scene.offsetHeight} 78%` : 'bottom 135%'), scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: (st) => actif(st.progress), onRefresh: (st) => actif(st.progress),
    },
  });
  tl.fromTo(rangs, { yPercent: -60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, stagger: 0.22, ease: 'power2.out' }, 0)
    .fromTo(place, { autoAlpha: 0, y: -30 }, { autoAlpha: 1, y: 0, duration: 0.4 }, '>-0.1');
  let courant = -1, pose = false;
  function actif(p) {
    const i = pose ? etapes.length - 1 : Math.min(etapes.length - 1, Math.floor(p * etapes.length * 0.999));
    if (i === courant) return;
    courant = i;
    etapes.forEach((e, k) => e.classList.toggle('est-actif', k === i));
  }
  /* L'ardoise flotte tant qu'elle attend (boucle du socle : seulement à l'écran). */
  let tire = false;
  boucle(piece, (dt, t) => {
    if (pose || tire) return;
    gsap.set(piece, { rotation: -7 + Math.sin(t * 1.9) * 3, y: Math.sin(t * 2.3) * 5 });
  });
  /* La pièce bouge seule (le rang de la timeline ne gère que l'apparition de son emplacement) :
     un rafraîchissement de ScrollTrigger ne la ramène donc jamais à son point de départ. */
  const cible = () => {
    const a = place.getBoundingClientRect(), b = trou.getBoundingClientRect();
    return { x: b.left - a.left, y: b.top - a.top, sx: b.width / a.width, sy: b.height / a.height };
  };
  function poser() {
    if (pose) return;
    pose = true;
    const c = cible();
    gsap.killTweensOf(piece);
    gsap.to(piece, { x: c.x, y: c.y, rotation: 0, scaleX: c.sx, scaleY: c.sy, transformOrigin: '0 0', duration: 0.55, ease: 'back.out(1.4)', onComplete: () => {
      /* L'ardoise se fond dans le rang : la photo complète prend le relais, sans raccord visible. */
      trou.classList.add('est-pose');
      gsap.to(piece, { opacity: 0, duration: 0.35, delay: 0.1 });
      scene.classList.add('est-fini');
      piece.setAttribute('aria-disabled', 'true');
      if (aide) aide.textContent = fini ? fini.textContent : '';
      if (fini) fini.hidden = false;
      actif(1);
      etapes.forEach((e) => e.classList.add('est-actif'));
    } });
  }
  /* Glisser au doigt ou à la souris ; un simple appui pose aussi l'ardoise (et Entrée au clavier). */
  let depart = null;
  piece.addEventListener('pointerdown', (e) => {
    if (pose) return;
    tire = true;
    gsap.killTweensOf(piece);
    gsap.set(piece, { rotation: 0, y: 0 });
    depart = { x: e.clientX, y: e.clientY, px: Number(gsap.getProperty(piece, 'x')) || 0, py: 0 };
    piece.setPointerCapture(e.pointerId);
  });
  piece.addEventListener('pointermove', (e) => {
    if (!depart || pose) return;
    gsap.set(piece, { x: depart.px + e.clientX - depart.x, y: depart.py + e.clientY - depart.y });
  });
  const lacherPiece = (e) => {
    if (!depart || pose) { depart = null; tire = false; return; }
    const bouge = Math.hypot(e.clientX - depart.x, e.clientY - depart.y);
    const a = piece.getBoundingClientRect(), b = trou.getBoundingClientRect();
    const proche = Math.hypot((a.left + a.width / 2) - (b.left + b.width / 2), (a.top + a.height / 2) - (b.top + b.height / 2)) < Math.max(70, b.width);
    depart = null;
    if (bouge < 6 || proche) { poser(); return; }
    gsap.to(piece, { x: 0, y: 0, duration: 0.45, ease: 'power3.out', onComplete: () => { tire = false; } });
  };
  piece.addEventListener('pointerup', lacherPiece);
  piece.addEventListener('pointercancel', lacherPiece);
  piece.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); poser(); } });
}

function coupDeRouleau() {
  const cadre = $('.facades .rouleau-cadre');
  if (!cadre || !ST) return;
  const media = $('.rouleau-media', cadre), rouleau = $('.rouleau', cadre);
  const tl = gsap.timeline({ scrollTrigger: { trigger: cadre, start: 'top 85%', end: 'center 50%', scrub: 0.5, invalidateOnRefresh: true } });
  tl.fromTo(media, { clipPath: 'inset(0 100% 0 0 round 14px)' }, { clipPath: 'inset(0 0% 0 0 round 14px)', ease: 'none', duration: 1 }, 0)
    .fromTo(rouleau, { x: 0 }, { x: () => cadre.clientWidth - rouleau.getBoundingClientRect().width / 2, ease: 'none', duration: 1 }, 0)
    .to(rouleau, { autoAlpha: 0, y: -24, duration: 0.14, ease: 'power1.in' }, 0.9);   /* le rouleau se retire : la façade reste nette */
}

function goutteGouttiere() {
  const corps = $('.etapes-corps');
  if (!corps || !ST) return;
  const goutte = $('.goutte', corps);
  const etapes = $$('.etape', corps);
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: corps, start: 'top 80%', end: 'bottom 50%', scrub: 0.5, invalidateOnRefresh: true,
      onUpdate: (st) => passees(st.progress), onRefresh: (st) => passees(st.progress),
    },
  });
  tl.fromTo(goutte, { y: 0 }, { y: () => corps.clientHeight - 24, ease: 'none' });
  function passees(p) {
    etapes.forEach((e, k) => e.classList.toggle('est-passe', p >= (k + 0.1) / etapes.length));
  }
}

function planRennes() {
  const onde = $('.plan-onde');
  if (!onde) return;
  const centre = $('.plan-centre');
  gsap.fromTo(centre, { y: -60 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '.zone', start: 'top 80%', end: 'center 50%', scrub: 0.6 } });
  /* Onde qui pulse autour de Rennes : seulement à l'écran (boucle du socle). */
  boucle(onde, (dt, t) => {
    const p = (t % 1.8) / 1.8;
    gsap.set(onde, { attr: { r: 16 + p * 28 }, opacity: 1 - p });
  });
}

function ardoisesBord() {
  const bord = $('.bord-rangs');
  if (!bord || !ST) return;
  gsap.fromTo(bord, { y: 0 }, { y: -36, ease: 'none', scrollTrigger: { trigger: '.ouv--partage', start: 'top top', end: 'bottom top', scrub: true } });
}

/* Nuancier : chaque bouton pose la teinte d'un calque (murs ou volets) ; « D'origine » retire le calque. */
function nuancier() {
  $$('[data-nuancier]').forEach((nf) => {
    $$('[data-teintes]', nf).forEach((groupe) => {
      const cle = groupe.dataset.teintes;
      groupe.addEventListener('click', (e) => {
        const b = e.target.closest('[data-teinte]');
        if (!b) return;
        $$('[data-teinte]', groupe).forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
        if (b.dataset.teinte) { nf.style.setProperty(`--nf-${cle}`, b.dataset.teinte); nf.setAttribute(`data-${cle}`, ''); }
        else nf.removeAttribute(`data-${cle}`);
      });
    });
  });
}

/* ---------- Formulaire de devis (module de la bibliothèque) ---------- */
async function formulaire() {
  const root = $('[data-module="formulaire-par-etapes"]');
  if (!root) return;
  const sujet = new URLSearchParams(location.search).get('sujet');
  if (sujet) {
    const r = root.querySelector(`input[name="sujet"][value="${CSS.escape(sujet)}"]`);
    if (r) r.checked = true;
  }
  await initFormulaire(root, {});
  root.addEventListener('formulaire:envoye', () => {
    const fin = root.querySelector('.fpe__fin');
    if (fin) requestAnimationFrame(() => fin.scrollIntoView({ block: 'center' }));
  });
}

/* Sur téléphone, la photo du démoussage part d'un cadre plus large : pas d'écran presque vide à son arrivée.
   Posé avant demarrer(), donc avant que la bibliothèque d'effets ne lise data-fx-depart. */
const demoussage = document.querySelector('#demoussage');
if (demoussage && petit()) demoussage.dataset.fxDepart = 'inset(7% 8% 7% 8% round 16px)';

demarrer({
  preparer() {
    if (!gsap) return;
    poserLeToit();
    coupDeRouleau();
    goutteGouttiere();
    planRennes();
    ardoisesBord();
    nuancier();
    formulaire();
  },
  /* Intro (moins de 3 s) : les rangs d'ardoises montent du bas, le faîtage se pose, le nom apparaît,
     puis le logo glisse jusqu'à l'objet d'ouverture et le panneau s'ouvre sur la page. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouv-rang', { y: 320 }, { y: 0, duration: 0.55, stagger: 0.11, ease: 'power2.out' }, 0.05)
      .fromTo('.ouverture-faitage', { scaleX: 0 }, { scaleX: 1, duration: 0.35, ease: 'power2.inOut' }, 0.7)
      .fromTo('.ouverture-logo', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 0.4 }, 0.15)
      .fromTo('.ouverture-nom', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.45 }, 0.25)
      .fromTo('.ouverture-trait', { scaleX: 0 }, { scaleX: 1, duration: 0.45 }, 0.4)
      .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.5)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-trait', { opacity: 0, duration: 0.25 }, 0.92);
    versObjet(tl, { a: 1.0 });
    premierEcran(tl, 1.5);
    if ($('.bandeau-cadre')) tl.call(rouleauBandeau, null, 1.6);
    return tl;
  },
  /* État final (retour arrière, secours) : tout en place, valeurs explicites. */
  etatFinal() {
    if (!gsap) return;
    gsap.set('.ouv-titre .ouv-ligne', { yPercent: 0, y: 0 });
    gsap.set(PREMIERS, { y: 0, opacity: 1 });
    gsap.set('.bord-rangs span', { y: 0, opacity: 1 });
    gsap.set('.bandeau-media', { clipPath: 'inset(0 0% 0 0)' });
    gsap.set('.rouleau--bandeau', { opacity: 1, x: () => $('.bandeau-cadre')?.clientWidth || 0 });
  },
  /* Arrivée par un lien interne : le premier écran se met en place pendant que le voile se retire. */
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    premierEcran(tl, 0.12);
    if ($('.bandeau-cadre')) tl.call(rouleauBandeau, null, 0.3);
  },
});
