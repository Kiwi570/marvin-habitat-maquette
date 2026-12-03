/* Accueil de Marvin Habitat (v2) : ouverture vivante (reflet sur le toit), trois métiers, « Posez le toit »
   (rangs d'ardoises photographiques + dernière ardoise à glisser), démoussage en plein écran, façades au rouleau
   avec le nuancier sur la vraie photo, petits travaux en photos, Rennes et déroulé d'une demande, appel final.
   Chaque section a un effet au défilement ou qui bouge seul, visible aussi sur téléphone. */
import { html, brut } from '../../outils/gabarit.mjs';
import { appel, im, nuancierPhoto } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/accueil-ouverture-1280.webp' };

/* Rangs de la photo d'ardoises : bornes calées sur les vrais rangs de la photo (outils : bas des ardoises mesuré). */
const BORNES = [0, 11.1, 18.3, 25.5, 33.1, 40.8, 48.5, 55.9, 63.5, 71.0, 78.6, 86.3, 100];
const PHOTO = '/assets/images/grok/appel-ardoise-1280.webp';
function toitPhoto(c) {
  const rangs = [];
  for (let i = 0; i < BORNES.length - 1; i++) {
    const t = BORNES[i], h = BORNES[i + 1] - BORNES[i];
    const style = `z-index:${20 - i};top:${t}%;height:${h.toFixed(2)}%;background-size:auto ${(10000 / h).toFixed(2)}%;background-position:50% ${(t / (100 - h) * 100).toFixed(3)}%`;
    rangs.push(`<span class="toit-rang" data-rang="${i}" data-effet="rangs-ardoise" style="${style}"></span>`);
  }
  /* Trou d'une ardoise dans le 2e rang (11,1 à 18,3 %), de 40 à 60 % de la largeur ; la pièce montre la même partie de la photo. */
  const h1 = BORNES[2] - BORNES[1];
  const piece = `background-image:url(${PHOTO});background-size:auto ${(10000 / h1).toFixed(2)}%;background-position:50% ${(BORNES[1] / (100 - h1) * 100).toFixed(3)}%`;
  return html`<div class="toit-scene">
    <div class="toit-photo" data-visuel role="img" aria-label="${c.s('accueil.rangs.dessin')}" style="--photo:url(${PHOTO})">
      ${brut(rangs.join(''))}
      <span class="toit-trou" style="top:${BORNES[1]}%;height:${h1.toFixed(2)}%"></span>
      <span class="toit-faitage" aria-hidden="true"></span>
      <span class="mention-ia">${c.t('commun.mentionIa')}</span>
    </div>
    <div class="toit-piece-place" data-grille="manipuler retour">
      <button type="button" class="toit-piece" data-effet="pose-ardoise" aria-label="${c.s('accueil.rangs.piece')}" style="${piece}"></button>
    </div>
  </div>
  <p class="toit-aide" data-toit-aide aria-live="polite">${c.t('accueil.rangs.aide')}</p>`;
}

/* Plan schématique de Rennes : rocade, Vilaine, centre. Tracés au défilement. */
function planRennes(c) {
  return html`<svg class="plan-svg" viewBox="0 0 600 440" role="img" aria-label="${c.s('accueil.zone.plan')}">
    <path class="plan-vilaine" data-fx-trait d="M10 318 C 80 300, 150 262, 214 254 S 318 246, 362 228 S 468 196, 590 206" fill="none" stroke="#6E8FA6" stroke-width="7" stroke-linecap="round"/>
    <path class="plan-rocade" data-fx-trait d="M286 66 C 352 58, 420 80, 462 122 C 500 160, 506 214, 494 262 C 480 318, 430 360, 370 378 C 306 398, 232 392, 180 360 C 128 328, 98 276, 104 222 C 110 168, 146 120, 196 92 C 222 78, 254 69, 286 66 Z" fill="none" stroke="#C9D0D4" stroke-width="5"/>
    <g class="plan-routes" stroke="#56636E" stroke-width="2.5" fill="none" stroke-linecap="round">
      <path data-fx-trait d="M300 222 L292 18"/><path data-fx-trait d="M300 222 L590 104"/><path data-fx-trait d="M300 222 L566 420"/><path data-fx-trait d="M300 222 L70 430"/><path data-fx-trait d="M300 222 L12 112"/>
    </g>
    <g class="plan-centre"><circle class="plan-onde" data-effet="plan-rennes" cx="300" cy="222" r="16" fill="none" stroke="#F26B30" stroke-width="3"/><circle cx="300" cy="222" r="11" fill="#F26B30"/></g>
    <text x="318" y="214" class="plan-nom">${c.t('accueil.zone.rennes')}</text>
    <text x="474" y="96" class="plan-legende">${c.t('accueil.zone.rocade')}</text>
    <text x="30" y="352" class="plan-legende">${c.t('accueil.zone.vilaine')}</text>
  </svg>`;
}

