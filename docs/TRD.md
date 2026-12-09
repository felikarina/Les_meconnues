# TRD · Les méconnues

> Technical Requirements Document : le *comment*. **Source de vérité pour les choix techniques.**
> Une nouvelle décision technique = un nouvel ADR au §5, jamais une modification silencieuse.
> Se rapporte au PRD « Les méconnues » (exigences EX-01 à EX-07).

## 1. Stack

| Couche | Choix | Version |
| --- | --- | --- |
| Framework | Astro (génération de site statique) | 7.4.13 |
| Bundler / dev server | Vite (intégré à Astro) | 8.x |
| Runtime de développement | Node.js | 22.23.4 ou supérieur |
| Front | HTML, CSS et TypeScript compilé en JavaScript natif par Astro | — |
| Back | Aucun en V1 : données dans un JSON embarqué, état dans le `localStorage` | — |
| Hébergement | GitHub Pages (déploiement via GitHub Actions) | — |

## 2. Commandes

| Usage | Commande |
| --- | --- |
| Installer les dépendances | `npm install` |
| Lancer en local | `npm run dev` |
| Build de production | `npm run build` (sortie dans `dist/`) |
| Prévisualiser le build | `npm run preview` |
| Ouvrir Storybook en local | `npm run storybook` |
| Tests | `npm test` (Vitest, hors navigateur) |
| Lint | `npm run lint` (ESLint + Prettier) |

## 3. Architecture

```text
les-meconnues/
├── public/
│   ├── favicon.svg
│   └── images/femmes/         portraits locaux avec crédits dans le JSON
├── src/
│   ├── data/
│   │   └── femmes.json        liste de référence (RD-06)
│   ├── layouts/
│   │   └── BaseLayout.astro   head commun, h1 unique
│   ├── components/
│   │   ├── CarteFemme.astro   une fiche dans la liste
│   │   └── CarteFemme.stories.js
│   ├── pages/
│   │   ├── index.astro        liste (EX-01)
│   │   ├── femme/[id].astro   détail généré statiquement (EX-03)
│   │   └── proposer.astro     formulaire (EX-05)
│   ├── scripts/
│   │   ├── filtres.ts         filtrage combiné côté client
│   │   ├── favoris.ts         lecture/écriture localStorage
│   │   └── proposition.ts     validation et stockage local
│   └── styles/
│       ├── tokens.css         primitives, tokens sémantiques et composants
│       └── global.css         reset et styles communs
├── .storybook/                configuration Storybook (développement seulement)
│   ├── main.js
│   └── preview.js
└── docs/                      PRD, TRD, BACKEND_SCHEMA.md
```

- Le site est généré statiquement par Astro ; les pages de détail des fiches de référence sont créées au build depuis `femmes.json` (EX-03). Le détail des propositions locales est rendu côté client depuis le `localStorage` sur une route statique commune (TRD ADR-012). Le filtrage (EX-02), les favoris (EX-04) et les propositions (EX-05) sont gérés dans le navigateur par du TypeScript compilé en JavaScript natif au chargement de la page. Le navigateur charge les ressources statiques hébergées, mais aucune donnée saisie ou stockée localement n'est envoyée à un serveur.
- Un composant d'affichage n'a pas le droit d'écrire dans le `localStorage` ni de manipuler les données : il reçoit des données en props et délègue aux scripts de `src/scripts/`. Les écritures passent uniquement par `favoris.ts` et `proposition.ts`.

## 4. Conventions

- Nommage : fichiers en kebab-case, classes CSS en BEM (`.carte-femme__titre`), fonctions JavaScript/TypeScript en camelCase.
- Commits : `type(EX-xxx): description`, par exemple `feat(EX-04): persistance des favoris`.
- Langue du code et des commentaires : français.
- Chaque composant Astro porte son style dans une balise `<style>` scopée ; `tokens.css` contient les variables partagées.
- `tokens.css` sépare primitives, tokens sémantiques et tokens de composant. Un composant CSS ne consomme jamais de primitive ; voir `docs/DESIGN_SYSTEM.md`.
- Storybook utilise `@storybook-astro/framework` en dépendance de développement pour afficher les composants Astro sans ajouter de framework d'interface au site. Les stories chargent les tokens et styles globaux ; Storybook n'est pas inclus dans le build Astro.
- Les portraits des fiches sont des images locales optimisées. Les crédits et licences sont conservés dans le JSON ; les liens de provenance s'ouvrent dans un nouvel onglet.

## 5. Décisions techniques (ADR)

### ADR-001 · Astro plutôt qu'un site multi-pages écrit à la main

