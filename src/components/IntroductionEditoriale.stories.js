import IntroductionEditoriale from './IntroductionEditoriale.astro';

export default {
  title: 'Compositions/Introduction éditoriale',
  component: IntroductionEditoriale,
};

const femme = {
  id: 'ada-lovelace',
  nom: 'Ada Lovelace',
  categorie: 'Sciences',
  periode: '1815–1852',
  image: {
    src: 'images/femmes/ada-lovelace.jpg',
    alt: 'Portrait peint d’Ada Lovelace par Alfred Edward Chalon.',
    credit: 'Alfred Edward Chalon',
  },
};

export const AvecPortrait = {
  args: {
    femme,
    baseUrl: '/',
  },
};

export const SansPortrait = {
  args: {
    femme: { ...femme, image: undefined },
    baseUrl: '/',
  },
};
