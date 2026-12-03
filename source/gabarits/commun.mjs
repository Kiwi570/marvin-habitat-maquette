/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile.
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README). */
import { html, brut } from '../../outils/gabarit.mjs';

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const autres = c.alternatives(cle);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
${autres.length > 1 ? autres.map((a) => html`<link rel="alternate" hreflang="${a.l}" href="${c.abs(a.url)}">\n`) : ''}${autres.length > 1 ? html`<link rel="alternate" hreflang="x-default" href="${c.abs(c.alternatives(cle)[0].url)}">` : ''}
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${(c.site.polices || []).map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="${c.l === 'fr' ? 'fr_FR' : c.l === 'en' ? 'en_GB' : c.l}">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
</head>`;
}

function entete(c) {
  const autreLangue = c.alternatives(c.page.cle).filter((a) => a.l !== c.l);
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" data-libelle="${c.libelle('accueil')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo.svg" alt="" width="36" height="36"><span class="entete-nom">Marvin <b>Habitat</b></span>
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil' && k !== (c.site.actionEntete && c.site.actionEntete.page)).map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div class="entete-actions">
      ${autreLangue.map((a) => html`<a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}" aria-label="${c.s('commun.langueAutre')}">${a.l}</a>`)}
      ${c.site.actionEntete ? html`<a class="bouton" href="${c.url(c.site.actionEntete.page, c.site.actionEntete.ancre || '')}" data-libelle="${c.libelle(c.site.actionEntete.page)}">${c.t('commun.actionEntete')}</a>` : ''}
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}</li>`)}</ul>
  <p class="menu-pied"><a class="bouton" href="${c.url('devis')}" data-libelle="${c.libelle('devis')}">${c.t('commun.actionEntete')}</a><span>${c.t('commun.ville')}</span></p>
  ${autreLangue.map((a) => html`<p><a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}">${c.s('commun.langueAutre')}</a></p>`)}
</div>`;
}

function pied(c) {
  return html`<footer class="pied" id="pied">
  <div class="conteneur pied-grille">
    <div class="pied-marque">
      <p class="pied-logo"><img src="/assets/images/logo.svg" alt="" width="44" height="44"><strong>Marvin Habitat</strong></p>
      <p>${c.t('commun.piedTexte')}</p>
      <p>${c.t('commun.ville')}</p>
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <p><strong>${c.t('commun.sommaire')}</strong></p>
      <ul>${navigation(c).map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div>
      <p><strong>${c.t('commun.confort')}</strong></p>
      <p>${c.t('commun.identite')}</p>
      <p class="pied-legal">${c.t('commun.mentions')}<br>${c.t('commun.confidentialite')}</p>
      <ul><li><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></li></ul>
    </div>
  </div>
  <div class="conteneur pied-bas"><p>${c.t('commun.maquette')}</p><p>© Marvin Habitat</p></div>
</footer>`;
}

function barre(c) {
  const a = c.site.actionEntete;
  return html`<div data-barre-fixe>
  ${c.page.cle !== 'accueil' ? html`<a class="bouton bouton--contour" href="${c.url('accueil', 'metiers')}" data-libelle="${c.libelle('accueil')}">${c.t('commun.metiers')}</a>` : html`<a class="bouton bouton--contour" href="#metiers">${c.t('commun.metiers')}</a>`}
  ${a ? html`<a class="bouton" href="${c.url(a.page, a.ancre || '')}" data-libelle="${c.libelle(a.page)}">${c.t('commun.actionEntete')}</a>` : ''}
</div>`;
}

/* Voile : sa forme (glisse, iris, vague, rideau) vient de donnees/site.json (formeVoile) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><img src="/assets/images/logo-clair.svg" alt="" width="56" height="56"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  <svg class="ouverture-rangs" viewBox="0 0 1440 600" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><g class="ouv-rang"><rect x="-147" y="508" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="-141" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="3" y="508" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="9" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="153" y="508" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="159" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="303" y="508" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="309" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="453" y="508" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="459" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="603" y="508" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="609" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="753" y="508" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="759" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="903" y="508" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="909" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1053" y="508" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1059" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1203" y="508" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="1209" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1353" y="508" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1359" y="512" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1503" y="508" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="1509" y="512" width="132" height="3" rx="1.5" fill="#55636F"/></g><g class="ouv-rang"><rect x="-72" y="446" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="-66" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="78" y="446" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="84" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="228" y="446" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="234" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="378" y="446" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="384" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="528" y="446" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="534" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="678" y="446" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="684" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="828" y="446" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="834" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="978" y="446" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="984" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1128" y="446" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1134" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1278" y="446" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="1284" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1428" y="446" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="1434" y="450" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1578" y="446" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1584" y="450" width="132" height="3" rx="1.5" fill="#55636F"/></g><g class="ouv-rang"><rect x="-147" y="384" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="-141" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="3" y="384" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="9" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="153" y="384" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="159" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="303" y="384" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="309" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="453" y="384" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="459" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="603" y="384" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="609" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="753" y="384" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="759" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="903" y="384" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="909" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1053" y="384" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1059" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1203" y="384" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="1209" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1353" y="384" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="1359" y="388" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1503" y="384" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1509" y="388" width="132" height="3" rx="1.5" fill="#55636F"/></g><g class="ouv-rang"><rect x="-72" y="322" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="-66" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="78" y="322" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="84" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="228" y="322" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="234" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="378" y="322" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="384" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="528" y="322" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="534" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="678" y="322" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="684" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="828" y="322" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="834" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="978" y="322" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="984" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1128" y="322" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1134" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1278" y="322" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="1284" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1428" y="322" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="1434" y="326" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1578" y="322" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1584" y="326" width="132" height="3" rx="1.5" fill="#55636F"/></g><g class="ouv-rang"><rect x="-147" y="260" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="-141" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="3" y="260" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="9" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="153" y="260" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="159" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="303" y="260" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="309" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="453" y="260" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="459" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="603" y="260" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="609" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="753" y="260" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="759" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="903" y="260" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="909" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1053" y="260" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="1059" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1203" y="260" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="1209" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1353" y="260" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1359" y="264" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1503" y="260" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="1509" y="264" width="132" height="3" rx="1.5" fill="#55636F"/></g><g class="ouv-rang"><rect x="-72" y="198" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="-66" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="78" y="198" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="84" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="228" y="198" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="234" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="378" y="198" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="384" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="528" y="198" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="534" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="678" y="198" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="684" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="828" y="198" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="834" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="978" y="198" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="984" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1128" y="198" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1134" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1278" y="198" width="144" height="132" rx="5" fill="#34414D" stroke="#161D23" stroke-width="2"/><rect x="1284" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1428" y="198" width="144" height="132" rx="5" fill="#2A3540" stroke="#161D23" stroke-width="2"/><rect x="1434" y="202" width="132" height="3" rx="1.5" fill="#55636F"/><rect x="1578" y="198" width="144" height="132" rx="5" fill="#2E3A45" stroke="#161D23" stroke-width="2"/><rect x="1584" y="202" width="132" height="3" rx="1.5" fill="#55636F"/></g><rect class="ouverture-faitage" x="0" y="192" width="1440" height="7" fill="#F26B30"/></svg>
  <img class="ouverture-logo" src="/assets/images/logo-clair.svg" alt="" width="64" height="64" data-ouverture-objet>
  <p class="ouverture-nom">${c.site.nom}</p>
  <span class="ouverture-trait"></span>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
</body>
</html>`;
}
