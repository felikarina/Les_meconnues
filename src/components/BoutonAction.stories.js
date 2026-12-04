import BoutonAction from './BoutonAction.astro';

export default {
  title: 'Composants/Actions',
  component: BoutonAction,
};

export const Principale = {
  args: {
    variante: 'principale',
    type: 'button',
    libelle: 'Explorer les portraits',
  },
};

export const Secondaire = {
  args: {
    variante: 'secondaire',
    type: 'button',
    libelle: 'Réinitialiser',
  },
};

export const LienEditorial = {
  args: {
    variante: 'texte',
    href: '#liste-femmes',
    libelle: 'Parcourir les femmes',
  },
};
