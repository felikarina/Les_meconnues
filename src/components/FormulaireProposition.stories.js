import FormulaireProposition from './FormulaireProposition.astro';

export default {
  title: 'Compositions/Formulaire de proposition',
  component: FormulaireProposition,
};

export const FormulaireVide = {
  args: {
    categories: ['Arts', 'Exploration', 'Médecine', 'Résistance', 'Sciences', 'Sport'],
    noms: [],
    baseUrl: '/',
  },
};
