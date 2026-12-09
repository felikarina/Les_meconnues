# Les méconnues

Les méconnues est une application web pour découvrir les femmes
méconnues ou oubliées de l'Histoire. Parcourez les portraits, filtrez-les par
nom ou catégorie, gardez vos favoris et proposez une nouvelle figure féminine.

## Application en ligne

[https://felikarina.github.io/Les_meconnues/](https://felikarina.github.io/Les_meconnues/)

Les fiches de référence sont consultables sur des pages individuelles. Les
favoris et les propositions sont enregistrés dans le navigateur : ils ne sont
pas synchronisés entre appareils. Aucune donnée personnelle n'est envoyée à un
serveur.

## Lancer le projet en local

Prérequis : Node.js 22.23.4 ou supérieur.

```sh
npm install
npm run dev
```

Astro indique l'adresse locale dans le terminal. Les commandes utiles sont :

```sh
# Générer le site statique dans dist/
npm run build

# Prévisualiser le build de production
npm run preview

# Exécuter les tests unitaires
npm test

# Vérifier les types TypeScript
npm run check
```

## Architecture et choix techniques

- **Astro génère un site statique** déployé sur GitHub Pages. Les pages de
  détail des femmes de référence sont créées au build depuis
  `src/data/femmes.json`.
- **Pas de backend** : les interactions sont des
  modules TypeScript compilés en JavaScript natif. La recherche, les filtres,
  les favoris et le formulaire fonctionnent dans le navigateur.
- **Stockage local** : favoris et propositions sont conservés dans le
  `localStorage`. Une proposition reste propre au navigateur où elle a été
  saisie ; son contenu n'est pas transmis avec son lien.
- **Pattern Strategy** : des stratégies interchangeables gèrent le stockage
  persistant ou mémoire, ainsi que les critères de filtrage.
- **TypeScript strict** : les types du domaine sont définis dans
  `src/types.ts` et vérifiés avec `npm run check`.
- **Design system** : tokens CSS partagés et composants Astro réutilisables.
  Storybook sert à consulter leurs variantes en développement ; il n'est pas
  inclus dans le site publié.

Ces choix privilégient des pages rapides à charger, des URLs de détail
référençables et une application sans service serveur. Les décisions
techniques détaillées sont documentées dans [`docs/TRD.md`](docs/TRD.md).

## Storybook

```sh
npm run storybook
```

Storybook s'ouvre sur le port 6006.
