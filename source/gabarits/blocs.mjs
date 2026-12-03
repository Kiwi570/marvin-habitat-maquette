/* Blocs partagés entre les pages de Marvin Habitat : appel final, FAQ, pictogrammes dessinés. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Pictogrammes au trait (tracés au défilement par data-fx="trace" sur leur conteneur). */
const PICTOS = {
  jardin: '<path d="M8 40h32"/><path d="M14 40V26c0-5 4-9 10-9s10 4 10 9v14"/><path d="M24 17V8M24 12l-5-4M24 12l5-4"/>',
  nettoyage: '<path d="M12 40l4-16h16l4 16z"/><path d="M18 24V12h12v12"/><path d="M14 33h20"/>',
  outils: '<path d="M10 38l14-14"/><path d="M27 21a7 7 0 1 0 9-9l-4 4-4-1-1-4 4-4a7 7 0 0 0-9 9"/><path d="M8 40l4-4"/>',
  ferraille: '<path d="M6 34h36v6H6z"/><path d="M10 34v-8h28v8"/><path d="M14 26v-6h20v6"/><path d="M18 20v-6"/><path d="M30 20v-6"/>',
  tache: '<path d="M6 10h36"/><path d="M14 10c0 6 4 8 10 8s10-2 10-8"/><path d="M24 22c-3 4-5 7-5 10a5 5 0 0 0 10 0c0-3-2-6-5-10z"/>',
  ardoise: '<path d="M8 30l16-16 16 16"/><path d="M13 25h22"/><path d="M28 30l6 10H22z"/>',
  mousse: '<path d="M6 30l18-18 18 18"/><circle cx="18" cy="28" r="3"/><circle cx="26" cy="24" r="2.5"/><circle cx="30" cy="31" r="3"/>',
  gouttiere: '<path d="M6 14h30a4 4 0 0 1 4 4v22"/><path d="M6 20h28"/><path d="M14 24v4M20 26v6M26 24v5"/>',
  coulure: '<path d="M8 8h32v32H8z"/><path d="M18 8v10c0 3 2 3 2 6s-2 3-2 6"/><path d="M30 8v14c0 3-2 4-2 7"/>',
  faitage: '<path d="M4 34L24 12l20 22"/><path d="M14 23l-6-2M34 23l6-2"/><path d="M20 12h8"/>',
};
export const picto = (nom, classe = 'picto') => html`<svg class="${classe}" viewBox="0 0 48 48" aria-hidden="true" data-visuel>${brut(PICTOS[nom] || '')}</svg>`;

/* Appel final : photo assombrie, titre propre à la page, bouton vers le devis (avec le sujet de la page). */
export const appel = (c, { sujet = '', id = 'appel', page = 'accueil', image = 'grok/appel-ardoise' } = {}) => html`<section class="appel" id="${id}">
  ${c.media({ nom: image, alt: '', classe: 'appel-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur appel-contenu">
    <h2 data-anime="lignes">${c.t(`appel.${page}.titre`)}</h2>
    <p data-anime>${c.t(`appel.${page}.texte`)}</p>
    <p class="appel-actions" data-anime>
      ${c.lien('devis', { params: sujet ? `sujet=${sujet}` : '', classe: 'bouton', texte: c.t('appel.action'), attrs: 'data-survol="magnetique"' })}
      ${c.lien('accueil', { ancre: 'metiers', classe: 'bouton bouton--clair', texte: c.t('appel.secondaire') })}
    </p>
  </div>
</section>`;

/* Nuancier sur la vraie photo de façade : deux calques teintés (murs, volets) découpés par des masques calculés
   sur l'image (outils/masques.py), en mode multiplication. Figure au ratio exact de l'image (3:2) : aucun recadrage,
   les masques tombent juste. Sans JavaScript : la photo d'origine. */
