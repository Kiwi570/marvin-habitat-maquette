/* Marvin Habitat : effets propres au projet. Le socle gère l'ouverture, le voile, l'en-tête, le menu,
   les mesures et la bibliothèque d'effets (titres en lignes, cascade, parallaxe, plein écran, mots géants, trace).
   Effets du plan (data-effet) : rangs-ardoise, ardoises-bord, coup-de-rouleau, rouleau-bandeau,
   goutte-gouttiere, plan-rennes, nuancier. */
import { demarrer, boucle, versObjet } from './socle/index.js?v=1';
import { init as initFormulaire } from './modules/fpe.js?v=1';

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
    .fromTo(rouleau, { x: 0, opacity: 1 }, { x: () => cadre.clientWidth - 40, opacity: 1, duration: 1.3 }, 0);
}

/* ---------- Effets liés au défilement ---------- */
function rangsArdoise() {
  const section = $('.rangs');
  if (!section || !ST) return;
  const rangs = $$('.toit-rang', section);
  const faitage = $('.toit-faitage', section);
  const etapes = $$('.rang-etape', section);
  gsap.set(faitage, { scaleX: 0 });
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section, start: () => (petit() ? 'top 85%' : 'top 85%'), end: () => (petit() ? 'center 40%' : 'bottom 80%'), scrub: 0.6, invalidateOnRefresh: true,
      onUpdate: (st) => actif(st.progress), onRefresh: (st) => actif(st.progress),
    },
  });
  tl.fromTo(rangs, { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.32, ease: 'power2.out' }, 0)
    .fromTo(faitage, { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.out' }, '>-0.1');
  let courant = -1;
  function actif(p) {
    const i = Math.min(etapes.length - 1, Math.floor(p * etapes.length * 0.999));
    if (i === courant) return;
    courant = i;
    etapes.forEach((e, k) => e.classList.toggle('est-actif', k === i));
  }
}

function rangsAppel() {
  $$('.appel').forEach((section) => {
    const svg = $('.appel-rangs', section);
    if (!svg) return;
    const tl = gsap.timeline({ scrollTrigger: { trigger: section, start: 'top 85%', end: 'top 30%', scrub: 0.6 } });
    tl.fromTo($$('g', svg), { y: 26, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.25, duration: 0.5, ease: 'power2.out' }, 0)
      .fromTo($('.appel-faitage', svg), { scaleX: 0 }, { scaleX: 1, duration: 0.4 }, '>-0.1');
  });
}

function coupDeRouleau() {
  const cadre = $('.rouleau-cadre');
  if (!cadre || !ST) return;
  const media = $('.rouleau-media', cadre), rouleau = $('.rouleau', cadre);
  const tl = gsap.timeline({ scrollTrigger: { trigger: cadre, start: 'top 82%', end: 'center 45%', scrub: 0.5, invalidateOnRefresh: true } });
  tl.fromTo(media, { clipPath: 'inset(0 100% 0 0 round 14px)' }, { clipPath: 'inset(0 0% 0 0 round 14px)', ease: 'none' }, 0)
    .fromTo(rouleau, { x: 0 }, { x: () => cadre.clientWidth, ease: 'none' }, 0);
}

function goutteGouttiere() {
  const corps = $('.etapes-corps');
  if (!corps || !ST) return;
  const goutte = $('.goutte', corps);
  const etapes = $$('.etape', corps);
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: corps, start: 'top 80%', end: 'bottom 55%', scrub: 0.5, invalidateOnRefresh: true,
      onUpdate: (st) => passees(st.progress), onRefresh: (st) => passees(st.progress),
    },
  });
  tl.fromTo(goutte, { x: 0, y: 0 }, { x: () => (petit() ? 0 : corps.clientWidth - 16), y: () => (petit() ? corps.clientHeight - 24 : 0), ease: 'none' });
  function passees(p) {
    etapes.forEach((e, k) => e.classList.toggle('est-passe', p >= (k + 0.15) / etapes.length));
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

function nuancier() {
  const svg = $('.nuancier-svg');
  if (!svg) return;
  $$('[data-teintes]').forEach((groupe) => {
    const prop = groupe.dataset.teintes === 'mur' ? '--nf-mur' : '--nf-volet';
    groupe.addEventListener('click', (e) => {
      const b = e.target.closest('[data-teinte]');
      if (!b) return;
      $$('[data-teinte]', groupe).forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      svg.style.setProperty(prop, b.dataset.teinte);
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

demarrer({
  preparer() {
    if (!gsap) return;
    rangsArdoise();
    rangsAppel();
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
    gsap.set('.rouleau--bandeau', { opacity: 1, x: () => ($('.bandeau-cadre')?.clientWidth || 40) - 40 });
  },
  /* Arrivée par un lien interne : le premier écran se met en place pendant que le voile se retire. */
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline();
    premierEcran(tl, 0.12);
    if ($('.bandeau-cadre')) tl.call(rouleauBandeau, null, 0.3);
  },
});