export default (c) => html`
<section class="ouv ouv--accueil ecran" id="debut">
  ${im(c, 'grok/accueil-ouverture', { classe: 'ouv-fond', priorite: true, sizes: '100vw', attrs: 'data-iris-centre data-boucle-css' })}
  <span class="ouv-reflet" aria-hidden="true" data-effet="reflet-toit" data-boucle-css data-audit-ignorer></span>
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
  <div class="tete-section tete-section--ligne">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.metiers.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.metiers.titre')}</h2>
    </div>
    <p class="tete-texte" data-anime>${c.t('accueil.metiers.texte')}</p>
  </div>
  <div class="metiers-grille">
    ${c.donnees.metiers.map((m, i) => html`<article class="metier">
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

<section class="rangs" id="rang-par-rang">
  <div class="conteneur rangs-grille">
    <div class="rangs-tete">
      <p class="surtitre" data-anime>${c.t('accueil.rangs.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.rangs.titre')}</h2>
      <p class="tete-texte" data-anime>${c.t('accueil.rangs.texte')}</p>
    </div>
    <div class="rangs-dessin">${toitPhoto(c)}</div>
    <div class="rangs-texte">
      <ol class="rangs-etapes">
        ${c.donnees.rangs.map((r, i) => html`<li class="rang-etape" data-etape-rang="${i}"><span class="rang-num" aria-hidden="true">${i + 1}</span><div><h3>${r.titre}</h3><p>${r.texte}</p></div></li>`)}
      </ol>
      <p class="toit-fini" data-toit-fini hidden>${c.t('accueil.rangs.fini')}</p>
      <p data-anime>${c.lien('toiture', { classe: 'bouton', texte: c.t('accueil.rangs.lien') })}</p>
    </div>
  </div>
</section>

<section class="plein" id="demoussage" data-fx="plein-ecran" data-fx-depart="inset(14% 18% 14% 18% round 18px)" style="--fx-longueur:170svh">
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
  ${nuancierPhoto(c, { id: 'nuancier-accueil', rouleau: true })}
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
    ${c.donnees.petits.map((p) => html`<li class="petit">${im(c, p.image, { classe: 'petit-media', sizes: '(max-width: 760px) 100vw, 25vw' })}<h3>${p.titre}</h3><p>${p.texte}</p></li>`)}
  </ul>
  <p class="petits-lien" data-anime>${c.lien('entretien', { classe: 'lien-fleche', texte: c.t('accueil.petits.lien') })}</p>
</section>

<section class="zone" id="zone">
  <div class="conteneur zone-grille">
    <div class="zone-texte">
      <p class="surtitre" data-anime>${c.t('accueil.zone.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.zone.titre')}</h2>
      <p data-anime>${c.t('accueil.zone.texte')}</p>
      <div class="zone-plan" data-fx="trace" data-visuel>${planRennes(c)}</div>
    </div>
    <div class="zone-etapes" id="etapes">
      <h3 class="zone-etapes-titre" data-anime>${c.t('accueil.zone.etapesTitre')}</h3>
      <p class="zone-etapes-texte" data-anime>${c.t('accueil.zone.etapesTexte')}</p>
      <div class="etapes-corps" data-effet="goutte-gouttiere">
        <span class="descente" aria-hidden="true" data-visuel></span>
        <span class="goutte" aria-hidden="true"></span>
        <ol class="etapes-liste">
          ${c.donnees.etapes.map((e, i) => html`<li class="etape"><span class="etape-num" aria-hidden="true">${i + 1}</span><div><h4>${e.titre}</h4><p>${e.texte}</p></div></li>`)}
        </ol>
      </div>
      <p data-anime>${c.lien('devis', { classe: 'bouton', texte: c.t('accueil.zone.action') })}</p>
    </div>
  </div>
</section>

${appel(c, { page: 'accueil', image: 'grok/toiture-renovation' })}
`;
