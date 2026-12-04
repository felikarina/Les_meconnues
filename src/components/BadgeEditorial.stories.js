import BadgeEditorial from './BadgeEditorial.astro';

export default {
  title: 'Composants/Repères éditoriaux',
  component: BadgeEditorial,
};

export const Categorie = {
  args: {
    libelle: 'Sciences',
    variante: 'categorie',
  },
};

export const Periode = {
  args: {
    libelle: '1815–1852',
    variante: 'periode',
  },
};
