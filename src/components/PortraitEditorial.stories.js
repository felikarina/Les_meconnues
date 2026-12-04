import PortraitEditorial from './PortraitEditorial.astro';

export default {
  title: 'Compositions/Portrait détaillé',
  component: PortraitEditorial,
};

const femme = {
  id: 'ada-lovelace',
  nom: 'Ada Lovelace',
  categorie: 'Sciences',
  periode: '1815–1852',
  portrait:
    'Mathématicienne britannique, elle publie en 1843 des notes sur la machine analytique de Charles Babbage, dont une méthode détaillée pour calculer des nombres de Bernoulli.',
  image: {
    src: 'images/femmes/ada-lovelace.jpg',
    alt: 'Portrait peint d’Ada Lovelace par Alfred Edward Chalon.',
    credit: 'Alfred Edward Chalon',
    source: 'https://commons.wikimedia.org/wiki/File:Ada_Lovelace_portrait.jpg',
    license: {
      name: 'Domaine public',
    },
  },
  sources: ['https://www.computerhistory.org/babbage/adalovelace/'],
};

export const AvecPortrait = {
  args: {
    femme,
    baseUrl: '/',
  },
};

export const PortraitIndisponible = {
  args: {
    femme: { ...femme, image: undefined },
    baseUrl: '/',
  },
};