export const nuancierPhoto = (c, { id = 'nuancier', rouleau = false } = {}) => {
  const nom = 'grok/accueil-facade';
  const ws = [640, 1280, 1920];
  return html`<div class="nf" id="${id}" data-nuancier>
  <div class="nf-cadre${rouleau ? ' rouleau-cadre' : ''}"${rouleau ? brut(' data-effet="coup-de-rouleau"') : ''}>
    <figure class="media nf-photo${rouleau ? ' rouleau-media' : ''}" data-grok style="--cadrage:50% 50%">
      <img src="/assets/images/${nom}-1280.webp" srcset="${ws.map((w) => `/assets/images/${nom}-${w}.webp ${w}w`).join(', ')}" sizes="(max-width: 760px) 100vw, 56vw" alt="${c.s('nuancier.alt')}" width="1920" height="1280" loading="lazy" decoding="async">
      <span class="nf-calque nf-calque--mur" aria-hidden="true"></span>
      <span class="nf-calque nf-calque--volet" aria-hidden="true"></span>
      <figcaption class="mention-ia">${c.t('commun.mentionIa')}</figcaption>
    </figure>
    ${rouleau ? brut('<svg class="rouleau" viewBox="0 0 100 260" aria-hidden="true" data-audit-ignorer><rect x="28" y="6" width="44" height="150" rx="22" fill="#F4F3EF" stroke="#1F2830" stroke-width="4"/><path d="M36 30v102M50 22v118M64 30v102" stroke="#C9D0D4" stroke-width="3" stroke-linecap="round"/><path d="M50 156v22h28v58" fill="none" stroke="#1F2830" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="68" y="196" width="20" height="62" rx="8" fill="#F26B30"/></svg>') : ''}
  </div>
  <div class="nf-choix">
    <fieldset class="teintes" data-teintes="mur">
      <legend>${c.t('nuancier.murs')}</legend>
      <button type="button" class="teinte" style="--t:#F4F3EF" data-teinte="" aria-pressed="true"><span class="teinte-pastille" aria-hidden="true"></span>${c.t('nuancier.origine')}</button>
      ${c.donnees.facades.murs.slice(1).map((m) => html`<button type="button" class="teinte" style="--t:${m.c}" data-teinte="${m.c}" aria-pressed="false"><span class="teinte-pastille" aria-hidden="true"></span>${m.nom}</button>`)}
    </fieldset>
    <fieldset class="teintes" data-teintes="volet">
      <legend>${c.t('nuancier.volets')}</legend>
      <button type="button" class="teinte" style="--t:#BFC5C7" data-teinte="" aria-pressed="true"><span class="teinte-pastille" aria-hidden="true"></span>${c.t('nuancier.origine')}</button>
      ${c.donnees.facades.volets.map((m) => html`<button type="button" class="teinte" style="--t:${m.c}" data-teinte="${m.c}" aria-pressed="false"><span class="teinte-pastille" aria-hidden="true"></span>${m.nom}</button>`)}
    </fieldset>
    <p class="note nf-note">${c.t('nuancier.note')}</p>
  </div>
</div>`;
};

/* Questions fréquentes : liste dépliable, à côté d'une image. */
export const faq = (c, { titre, liste, image, alt = '', id = 'faq' }) => html`<section class="faq conteneur" id="${id}">
  <div>
    <h2 data-anime="lignes">${titre}</h2>
    <div class="faq-liste" data-anime="cascade">${liste.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}</div>
  </div>
  ${c.media({ nom: image, alt, classe: 'faq-media', sizes: '(max-width: 760px) 100vw, 35vw', attrs: 'data-fx="parallaxe"' })}
</section>`;

/* Image du plan (donnees/images.json) : cadrage et texte alternatif repris de la fiche, surchargeables. */
export const im = (c, nom, o = {}) => {
  const f = (c.donnees.images || {})[nom] || {};
  const mob = f.mobile && typeof f.mobile === 'object' ? f.mobile.cadrage : undefined;
  return c.media({ nom, alt: o.alt ?? f.alt ?? '', cadrage: o.cadrage || f.cadrage || '50% 50%', cadrageMobile: o.cadrageMobile || mob, sizes: o.sizes || '100vw', priorite: !!o.priorite, classe: o.classe || '', ratio: o.ratio, attrs: o.attrs || '' });
};
