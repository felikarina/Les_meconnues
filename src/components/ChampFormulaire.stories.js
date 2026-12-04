import ChampFormulaire from './ChampFormulaire.astro';

export default {
  title: 'Composants/Champs',
  component: ChampFormulaire,
};

export const Recherche = {
  args: {
    libelle: 'Rechercher par nom',
    identifiant: 'recherche-story',
    nom: 'recherche',
    type: 'search',
    placeholder: 'Ex. Ada Lovelace',
  },
};

export const SelectionAvecErreur = {
  args: {
    libelle: 'Catégorie',
    identifiant: 'categorie-story',
    nom: 'categorie',
    type: 'select',
    obligatoire: true,
    placeholder: 'Choisir une catégorie',
    options: ['Arts', 'Sciences', 'Résistance'],
    erreurId: 'erreur-categorie-story',
    erreur: 'Choisissez une catégorie.',
  },
};

export const ZoneDeTexte = {
  args: {
    libelle: 'Portrait',
    identifiant: 'portrait-story',
    nom: 'portrait',
    type: 'textarea',
    obligatoire: true,
    maxlength: 500,
    supplementId: 'compteur-story',
    supplement: '0 / 500 caractères',
  },
};
