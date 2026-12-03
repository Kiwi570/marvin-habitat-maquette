/* Devis et contact : le formulaire en étapes d'abord (module formulaire-par-etapes de la bibliothèque,
   envoi simulé), à côté d'une photo et de la carte de l'entreprise. Le sujet est prérempli par ?sujet=. */
import { html, brut } from '../../outils/gabarit.mjs';
import { im } from '../gabarits/blocs.mjs';

export const page = { cle: 'devis', fichier: 'devis', imagePartage: 'grok/devis-ouverture-1168.webp' };

const CHOIX = [
  ['toiture', '<path d="M4 18 16 7l12 11"/><path d="M8 15v11h16V15"/>'],
  ['gouttieres', '<path d="M4 9h20a3 3 0 0 1 3 3v15"/><path d="M4 14h18"/><path d="M12 18v3M17 19v4"/>'],
  ['demoussage', '<path d="M5 22 16 11l11 11"/><circle cx="12" cy="20" r="2"/><circle cx="19" cy="18" r="1.6"/><path d="M22 5l3 3"/>'],
  ['facade', '<path d="M5 27V9h22v18"/><path d="M10 14h4v5h-4zM18 14h4v5h-4zM14 27v-5h4v5"/>'],
  ['peinture', '<rect x="6" y="5" width="18" height="8" rx="2"/><path d="M24 9h3v7H15v4"/><path d="M13 20h4v8h-4z"/>'],
  ['entretien', '<path d="M8 27h16"/><path d="M11 27V18c0-3 2-5 5-5s5 2 5 5v9"/><path d="M16 13V6M16 9l-4-3M16 9l4-3"/>'],
];

