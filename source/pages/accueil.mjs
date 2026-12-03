/* Accueil de Marvin Habitat : ouverture plein cadre, trois métiers, le toit rang par rang (scène signature),
   démoussage en plein écran, façades au coup de rouleau, petits travaux, plan de Rennes, déroulé le long
   d'une gouttière, appel final. Chaque section a un effet au défilement, visible aussi sur téléphone. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appel, picto, im } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

/* Toiture dessinée : rangs d'ardoises sur un versant, posés au défilement du bas vers le haut. */
function toitDessine(c) {
  const rangs = [];
  const n = 9, sw = 62, rh = 44, pas = 30;
  for (let r = 0; r < n; r++) {
    const y = 470 - rh - r * pas;
    const off = (r % 2) * sw / 2;
    const items = [];
    for (let x = -sw + off; x < 640 + sw; x += sw) {
      const t = ['#41505C', '#384652', '#4A5966'][(((r * 7 + Math.round(x / sw)) % 3) + 3) % 3];
      items.push(`<rect x="${x + 1.5}" y="${y}" width="${sw - 3}" height="${rh + 14}" rx="3" fill="${t}" stroke="#1C252C" stroke-width="1.5"/><rect x="${x + 4}" y="${y + 2}" width="${sw - 8}" height="2" rx="1" fill="#6C7B86"/>`);
    }
    rangs.push(`<g class="toit-rang" data-rang="${r}">${items.join('')}</g>`);
  }
  return html`<svg class="toit-svg" viewBox="0 0 640 520" role="img" aria-label="${c.s('accueil.rangs.dessin')}">
    <defs><clipPath id="versant"><path d="M0 520 V110 L640 30 V520 Z"/></clipPath></defs>
    <g clip-path="url(#versant)"><rect width="640" height="520" fill="#2A3640"/><path d="M0 520 V110 L640 30 V520 Z" fill="none" stroke="#3A4752" stroke-width="2"/>${brut(rangs.join(''))}</g>
    <path class="toit-faitage" d="M0 110 L640 30" stroke="#F26B30" stroke-width="7" stroke-linecap="round"/>
    <path class="toit-gouttiere" d="M-10 506 H650" stroke="#9AA6AE" stroke-width="12" stroke-linecap="round"/>
  </svg>`;
}

/* Plan schématique de Rennes : rocade, Vilaine, centre. Tracés au défilement. */
function planRennes(c) {
  return html`<svg class="plan-svg" viewBox="0 0 600 460" role="img" aria-label="${c.s('accueil.zone.plan')}">
    <path class="plan-vilaine" data-fx-trait d="M10 330 C 90 300, 150 270, 220 262 S 330 250, 370 236 S 470 200, 590 210" fill="none" stroke="#6E8FA6" stroke-width="7" stroke-linecap="round"/>
    <path class="plan-rocade" data-fx-trait d="M300 72 C 392 70, 470 112, 492 190 C 512 262, 478 336, 404 372 C 336 404, 252 404, 188 370 C 120 334, 96 262, 112 196 C 130 124, 208 74, 300 72 Z" fill="none" stroke="#C9D0D4" stroke-width="5" stroke-dasharray="1 0"/>
    <g class="plan-routes" stroke="#56636E" stroke-width="2.5" fill="none" stroke-linecap="round">
      <path data-fx-trait d="M300 230 L300 20"/><path data-fx-trait d="M300 230 L590 120"/><path data-fx-trait d="M300 230 L560 430"/><path data-fx-trait d="M300 230 L60 440"/><path data-fx-trait d="M300 230 L10 120"/>
    </g>
    <g class="plan-centre"><circle class="plan-onde" data-effet="plan-rennes" cx="300" cy="230" r="16" fill="none" stroke="#F26B30" stroke-width="3"/><circle cx="300" cy="230" r="11" fill="#F26B30"/></g>
    <text x="318" y="222" class="plan-nom">${c.t('accueil.zone.rennes')}</text>
    <text x="470" y="96" class="plan-legende">${c.t('accueil.zone.rocade')}</text>
    <text x="40" y="360" class="plan-legende">${c.t('accueil.zone.vilaine')}</text>
  </svg>`;
}

