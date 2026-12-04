import NavigationSite from './NavigationSite.astro';

export default {
  title: 'Compositions/Navigation du site',
  component: NavigationSite,
};

export const Principale = {
  args: {
    baseUrl: '/',
  },
};
