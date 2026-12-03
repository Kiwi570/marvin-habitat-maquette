/* Façades et peinture : grand titre puis bandeau panoramique révélé d'un coup de rouleau, prestations en
   rangées alternées, nuancier sur une façade dessinée, FAQ, appel. */
import { html } from '../../outils/gabarit.mjs';
import { appel, faq, im } from '../gabarits/blocs.mjs';

export const page = { cle: 'facades', fichier: 'facades', imagePartage: 'grok/facades-ouverture-1280.webp' };

const facadeDessinee = (c) => html`<svg class="nuancier-svg" viewBox="0 0 520 420" role="img" aria-label="${c.s('facades.nuancier.dessin')}">
  <path class="nf-toit" d="M30 150 L260 40 L490 150 Z" fill="#2C3943"/>
  <path d="M30 150 L260 40 L490 150" fill="none" stroke="#F26B30" stroke-width="5" stroke-linejoin="round"/>
  <rect class="nf-cheminee" x="370" y="62" width="34" height="58" fill="#3C4852"/>
  <rect class="nf-mur" x="50" y="150" width="420" height="250" fill="var(--nf-mur, #F1EEE6)"/>
  <rect x="50" y="396" width="420" height="10" fill="#B9BFC2"/>
  <g class="nf-volets" fill="var(--nf-volet, #3C4852)">
    <rect x="86" y="190" width="26" height="80"/><rect x="168" y="190" width="26" height="80"/>
    <rect x="326" y="190" width="26" height="80"/><rect x="408" y="190" width="26" height="80"/>
  </g>
  <g fill="#E9EEF0" stroke="#7E8A92" stroke-width="2">
    <rect x="112" y="190" width="56" height="80"/><rect x="352" y="190" width="56" height="80"/>
  </g>
  <rect x="226" y="290" width="68" height="110" fill="var(--nf-volet, #3C4852)"/>
  <rect x="238" y="186" width="44" height="64" fill="#E9EEF0" stroke="#7E8A92" stroke-width="2"/>
  <path d="M30 150 H490" stroke="#9AA6AE" stroke-width="8" stroke-linecap="round"/>
</svg>`;

export default (c) => html`
<section class="ouv ouv--bandeau" id="debut">
  <div class="conteneur ouv-texte">
    <p class="surtitre" data-anime="gsap">${c.t('facades.ouv.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap" data-iris-centre><span class="ligne-masque"><span class="ouv-ligne">${c.t('facades.ouv.t1')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('facades.ouv.t2a')}<em>${c.t('facades.ouv.t2b')}</em>${c.t('facades.ouv.t2c')}</span></span></h1>
    <div class="ouv-bas">
      <p class="ouv-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('facades.ouv.texte')}</p>
      <p class="ouv-actions" data-anime="gsap">${c.lien('devis', { params: 'sujet=facade', classe: 'bouton', texte: c.t('facades.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="ouv-info" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('commun.ville')}</span></p>
    </div>
  </div>
  <div class="bandeau-cadre" data-effet="rouleau-bandeau">
    ${im(c, 'grok/facades-ouverture', { classe: 'bandeau-media', priorite: true, sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    <svg class="rouleau rouleau--bandeau" viewBox="0 0 90 220" aria-hidden="true" data-audit-ignorer><rect x="8" y="4" width="74" height="34" rx="17" fill="#F4F3EF" stroke="#1F2830" stroke-width="3"/><path d="M45 38 V70 H64 V210" fill="none" stroke="#1F2830" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><rect x="56" y="150" width="16" height="66" rx="6" fill="#F26B30"/></svg>
  </div>
</section>

<section class="prestations conteneur" id="prestations">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('facades.prestations.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('facades.prestations.titre')}</h2>
  </div>
  ${c.donnees.facades.prestations.map((p, i) => html`<article class="prestation${i % 2 ? ' prestation--inverse' : ''}" id="${p.id}">
    ${im(c, p.image, { classe: 'prestation-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-anime="rideau"' })}
    <div class="prestation-texte">
      <span class="prestation-num" aria-hidden="true">0${i + 1}</span>
      <h3 data-anime="lignes">${p.titre}</h3>
      <p data-anime>${p.texte}</p>
      <p data-anime>${c.lien('devis', { params: `sujet=${p.sujet}`, classe: 'lien-fleche', texte: c.t('appel.action') })}</p>
    </div>
  </article>`)}
</section>

<section class="nuancier" id="nuancier">
  <div class="conteneur nuancier-grille">
    <div class="nuancier-texte">
      <p class="surtitre" data-anime>${c.t('facades.nuancier.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('facades.nuancier.titre')}</h2>
      <p data-anime>${c.t('facades.nuancier.texte')}</p>
      <fieldset class="teintes" data-teintes="mur">
        <legend>${c.t('facades.nuancier.murs')}</legend>
        ${c.donnees.facades.murs.map((m, i) => html`<button type="button" class="teinte" style="--t:${m.c}" data-teinte="${m.c}" aria-pressed="${i === 0 ? 'true' : 'false'}"><span class="teinte-pastille" aria-hidden="true"></span>${m.nom}</button>`)}
      </fieldset>
      <fieldset class="teintes" data-teintes="volet">
        <legend>${c.t('facades.nuancier.volets')}</legend>
        ${c.donnees.facades.volets.map((m, i) => html`<button type="button" class="teinte" style="--t:${m.c}" data-teinte="${m.c}" aria-pressed="${i === 0 ? 'true' : 'false'}"><span class="teinte-pastille" aria-hidden="true"></span>${m.nom}</button>`)}
      </fieldset>
      <p class="note">${c.t('facades.nuancier.note')}</p>
      <p>${c.lien('devis', { params: 'sujet=facade', classe: 'bouton', texte: c.t('facades.nuancier.action') })}</p>
    </div>
    <div class="nuancier-dessin" data-effet="nuancier" data-fx="trace">${facadeDessinee(c)}</div>
  </div>
</section>

${faq(c, { titre: c.t('facades.faq.titre'), liste: c.donnees.facades.faq, image: 'grok/accueil-facade', alt: '' })}

${appel(c, { sujet: 'facade' })}
`;
