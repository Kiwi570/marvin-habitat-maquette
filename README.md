# Marvin Habitat — maquette

Maquette de site pour **Marvin Habitat** (Marvin Adam, entrepreneur individuel, Rennes) : couverture, zinguerie, façades, peinture, entretien et petits travaux.
Adresse prévue : https://marvin-habitat-maquette.vercel.app

## Ce que contient la v2 (voir CHANGELOG.md)

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `/` | Ouverture plein cadre avec reflet sur le toit, trois métiers, « Posez le toit, rang par rang » (photo d'ardoises et dernière ardoise à glisser), démoussage en plein écran, façades au coup de rouleau avec nuancier sur photo, petits travaux en photos, Rennes et déroulé d'une demande, appel au devis |
| Toiture et zinguerie | `/toiture` | Réparation, nettoyage et démoussage, gouttières, rénovation, signes qui doivent alerter, FAQ |
| Façades et peinture | `/facades` | Ravalement, peinture extérieure et intérieure, finitions, nuancier sur la photo d'une façade (murs et volets), FAQ |
| Entretien et petits travaux | `/entretien` | Jardin, nettoyage de bâtiments, homme toutes mains, ferraille et palettes |
| Devis et contact | `/devis` | Formulaire en quatre étapes (simulé), carte de l'entreprise |
| Page introuvable | `/404` | « Cette page a glissé du toit. » |

Site statique (HTML, CSS, JavaScript), généré depuis `donnees/` et `source/` par `node outils/generer.mjs`. Ne jamais modifier les pages `.html` à la main.

## D'où viennent les informations

Le client n'a pas de site. Le relevé (`_suivi/releve.md`) vient de sa fiche au registre (Pappers, lue le 3 décembre 2026) : nom commercial « Marvin Habitat », SIREN 849 217 872, RCS Rennes, activités déclarées (couverture, rénovation, réparation et entretien de toitures, nettoyage et démoussage, gouttières, peinture intérieure et extérieure, ravalement, finitions, petits travaux de jardinage, nettoyage de bâtiments, homme toutes mains, récupération de ferraille et de palettes).
Toutes les images sont des illustrations générées (Grok) et portent la mention « Illustration générée ».

## À fournir par le client (à compléter)

- Mentions légales : à compléter (nom, adresse de l'établissement, SIREN, RCS, directeur de la publication).
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse indiquée par Vercel dans ses conditions).
- Politique de confidentialité : à compléter (traitement des demandes de devis).
- Assurance décennale et responsabilité civile professionnelle : à compléter (assureur, numéro de contrat, zone couverte), puis à afficher sur le site et les devis.
- Qualifications ou labels (Qualibat, RGE…) : aucun n'est affiché, faute d'information.
- Téléphone et e-mail : non publics, donc absents de la maquette. À ajouter dans l'en-tête, la barre du téléphone, le pied de page et la page Devis.
- Zone d'intervention : la maquette dit seulement « Basé à Rennes » et invite à indiquer sa commune. À préciser (communes ou rayon).
- Photos de chantiers réels : à fournir pour remplacer les illustrations et créer une page Réalisations (avant/après uniquement avec de vraies photos).
- Tarifs, délais, avis clients, années d'expérience : rien n'est affiché faute d'information.
- Déroulé d'une demande (accueil : « Vous décrivez, On en parle, Le devis, Les travaux ») : à valider avec Marvin.
- Prestations détaillées (textes des cartes Toiture, Façades, Entretien) : écrites à partir des activités déclarées, à relire avec Marvin.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le message « Maquette » du formulaire et du pied de page, l'envoi simulé du formulaire (brancher un vrai envoi), les mentions « à compléter » du pied de page une fois les pages légales écrites.
- Garder : la mention « Illustration générée » sur toutes les images créées par IA tant qu'elles restent en ligne.

## Crédits

- Illustrations : générées avec Grok (xAI), mention « Illustration générée » sur chaque image.
- Polices : Archivo et Instrument Sans (SIL Open Font License), hébergées avec le site.
- Animations : GSAP (ScrollTrigger, SplitText).
- Formulaire en étapes : module « formulaire-par-etapes » de la bibliothèque des maquettes.

## Audit de la v1

Audit standard sur les 6 pages, puis passe des formats (13 tailles, mesures et premier écran) : 0 échec à la dernière passe. Rapport : `_audit/rapport/rapport.md`. Safari n'a pas pu être testé ici : liste de points à vérifier sur Mac dans le rapport.

## Mettre à jour

```
node outils/generer.mjs
node _audit/audit.mjs
```