export default (c) => html`
<section class="devis conteneur" id="debut">
  <div class="devis-tete">
    <p class="surtitre" data-anime="gsap">${c.t('devis.ouv.surtitre')}</p>
    <h1 class="ouv-titre ouv-titre--moyen" data-anime="gsap" data-iris-centre><span class="ligne-masque"><span class="ouv-ligne">${c.t('devis.ouv.titre')}</span></span></h1>
    <p class="ouv-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('devis.ouv.texte')}</p>
    <p class="ouv-actions" data-anime="gsap"><a class="bouton" href="#formulaire" data-sans-transition data-action-principale>${c.t('devis.ouv.commencer')}</a><span class="note" data-info-cle>${c.t('devis.ouv.note')}</span></p>
  </div>

  <div class="fpe devis-form" data-module="formulaire-par-etapes" id="formulaire" data-masque-barre>
    <div class="fpe__carton">
      <form class="fpe__form" action="#" method="post" novalidate>
        <div class="fpe__progression">
          <ol class="fpe__reperes" aria-label="Progression"></ol>
          <div class="fpe__barre" aria-hidden="true"><span></span></div>
          <p class="fpe__etat" aria-live="polite"></p>
        </div>
        <fieldset class="fpe__etape" data-etape="${c.s('devis.form.e1')}">
          <legend class="fpe__legende"><h2 class="fpe__titre">${c.t('devis.form.q1')}</h2></legend>
          <div class="fpe__groupe fpe__cartes" data-libelle="Travaux">
            ${CHOIX.map(([k, d], i) => html`<label class="fpe__carte"><input type="radio" name="sujet" value="${k}"${i === 0 ? brut(' required') : ''}>
              <svg class="fpe__icone" viewBox="0 0 32 32" aria-hidden="true">${brut(d)}</svg>
              <span class="fpe__carte-titre">${c.t('devis.form.' + k)}</span><span class="fpe__carte-texte">${c.t('devis.form.' + k + 'T')}</span></label>`)}
          </div>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('devis.form.e2')}">
          <legend class="fpe__legende"><h2 class="fpe__titre">${c.t('devis.form.q2')}</h2></legend>
          <div class="fpe__champ">
            <label for="f-commune">${c.t('devis.form.commune')} <i aria-hidden="true">*</i></label>
            <input id="f-commune" name="commune" autocomplete="address-level2" required minlength="2" aria-describedby="f-commune-aide">
            <p class="fpe__aide" id="f-commune-aide">${c.t('devis.form.communeAide')}</p>
          </div>
          <fieldset class="fpe__groupe">
            <legend class="fpe__groupe-titre">${c.t('devis.form.type')} <i aria-hidden="true">*</i></legend>
            <div class="fpe__puces">
              <label class="fpe__puce"><input type="radio" name="batiment" value="maison" required><span class="fpe__choix-texte">${c.t('devis.form.maison')}</span></label>
              <label class="fpe__puce"><input type="radio" name="batiment" value="appartement"><span class="fpe__choix-texte">${c.t('devis.form.appartement')}</span></label>
              <label class="fpe__puce"><input type="radio" name="batiment" value="immeuble"><span class="fpe__choix-texte">${c.t('devis.form.immeuble')}</span></label>
            </div>
          </fieldset>
          <div class="fpe__champ">
            <label for="f-delai">${c.t('devis.form.delai')}</label>
            <select id="f-delai" name="delai">
              <option value="">${c.t('devis.form.d0')}</option><option value="vite">${c.t('devis.form.d1')}</option><option value="trimestre">${c.t('devis.form.d2')}</option><option value="plus-tard">${c.t('devis.form.d3')}</option>
            </select>
          </div>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('devis.form.e3')}">
          <legend class="fpe__legende"><h2 class="fpe__titre">${c.t('devis.form.q3')}</h2></legend>
          <div class="fpe__champ">
            <label for="f-message">${c.t('devis.form.message')} <i aria-hidden="true">*</i></label>
            <textarea id="f-message" name="message" rows="5" minlength="10" required aria-describedby="f-message-aide"></textarea>
            <p class="fpe__aide" id="f-message-aide">${c.t('devis.form.messageAide')}</p>
          </div>
          <div class="fpe__champ">
            <label for="f-photos">${c.t('devis.form.photos')}</label>
            <input id="f-photos" name="photos" type="file" accept="image/*" multiple aria-describedby="f-photos-aide">
            <p class="fpe__aide" id="f-photos-aide">${c.t('devis.form.photosAide')}</p>
          </div>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('devis.form.e4')}">
          <legend class="fpe__legende"><h2 class="fpe__titre">${c.t('devis.form.q4')}</h2></legend>
          <div class="fpe__grille">
            <div class="fpe__champ"><label for="f-prenom">${c.t('devis.form.prenom')} <i aria-hidden="true">*</i></label><input id="f-prenom" name="prenom" autocomplete="given-name" required></div>
            <div class="fpe__champ"><label for="f-nom">${c.t('devis.form.nom')} <i aria-hidden="true">*</i></label><input id="f-nom" name="nom" autocomplete="family-name" required></div>
            <div class="fpe__champ"><label for="f-email">${c.t('devis.form.email')} <i aria-hidden="true">*</i></label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
            <div class="fpe__champ"><label for="f-tel">${c.t('devis.form.tel')}</label><input id="f-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" pattern="[0-9 +().\\-]{8,20}"></div>
          </div>
          <label class="fpe__case"><input type="checkbox" name="accord" value="oui" required data-libelle="Accord" data-hors-recap><span class="fpe__choix-texte">${c.t('devis.form.accord')} <i aria-hidden="true">*</i></span></label>
          <p class="mention-donnees">${c.t('devis.form.rgpd')}</p>
          <p class="fpe__aide">${c.t('devis.form.obligatoire')}</p>
        </fieldset>
        <fieldset class="fpe__etape" data-etape="${c.s('devis.form.e5')}" data-recap>
          <legend class="fpe__legende"><h2 class="fpe__titre">${c.t('devis.form.q5')}</h2></legend>
          <div class="fpe__recap"><p>${c.t('devis.form.recap')}</p></div>
        </fieldset>
        <div class="fpe__nav">
          <button class="fpe__bouton fpe__bouton--ligne" type="button" data-precedent>${c.t('devis.form.retour')}</button>
          <button class="fpe__bouton" type="button" data-suivant data-retour="${c.s('devis.form.revenir')}">${c.t('devis.form.continuer')}</button>
          <button class="fpe__bouton" type="submit">${c.t('devis.form.envoyer')}</button>
        </div>
      </form>
      <div class="fpe__fin" hidden>
        <svg class="fpe__coche" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M20 33l8 8 16-17"/></svg>
        <h2 tabindex="-1">${c.t('devis.form.merci')}</h2>
        <p data-resume></p>
        <p>${c.t('devis.form.simule')}</p>
        <div class="fpe__fin-actions"><button class="fpe__bouton fpe__bouton--ligne" type="button" data-recommencer>${c.t('devis.form.nouvelle')}</button></div>
      </div>
    </div>
  </div>

  <aside class="devis-cote">
    ${im(c, 'grok/devis-ouverture', { classe: 'devis-photo', priorite: true, sizes: '(max-width: 760px) 100vw, 30vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
    <div class="carte-entreprise" data-anime>
      <img src="/assets/images/logo.svg" alt="" width="48" height="48">
      <div>
        <p class="carte-nom">${c.t('devis.entreprise.nom')}</p>
        <p>${c.t('devis.entreprise.dirigeant')}<br>${c.t('devis.entreprise.ville')}<br><span class="petit-texte">${c.t('devis.entreprise.siren')}</span></p>
      </div>
    </div>
  </aside>
</section>
`;
