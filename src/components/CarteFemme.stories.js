import CarteFemme from './CarteFemme.astro';

export default {
  title: 'Composants/CarteFemme',
  component: CarteFemme,
};

export const PortraitAvecImage = {
  args: {
    femme: {
      id: 'ada-lovelace',
      nom: 'Ada Lovelace',
      categorie: 'Sciences',
      periode: '1815–1852',
      portrait:
        'Mathématicienne britannique, elle publie des notes sur la machine analytique de Charles Babbage.',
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
    },
  },
};

export const PortraitIndisponible = {
  args: {
    femme: {
      id: 'rebecca-lee-crumpler',
      nom: 'Rebecca Lee Crumpler',
      categorie: 'Médecine',
      periode: '1831–1895',
      portrait:
        'Médecin américaine, elle est la première femme noire connue à obtenir un diplôme de médecine aux États-Unis.',
      sources: ['https://www.britannica.com/biography/Rebecca-Lee-Crumpler'],
    },
  },
};

export const DansUneCollectionEditoriale = {
  args: {
    ...PortraitAvecImage.args,
    lienDetail: true,
  },
};
