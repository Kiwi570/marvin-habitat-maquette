/* Entretien et petits travaux : ouverture avec mots géants qui filent, quatre services, maison dessinée
   (toit, murs, abords) qui renvoie vers les autres métiers, appel. */
import { html } from '../../outils/gabarit.mjs';
import { appel, im } from '../gabarits/blocs.mjs';

export const page = { cle: 'entretien', fichier: 'entretien', imagePartage: 'grok/entretien-ouverture-1168.webp' };

export default (c) => html`
<section class="ouv ouv--mots" id="debut">
  <div class="conteneur ouv-mots-grille">
    <div class="ouv-texte">
      <p class="surtitre" data-anime="gsap">${c.t('entretien.ouv.surtitre')}</p>
      <h1 class="ouv-titre" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.t('entretien.ouv.t1')}</span></span><span class="ligne-masque"><span class="ouv-ligne"><em>${c.t('entretien.ouv.t2b')}</em>${c.t('entretien.ouv.t2c')}</span></span></h1>
      <p class="ouv-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('entretien.ouv.texte')}</p>
      <p class="ouv-actions" data-anime="gsap">${c.lien('devis', { params: 'sujet=entretien', classe: 'bouton', texte: c.t('entretien.ouv.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="ouv-info" data-anime="gsap" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('commun.ville')}</p>
    </div>
    ${im(c, 'grok/entretien-ouverture', { classe: 'ouv-photo ouv-photo--carte', priorite: true, sizes: '(max-width: 760px) 100vw, 38vw', attrs: 'data-iris-centre' })}
  </div>
  <div class="mots" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>
    <p data-fx-rangee>${c.t('entretien.ouv.mots1')} ${c.t('entretien.ouv.mots1')} ${c.t('entretien.ouv.mots1')}</p>
    <p data-fx-rangee data-sens="-1">${c.t('entretien.ouv.mots2')} ${c.t('entretien.ouv.mots2')} ${c.t('entretien.ouv.mots2')}</p>
  </div>
</section>

<section class="maison" id="maison">
  <div class="conteneur maison-grille">
    <div class="maison-texte">
      <p class="surtitre" data-anime>${c.t('entretien.maison.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('entretien.maison.titre')}</h2>
      <p data-anime>${c.t('entretien.maison.texte')}</p>
      <ul class="maison-liens" data-anime="cascade">
        <li>${c.lien('toiture', { texte: c.t('entretien.maison.toit') })}</li>
        <li>${c.lien('facades', { texte: c.t('entretien.maison.murs') })}</li>
        <li><a href="#services">${c.t('entretien.maison.abords')}</a></li>
      </ul>
    </div>
    <div class="maison-dessin" data-fx="trace" data-visuel>
      <svg viewBox="0 0 520 400" role="img" aria-label="${c.s('entretien.maison.dessin')}">
        <g fill="none" stroke-linecap="round" stroke-linejoin="round">
          <path data-fx-trait d="M70 170 L260 50 L450 170" stroke="#F26B30" stroke-width="6"/>
          <path data-fx-trait d="M100 170 V330 H420 V170" stroke="#F4F3EF" stroke-width="4"/>
          <path data-fx-trait d="M150 210 h50 v50 h-50 Z M320 210 h50 v50 h-50 Z M235 250 h50 v80" stroke="#C9D0D4" stroke-width="3"/>
          <path data-fx-trait d="M20 330 H500" stroke="#9AA6AE" stroke-width="3"/>
          <path data-fx-trait d="M455 330 c0-30 10-55 25-55 s25 25 25 55" stroke="#7FA79A" stroke-width="3"/>
          <path data-fx-trait d="M30 330 c0-22 8-40 20-40 s20 18 20 40" stroke="#7FA79A" stroke-width="3"/>
        </g>
        <text x="260" y="32" text-anchor="middle" class="maison-etiquette">${c.t('entretien.maison.toit')}</text>
        <text x="270" y="196" class="maison-etiquette">${c.t('entretien.maison.murs')}</text>
        <text x="380" y="372" class="maison-etiquette">${c.t('entretien.maison.abords')}</text>
      </svg>
    </div>
  </div>
</section>

<section class="services conteneur" id="services">
  <div class="tete-section">
    <p class="surtitre" data-anime>${c.t('entretien.services.surtitre')}</p>
    <h2 data-anime="lignes">${c.t('entretien.services.titre')}</h2>
  </div>
  <div class="services-grille services-grille--quatre">
    ${c.donnees.entretien.map((s) => html`<article class="service" id="${s.id}">
      ${im(c, s.image, { classe: 'service-media', sizes: '(max-width: 760px) 100vw, 25vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
      <h3 data-anime>${s.titre}</h3>
      <p data-anime>${s.texte}</p>
      ${c.lien('devis', { params: `sujet=${s.sujet}`, classe: 'lien-fleche', texte: c.t('appel.action') })}
    </article>`)}
  </div>
</section>

${appel(c, { sujet: 'entretien', page: 'entretien' })}
`;
