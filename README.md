# Les méconnues

Une application web pour découvrir des femmes méconnues ou oubliées de l'histoire.

## Adresse publique

https://felikarina.github.io/Les_meconnues/

## Démarrer en local

Prérequis : Node.js 22.23.4 ou supérieur.

```sh
npm install
npm run dev
```

Le site est servi par Astro et généré statiquement dans `dist/` avec :

```sh
npm run build
```

## Storybook

Storybook permet de consulter les composants Astro isolément. Il reste un outil de développement séparé du site publié :

```sh
npm run storybook
```