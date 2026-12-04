import PanneauFiltres from './PanneauFiltres.astro';

export default {
  title: 'Compositions/Filtres',
  component: PanneauFiltres,
};

export const CollectionAvecCategories = {
  args: {
    categories: ['Arts', 'Exploration', 'Médecine', 'Résistance', 'Sciences', 'Sport'],
  },
};
