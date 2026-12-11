# Les méconnues

## Origine et objectif du projet

Le point de départ des Méconnues est l’histoire de Clarice Phelps, une chimiste nucléaire afro-américaine. En 2010, elle faisait partie de l’équipe du laboratoire national d’Oak Ridge qui a purifié du berkélium-249, un isotope indispensable à la confirmation de l’existence du tennessine, un nouvel élément du tableau périodique nommé en référence au Tennessee.

En janvier 2017, une plaque commémorative devait rendre hommage aux personnes ayant contribué à cette découverte. Le nom de Clarice Phelps n’y figurait pas, alors qu’elle avait participé aux travaux. Elle a dû se battre pour que sa contribution soit reconnue. Dans un TED Talk, elle a également dénoncé l’invisibilisation des femmes noires et des personnes issues de milieux modestes dans un milieu scientifique marqué par des normes élitistes et masculines. Sa biographie publiée sur Wikipédia a par ailleurs été supprimée, faute de notoriété jugée suffisante, avant d’être restaurée en 2020.

Son parcours illustre le manque de reconnaissance auquel de nombreuses femmes ont été confrontées. Avec Les Méconnues, je veux contribuer à rendre ces histoires plus visibles. L’application rassemble des portraits de femmes dans une galerie où l’on peut rechercher par nom, filtrer par catégorie, ajouter des portraits en favoris et proposer de nouvelles figures pour enrichir la collection.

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

Le projet utilise Astro pour générer un site statique, et TypeScript strict pour les scripts applicatifs. Les portraits de référence sont décrits dans un fichier JSON utilisé lors de la génération du site. Chaque portrait de référence dispose ainsi d’une page HTML dédiée, sans nécessiter de rendu serveur à chaque visite.

L’application n’a ni backend ni base de données distante. Les favoris et les propositions sont conservés dans le `localStorage` du navigateur : aucune donnée saisie n’est envoyée à un serveur. Si le stockage local est indisponible, l’application peut utiliser une solution en mémoire. Dans ce cas, les favoris ne sont pas conservés après la fermeture de la page et une proposition reste disponible uniquement pendant la page active.

Le pattern Strategy est utilisé à trois endroits :
- **Les filtres** sont composés de stratégies distinctes pour le texte recherché, la catégorie et le statut de favori. Les critères actifs sont combinés avec une logique ET : une fiche doit répondre à chacun d’eux.
- **Les favoris** peuvent être enregistrés dans le `localStorage` ou gérés en mémoire selon la disponibilité du stockage.
- **Les propositions** utilisent également le stockage local lorsqu’il est disponible, avec une stratégie en mémoire comme solution de secours.

## Organisation du développement

Le développement a été mené avec l’aide de l’IA, en découpant le travail en lots et en faisant relire les changements. Cette organisation permet d’avancer étape par étape et de vérifier les choix au fil de la réalisation.

- **Pas de backend** : les interactions sont des
  modules TypeScript compilés en JavaScript natif. La recherche, les filtres,
  les favoris et le formulaire fonctionnent dans le navigateur.
- **Stockage local** : favoris et propositions sont conservés dans le
  `localStorage`. Une proposition reste propre au navigateur où elle a été
  saisie ; son contenu n'est pas transmis avec son lien.
- **TypeScript strict** : les types du domaine sont définis dans
  `src/types.ts` et vérifiés avec `npm run check`.
- **Design system** : tokens CSS partagés et composants Astro réutilisables.
  Storybook sert à consulter leurs variantes en développement ; il n'est pas
  inclus dans le site publié.

Ces choix privilégient des pages rapides à charger, des URLs de détail
référençables et une application sans service serveur. Les décisions
techniques détaillées sont documentées dans [`docs/TRD.md`](docs/TRD.md).

## Écoconception, accessibilité et référencement

L’écoconception se traduit par une attention portée aux ressources chargées et au travail demandé au navigateur. Les images utilisent le chargement différé (`loading="lazy"`) et le décodage asynchrone (`decoding="async"`). La pagination limite le nombre de cartes présentes simultanément dans la page, tout en laissant les filtres agir sur l’ensemble de la collection.

L’accessibilité a été vérifiée au clavier et avec un lecteur d’écran. La police Atkinson Hyperlegible, conçue par le Braille Institute pour favoriser la lisibilité, contribue à rendre les contenus plus faciles à lire. La mise en page responsive s’appuie notamment sur CSS Grid et Flexbox.

Le référencement est pris en compte dès la structure du site. Chaque portrait de référence possède une URL dédiée, un titre, une méta-description et une URL canonique. Les métadonnées de partage et les données structurées aident les moteurs à interpréter le contenu : les portraits sont décrits comme des personnes et accompagnés d’un fil d’Ariane, tandis que la page d’accueil présente la collection et ses portraits. Le sitemap recense les pages du site et le fichier `robots.txt` indique où le trouver. L’ajout éventuel d’un fichier `llms.txt` reste une piste expérimentale, complémentaire — et non substitutive — au `robots.txt`.

## Storybook

```sh
npm run storybook
```

Storybook s'ouvre sur le port 6006.

Diagramme 11/12/26
<img width="1623" height="738" alt="Capture d&#39;écran 2026-12-11 143840" src="https://github.com/user-attachments/assets/9e826dee-eb01-4818-8646-0053d47e7d1b" />