export default (c) => html`
<section class="ouv ouv--accueil ecran" id="debut">
  ${im(c, 'grok/accueil-ouverture', { classe: 'ouv-fond', priorite: true, sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6" data-boucle-css' })}
  <div class="ouv-voile" aria-hidden="true"></div>
  <div class="conteneur ouv-texte">
    <p class="surtitre masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.ouv.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.ouv.t1')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.ouv.t2')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('accueil.ouv.t3a')}<em>${c.t('accueil.ouv.t3b')}</em>${c.t('accueil.ouv.t3c')}</span></span></h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('accueil.ouv.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">
      ${c.lien('devis', { classe: 'bouton', texte: c.t('accueil.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <a class="lien-fleche masque-ecran-tres-bas" href="#metiers">${c.t('accueil.ouv.secondaire')}</a>
    </p>
    <p class="ouv-info" data-anime="gsap" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('commun.ville')}</p>
  </div>
</section>

<section class="metiers conteneur" id="metiers">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('accueil.metiers.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.metiers.titre')}</h2>
    <p class="tete-texte" data-anime>${c.t('accueil.metiers.texte')}</p>
  </div>
  <div class="metiers-grille">
    ${c.donnees.metiers.map((m, i) => html`<article class="metier" style="--decale:${i}">
      <a class="metier-lien" href="${c.url(m.cle)}" data-libelle="${c.libelle(m.cle)}">
        ${im(c, m.image, { classe: 'metier-media', sizes: '(max-width: 760px) 100vw, 33vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <span class="metier-num" aria-hidden="true">0${i + 1}</span>
        <h3 data-anime style="--delai:${i * 0.1}s">${m.titre}</h3>
        <p data-anime style="--delai:${i * 0.1 + 0.08}s">${m.texte}</p>
        <span class="lien-fleche" data-anime style="--delai:${i * 0.1 + 0.14}s">${m.lien}</span>
      </a>
    </article>`)}
  </div>
</section>

<section class="rangs" id="rang-par-rang" data-effet="rangs-ardoise">
  <div class="conteneur rangs-grille">
    <div class="rangs-dessin" data-collant-rangs>${toitDessine(c)}</div>
    <div class="rangs-texte">
      <p class="surtitre" data-anime>${c.t('accueil.rangs.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.rangs.titre')}</h2>
      <p class="tete-texte" data-anime>${c.t('accueil.rangs.texte')}</p>
      <ol class="rangs-etapes">
        ${c.donnees.rangs.map((r, i) => html`<li class="rang-etape" data-etape-rang="${i}"><span class="rang-num" aria-hidden="true">${i + 1}</span><div><h3>${r.titre}</h3><p>${r.texte}</p></div></li>`)}
      </ol>
      <p data-anime>${c.lien('toiture', { classe: 'bouton', texte: c.t('accueil.rangs.lien') })}</p>
    </div>
  </div>
</section>

<section class="plein" id="demoussage" data-fx="plein-ecran" style="--fx-longueur:200svh" data-fx-depart="inset(14% 18% 14% 18% round 18px)">
  <div data-collant>
    ${im(c, 'grok/demoussage', { attrs: 'data-fx-cible', sizes: '100vw' })}
    <p class="plein-mots" aria-hidden="true"><span>${c.t('accueil.demoussage.g')}</span> <span>${c.t('accueil.demoussage.d')}</span></p>
    <h2 class="visuellement-cache">${c.t('accueil.demoussage.g')} ${c.t('accueil.demoussage.d')}</h2>
    <div class="plein-legende" data-fx-apres><p>${c.t('accueil.demoussage.legende')}</p>${c.lien('toiture', { ancre: 'nettoyage', classe: 'bouton', texte: c.t('accueil.demoussage.lien') })}</div>
  </div>
</section>

<section class="facades conteneur" id="facades">
  <div class="facades-texte">
    <p class="surtitre" data-anime>${c.t('accueil.facades.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.facades.titre')}</h2>
    <p data-anime>${c.t('accueil.facades.texte')}</p>
    <ul class="liste-traits" data-anime="cascade">
      <li>${c.t('accueil.facades.l1')}</li><li>${c.t('accueil.facades.l2')}</li><li>${c.t('accueil.facades.l3')}</li><li>${c.t('accueil.facades.l4')}</li>
    </ul>
    <p data-anime>${c.lien('facades', { classe: 'lien-fleche', texte: c.t('accueil.facades.lien') })}</p>
  </div>
  <div class="rouleau-cadre" data-effet="coup-de-rouleau">
    ${im(c, 'grok/accueil-facade', { classe: 'rouleau-media', sizes: '(max-width: 760px) 100vw, 55vw' })}
    <svg class="rouleau" viewBox="0 0 90 220" aria-hidden="true" data-audit-ignorer><rect x="8" y="4" width="74" height="34" rx="17" fill="#F4F3EF" stroke="#1F2830" stroke-width="3"/><path d="M45 38 V70 H64 V210" fill="none" stroke="#1F2830" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="56" y="150" width="16" height="66" rx="6" fill="#F26B30"/></svg>
  </div>
</section>

<section class="petits conteneur" id="petits-travaux">
  <div class="tete-section tete-section--ligne">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.petits.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.petits.titre')}</h2>
    </div>
    <p class="tete-texte" data-anime>${c.t('accueil.petits.texte')}</p>
  </div>
  <ul class="petits-grille" data-anime="cascade">
    ${c.donnees.petits.map((p) => html`<li class="petit">${picto(p.cle)}<h3>${p.titre}</h3><p>${p.texte}</p></li>`)}
  </ul>
  <p class="petits-lien" data-anime>${c.lien('entretien', { classe: 'lien-fleche', texte: c.t('accueil.petits.lien') })}</p>
</section>

<section class="zone" id="zone">
  <div class="conteneur zone-grille">
    <div class="zone-texte">
      <p class="surtitre" data-anime>${c.t('accueil.zone.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.zone.titre')}</h2>
      <p data-anime>${c.t('accueil.zone.texte')}</p>
      <p data-anime>${c.lien('devis', { classe: 'bouton', texte: c.t('accueil.zone.action') })}</p>
    </div>
    <div class="zone-plan" data-fx="trace" data-visuel>${planRennes(c)}</div>
  </div>
</section>

<section class="etapes conteneur" id="etapes">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('accueil.etapes.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.etapes.titre')}</h2>
    <p class="tete-texte" data-anime>${c.t('accueil.etapes.texte')}</p>
  </div>
  <div class="etapes-corps" data-effet="goutte-gouttiere">
    <svg class="gouttiere-svg" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true" data-visuel><path class="gouttiere-trait" d="M0 14 H1000" stroke="#9AA6AE" stroke-width="10" stroke-linecap="round"/><path d="M0 9 H1000" stroke="#D5DBDE" stroke-width="2"/></svg>
    <span class="goutte" aria-hidden="true"></span>
    <ol class="etapes-liste">
      ${c.donnees.etapes.map((e, i) => html`<li class="etape"><span class="etape-num" aria-hidden="true">${i + 1}</span><h3>${e.titre}</h3><p>${e.texte}</p></li>`)}
    </ol>
  </div>
</section>

${appel(c)}
`;
