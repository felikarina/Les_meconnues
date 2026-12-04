import Favori from './Favori.astro';

export default {
  title: 'Composants/Favoris',
  component: Favori,
};

export const NonSelectionne = {
  args: {
    identifiant: 'ada-lovelace',
    nom: 'Ada Lovelace',
  },
};

export const Selectionne = {
  args: {
    identifiant: 'ada-lovelace',
    nom: 'Ada Lovelace',
    selectionne: true,
  },
};