- **Contexte** : EX-03 exige une page de détail par femme, avec une adresse partageable et des métadonnées propres ; la liste de référence est un JSON.
- **Décision** : utiliser Astro pour générer statiquement `femme/[id].astro` depuis le JSON, avec `getStaticPaths`.
- **Alternatives écartées** : une seule page avec routage par fragment (`#/femme/x`), plus simple mais des URLs moins propres et un référencement faible ; un SPA (React, Vue), inutilement lourd pour un site de lecture.
- **Conséquences** : chaque fiche de référence a une vraie URL, un `title` et une meta description au build ; les propositions locales (EX-05) n'ont pas de page individuelle générée et utilisent la route statique commune de l'ADR-012.

### ADR-002 · État utilisateur dans le `localStorage`

- **Contexte** : EX-04 et EX-05 exigent que favoris et propositions survivent à un rechargement, sans backend.
- **Décision** : deux clés dédiées, `les-meconnues:favoris:v1` (liste d'identifiants) et `les-meconnues:propositions:v1` (tableau conforme à RD-06), lues au chargement et écrites à chaque changement ; si le stockage est indisponible, l'app fonctionne et le signale discrètement.
- **Alternatives écartées** : cookies, inadaptés et envoyés au serveur ; IndexedDB, surdimensionné pour quelques dizaines d'entrées.
- **Conséquences** : données liées au navigateur, perdues si l'utilisatrice les efface (risque assumé au PRD §9) ; le schéma est décrit dans `docs/BACKEND_SCHEMA.md`.
- **Implémentation** : les favoris utilisent deux stratégies échangeables conformes à l’interface `lire()` / `enregistrer(nouveauxFavoris)` : `creerStrategieFavorisLocalStorage(stockage)` pour la persistance et `creerStrategieFavorisMemoire(favorisInitial)` pour le repli session. L’initialisation sélectionne la stratégie applicable et bascule vers la mémoire si une écriture échoue.
- Les propositions réutilisent le pattern Strategy dans `src/scripts/propositions.ts`, avec les stratégies localStorage et mémoire exposant `lire()` / `ajouter(proposition)`. La mémoire ne peut garder une proposition que tant que la page reste active ; la liste d'accueil ne se base que sur le stockage local.

### ADR-003 · Hydratation minimale, JS natif

- **Contexte** : éco-conception (page sous 150 Ko) et accessibilité RGAA.
- **Décision** : aucun framework d'interface ; scripts vanilla modulaires chargés avec `defer` seulement sur les pages qui en ont besoin. Les annonces aux lecteurs d'écran passent par des régions `role="status"`.
- **Alternatives écartées** : intégrer React ou Preact dans Astro via des îlots, inutile sans état complexe partagé.
- **Conséquences** : bundle très léger et sans dépendance à l'exécution ; plus de code manuel pour la gestion du focus et des attributs ARIA. Les modules applicatifs sont écrits en TypeScript strict puis compilés en JavaScript natif par Astro (ADR-014).

### ADR-004 · Déploiement GitHub Pages par GitHub Actions

- **Contexte** : EX-07 demande une publication gratuite et documentée dans le README.
- **Décision** : workflow GitHub Actions officiel d'Astro (`withastro/action`) qui build et publie `dist/` sur GitHub Pages à chaque push sur `main`. `site` et `base` sont configurés dans `astro.config.mjs`.
- **Alternatives écartées** : branche `gh-pages` manuelle, source d'oublis ; Netlify, équivalent mais GitHub Pages suffit et reste dans le dépôt.
- **Conséquences** : déploiement automatique et reproductible ; les URLs doivent respecter `base` (sous-chemin du dépôt).

### ADR-005 · Mise à niveau vers Astro 7

- **Contexte** : l'installation d'Astro 5.18.2 a révélé cinq vulnérabilités via `npm audit`, dont une critique. Le correctif approuvé requiert une version majeure plus récente.
- **Décision** : utiliser Astro 7.4.13, Vite 8.x et Node.js 22.23.4 ou supérieur.
- **Alternatives écartées** : conserver Astro 5, qui reste concerné par les avis de sécurité détectés ; retenir Astro 7.3.8, proposé par `npm audit`, qui ne corrige pas toutes les plages de versions vulnérables signalées.
- **Conséquences** : l'environnement local doit utiliser Node.js 22.23.4 ou supérieur ; les commandes du TRD restent inchangées.

### ADR-006 · Hiérarchie des tokens CSS

- **Contexte** : les styles de composants consommaient directement des primitives d'espacement, de rayon et d'ombre, ce qui couplait leur apparence aux valeurs brutes du système.
- **Décision** : définir dans `src/styles/tokens.css` trois couches — primitives, tokens sémantiques et tokens de composant. Les styles de composants consomment uniquement les deux dernières ; les sémantiques et les composants peuvent référencer les primitives.
- **Alternatives écartées** : consommer directement les primitives dans chaque composant, ce qui duplique les choix visuels et complique les thèmes et variantes.
- **Conséquences** : chaque nouveau composant doit exposer ou réutiliser des tokens sémantiques/de composant ; la règle détaillée et les noms actuels sont dans `docs/DESIGN_SYSTEM.md`.

### ADR-007 · Storybook pour les composants Astro

- **Contexte** : les composants visuels doivent pouvoir être consultés et éprouvés indépendamment des pages de l'application.
- **Décision** : utiliser Storybook 10 avec `@storybook-astro/framework`, un framework communautaire compatible avec Astro 7. Les paquets Storybook restent des dépendances de développement et les stories utilisent directement les composants `.astro`.
- **Alternatives écartées** : intégrer Storybook dans le build Astro du site, ce qui alourdirait l'application publiée ; réécrire les composants pour React, contraire à la stack native.
- **Conséquences** : `npm run storybook` ouvre le catalogue local ; il reste un outil de développement non publié. La compatibilité de l'intégration communautaire doit être revérifiée lors d'une mise à niveau majeure.

### ADR-008 · Portraits locaux avec provenance

- **Contexte** : les cartes doivent montrer un portrait sans charger de ressource externe à l'exécution, conformément au périmètre et aux contraintes de performance du projet.
- **Décision** : intégrer dans `public/images/femmes/` des images de provenance libre vérifiée, redimensionnées localement ; stocker le crédit, la source et la licence dans les fiches du JSON. Une image douteuse ou indisponible n'est pas remplacée par une attribution incertaine.
- **Alternatives écartées** : charger les images depuis Wikimedia ou d'autres sites au runtime, ce qui ajouterait des requêtes externes et des dépendances réseau ; utiliser un portrait sans licence ou attribution vérifiable.
- **Conséquences** : les images ne nécessitent aucune API externe. Les cartes sans portrait affichent un état de remplacement accessible et explicite.

### ADR-009 · Pattern Strategy pour les filtres

- **Contexte** : EX-02, RM-04 et RM-05 exigent des filtres combinables par catégorie et par texte, avec une recherche insensible à la casse et aux accents. La logique doit pouvoir accueillir d'autres critères sans devenir un prédicat monolithique.
- **Décision** : dans `src/scripts/filtres.ts`, représenter chaque critère par une fonction stratégie de même interface. Appliquer les stratégies actives en combinaison ET : une fiche est retenue si elle satisfait chaque critère actif. La stratégie de recherche normalise la casse et les accents.
- **Alternatives écartées** : un prédicat unique rempli de conditions, moins facile à étendre et à tester ; une hiérarchie de classes, inutile pour ces stratégies en JavaScript natif.
- **Conséquences** : chaque critère peut être testé séparément et la composition doit vérifier la combinaison ET. Ajouter un critère revient à ajouter sa stratégie et à l'activer dans la composition, sans dépendance supplémentaire.

### ADR-010 · Feuilles de style externes au HTML

- **Contexte** : l'audit RWEB_0042 signale des blocs CSS intégrés au HTML. Astro inline automatiquement les petites feuilles de style du build, ce qui empêche leur mise en cache séparée.
- **Décision** : désactiver l'inlining automatique avec `build.inlineStylesheets: 'never'` afin de servir les styles générés comme fichiers CSS externes.
- **Alternatives écartées** : conserver l'inlining automatique, qui maintient les styles dans chaque document HTML et échoue au critère.
- **Conséquences** : le navigateur fait des requêtes CSS séparées, mais peut mettre ces fichiers en cache entre les pages et les visites.

### ADR-011 · Métadonnées SEO/GEO et données structurées

- **Contexte** : EX-03 exige des pages partageables avec des métadonnées propres ; le thème éditorial présente des biographies historiques pouvant être comprises comme des entités.
- **Décision** : centraliser les métadonnées communes dans `BaseLayout.astro`, avec titre, description, URL canonique, Open Graph, robots et JSON-LD configurables par page. Les fiches de détail utilisent `Person` et `BreadcrumbList` ; l'accueil utilise `CollectionPage` avec un `ItemList` ; les pages utilitaires utilisent `WebPage`.
- **Alternatives écartées** : duplications de balises dans chaque page, moins fiables lors des évolutions ; données structurées absentes, moins lisibles pour les moteurs et les systèmes de réponse.
- **Conséquences** : chaque document statique possède des métadonnées propres au build, sans dépendance externe ni donnée dynamique.

### ADR-012 · Détail client des propositions locales

- **Contexte** : EX-03 et EX-05 demandent que les propositions affichées comme les fiches de référence puissent être découvertes, mais les propositions n'existent que dans le `localStorage` et ne sont pas connues au build Astro.
- **Décision** : ajouter une page statique commune `/proposition/` qui charge la proposition depuis `les-meconnues:propositions:v1` selon le paramètre `id`. Les cartes ouvrent cette route ; les champs affichés et les métadonnées visibles sont mis à jour avec des API DOM sûres. La page est exclue de l'indexation.
- **Alternatives écartées** : créer une route Astro par proposition, impossible à partir des données privées au build ; lier vers `/femme/[id]/`, qui ne serait pas générée et aboutirait à une page 404.
- **Conséquences** : le détail fonctionne dans le navigateur qui possède la proposition et après rechargement ; le lien ne partage pas les données avec d'autres navigateurs. Si la proposition est absente, la page affiche un message explicite. Aucun serveur ni transfert de données n'est ajouté.

### ADR-013 · Pagination client de la liste de référence

- **Contexte** : l'accueil affiche toutes les cartes simultanément, ce qui alourdit le DOM et la complexité mesurée par EcoIndex, même si les images des cartes sont différées.
- **Décision** : conserver le rendu statique de toutes les fiches pour le fonctionnement sans JavaScript, puis n'attacher au `<ul>` que huit cartes à la fois. Le script de filtres garde les éléments de toutes les fiches en mémoire, applique d'abord les stratégies de recherche, catégorie et favoris à l'ensemble, puis rend la page correspondante. Les propositions locales sont ajoutées à cette collection avant filtrage. Les changements de page ne rechargent pas le document et annoncent le total filtré et la page courante dans la région `role="status"` existante.
- **Alternatives écartées** : cacher les cartes hors page avec CSS ou l'attribut `hidden`, car elles resteraient dans le DOM mesuré ; tronquer la liste, car cela ferait perdre des fiches ; charger les cartes depuis une API ou ajouter une dépendance, contraires au périmètre statique et sans serveur.
- **Conséquences** : au plus huit cartes sont attachées à la liste à la fois lorsque JavaScript est actif. Sans JavaScript, les fiches statiques restent toutes visibles. Les filtres continuent de porter sur l'ensemble des fiches, et aucune requête réseau ni dépendance n'est ajoutée.

### ADR-014 · TypeScript strict pour les modules applicatifs

- **Contexte** : les scripts de filtrage, de favoris, de propositions et le générateur du sitemap sont du code applicatif maintenu sans types de domaine explicites ; les évolutions de données et de DOM doivent rester vérifiables.
- **Décision** : écrire ces modules en TypeScript, avec `strict: true`, des types de domaine partagés dans `src/types.ts` et aucun `any` non justifié. Astro compile ces modules en JavaScript natif. Le compilateur TypeScript est une dépendance de développement et `npm run check` valide le code.
- **Alternatives écartées** : conserver du JavaScript avec des annotations opportunistes, qui ne garantit pas les contrats métier à la compilation.
- **Conséquences** : les modules `src/scripts/*.ts` et `src/pages/sitemap.xml.ts` sont contrôlés par `tsc --noEmit` ; les tests Vitest JavaScript importent directement les modules TypeScript.

## 6. Sécurité

- Aucun secret : le projet n'en a pas, tout est statique et côté client.
- Toute entrée du formulaire (EX-05) est validée côté client (RD-01 à RD-05) ; il n'y a pas de serveur, la validation sert la qualité des données locales.
- Aucun `innerHTML` avec des données externes : rendu par `textContent` et création de nœuds.
- Politique de référence stricte : pas de scripts tiers, pas de police distante, pas d'appel à une API ou à un service tiers. Le navigateur charge uniquement les ressources statiques du site.

## 7. Tests

- Tests unitaires Vitest sur les modules purs : `filtres.ts` (combinaison, accents, casse), `favoris.ts` (ajout, retrait, compteur), `propositions.ts` (validation RD-01 à RD-05).
- Tests d'accessibilité avec axe-core lancés sur les pages du build (`npm run build && npm run preview` puis script d'audit) ; objectif Lighthouse accessibilité ≥ 95 (PRD §7).
- Vérification manuelle à chaque livraison : parcours EX-01 à EX-07 au clavier, à 320 px et à 1440 px de large, et après rechargement.
- Pour vérifier le seuil de 150 Ko du PRD §6, mesurer, pour chaque page, la somme non compressée de son HTML initial et de toutes les ressources locales nécessaires à son affichage initial (CSS, JS, images, polices et données chargées).

## 8. Déploiement

- GitHub Pages, via le workflow Actions d'Astro, déclenché par chaque push sur `main`.
- Avant chaque mise en ligne : `npm run lint` et `npm test` doivent passer, le build doit réussir, et un correcteur humain relit les fiches ajoutées au JSON.
- Le README à la racine donne l'adresse publique de l'app et les commandes de démarrage (EX-07).