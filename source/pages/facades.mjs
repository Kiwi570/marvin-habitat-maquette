/* Façades et peinture : grand titre puis bandeau panoramique révélé d'un coup de rouleau, prestations en
   rangées alternées, nuancier sur la vraie photo de façade, FAQ, appel. */
import { html } from '../../outils/gabarit.mjs';
import { appel, faq, im, nuancierPhoto } from '../gabarits/blocs.mjs';

export const page = { cle: 'facades', fichier: 'facades', imagePartage: 'grok/facades-ouverture-1280.webp' };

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
    <svg class="rouleau rouleau--bandeau" viewBox="0 0 100 260" aria-hidden="true" data-audit-ignorer><rect x="28" y="6" width="44" height="150" rx="22" fill="#F4F3EF" stroke="#1F2830" stroke-width="4"/><path d="M36 30v102M50 22v118M64 30v102" stroke="#C9D0D4" stroke-width="3" stroke-linecap="round"/><path d="M50 156v22h28v58" fill="none" stroke="#1F2830" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="68" y="196" width="20" height="62" rx="8" fill="#F26B30"/></svg>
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
      <p data-anime>${c.lien('devis', { params: 'sujet=facade', classe: 'bouton', texte: c.t('facades.nuancier.action') })}</p>
    </div>
    ${nuancierPhoto(c, { id: 'nuancier-facade' })}
  </div>
</section>

${faq(c, { titre: c.t('facades.faq.titre'), liste: c.donnees.facades.faq, image: 'grok/metier-facades', alt: '' })}

${appel(c, { sujet: 'facade', page: 'facades' })}
`;
