/* Toiture et zinguerie : ouverture en écran partagé (titre, photo du faîtage où des rangs d'ardoises se posent),
   trois interventions, bande rénovation, signes qui doivent alerter, FAQ, appel. */
import { html } from '../../outils/gabarit.mjs';
import { appel, faq, picto, im } from '../gabarits/blocs.mjs';

export const page = { cle: 'toiture', fichier: 'toiture', imagePartage: 'grok/toiture-ouverture-1168.webp' };

export default (c) => html`
<section class="ouv ouv--partage ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime="gsap">${c.t('toiture.ouv.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.t('toiture.ouv.t1')}</span></span><span class="ligne-masque"><span class="ouv-ligne">${c.t('toiture.ouv.t2a')}<em>${c.t('toiture.ouv.t2b')}</em>${c.t('toiture.ouv.t2c')}</span></span></h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('toiture.ouv.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('devis', { params: 'sujet=toiture', classe: 'bouton', texte: c.t('toiture.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    <p class="ouv-info" data-anime="gsap" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('commun.ville')}</p>
  </div>
  <div class="ouv-image">
    ${im(c, 'grok/toiture-ouverture', { classe: 'ouv-photo', priorite: true, sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
    <div class="bord-rangs" aria-hidden="true" data-effet="ardoises-bord"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
  </div>
</section>

<section class="services conteneur" id="prestations">
  <div class="tete-section tete-section--ligne">
    <div>
      <p class="surtitre" data-anime>${c.t('toiture.services.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('toiture.services.titre')}</h2>
    </div>
    <p class="tete-texte" data-anime>${c.t('toiture.services.texte')}</p>
  </div>
  <div class="services-grille" >
    ${c.donnees.toiture.services.map((s) => html`<article class="service" id="${s.id}">
      ${im(c, s.image, { classe: 'service-media', sizes: '(max-width: 760px) 100vw, 33vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
      <h3 data-anime>${s.titre}</h3>
      <p data-anime>${s.texte}</p>
      ${c.lien('devis', { params: `sujet=${s.sujet}`, classe: 'lien-fleche', texte: c.t('toiture.services.action') })}
    </article>`)}
  </div>
</section>

<section class="bande" id="renovation">
  ${im(c, 'grok/toiture-renovation', { classe: 'bande-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="10"' })}
  <div class="conteneur bande-contenu">
    <div class="bande-carte">
      <p class="surtitre" data-anime>${c.t('toiture.renovation.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('toiture.renovation.titre')}</h2>
      <p data-anime>${c.t('toiture.renovation.texte')}</p>
      <p data-anime>${c.lien('devis', { params: 'sujet=toiture', classe: 'bouton', texte: c.t('toiture.renovation.action') })}</p>
    </div>
  </div>
</section>

<section class="signes" id="signes">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre" data-anime>${c.t('toiture.signes.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('toiture.signes.titre')}</h2>
      <p class="tete-texte" data-anime>${c.t('toiture.signes.texte')}</p>
    </div>
    <ul class="signes-grille" data-anime="cascade">
      ${c.donnees.toiture.signes.map((s) => html`<li class="signe">${picto(s.icone)}<h3>${s.titre}</h3><p>${s.texte}</p></li>`)}
    </ul>
    <p class="signes-action" data-anime>${c.lien('devis', { params: 'sujet=toiture', classe: 'bouton', texte: c.t('toiture.signes.action') })}</p>
  </div>
</section>

${faq(c, { titre: c.t('toiture.faq.titre'), liste: c.donnees.toiture.faq, image: 'grok/toiture-gouttiere', alt: '' })}

${appel(c, { sujet: 'toiture', page: 'toiture' })}
`;
