/* Page 404 : l'ardoise tombée sur la pelouse. */
import { html } from '../../outils/gabarit.mjs';
import { im } from '../gabarits/blocs.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="ouv ouv--accueil ouv--404 ecran" id="debut">
  ${im(c, 'grok/404-ardoise', { classe: 'ouv-fond', priorite: true, sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
  <div class="ouv-voile" aria-hidden="true"></div>
  <div class="conteneur ouv-texte">
    <p class="surtitre" data-anime="gsap">${c.t('introuvable.surtitre')}</p>
    <h1 class="ouv-titre ouv-titre--moyen" data-anime="gsap"><span class="ligne-masque"><span class="ouv-ligne">${c.t('introuvable.titre')}</span></span></h1>
    <p class="ouv-intro" data-anime="gsap">${c.t('introuvable.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}${c.lien('devis', { classe: 'lien-fleche', texte: c.t('introuvable.devis') })}</p>
    <p class="ouv-info" data-anime="gsap" data-info-cle><span class="pastille" aria-hidden="true"></span>${c.t('commun.ville')}</p>
  </div>
</section>
`;
