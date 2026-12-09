# IMPLEMENTATION_PLAN · Les méconnues

> Phases, lots, gates et Definition of Done. L'agent travaille un lot à la fois, et un lot n'est fini que lorsque sa Definition of Done est remplie.

## 1. Phases

| Phase | Objectif | Gate pour passer à la suite |
| --- | --- | --- |
| 0 · Fondations | Projet Astro initialisé, docs remplies, tokens en place, `femmes.json` rédigé | Le site se lance (`npm run dev`) ; PRD et TRD relus |
| 1 · MVP | EX-01 à EX-04 et EX-07 (priorité haute), ainsi que EX-05 (priorité moyenne) | Toutes passent leurs critères d'acceptation |
| 2 · Finitions | Responsive complet, audit RGAA, éco-conception, performance | Aucune non-conformité bloquante |
| 3 · Mise en ligne | Déploiement GitHub Pages et README | Validation humaine avant publication |

## 2. Lots

| Lot | Phase | Contenu | Exigences | Statut |
| --- | --- | --- | --- | --- |
| L0.1 | 0 | Initialiser le projet Astro, configurer `site` et `base`, mettre en place `tokens.css` et `global.css`, écrire `femmes.json` (10 à 20 fiches) et le README initial (commandes et présentation, sans adresse publique) | RD-06 | Terminé |
| L0.2 | 0 | Créer `BaseLayout.astro` (head commun, un seul `h1`) et les pages vides | — | Terminé |
| L1.1 | 1 | Accueil : liste des femmes depuis le JSON, message si liste vide | EX-01, RM-01, RD-06 | Terminé |
| L1.2 | 1 | Filtres combinables (recherche + catégorie) selon les stratégies de TRD ADR-009, avec annonce du nombre de résultats | EX-02, RM-04, RM-05, TRD ADR-009 | Terminé |
| L1.3 | 1 | Pages de détail générées au build (`getStaticPaths`), title et meta description | EX-03, TRD ADR-001 | Terminé |
| L1.4 | 1 | Favoris : boutons, compteur, persistance `localStorage` | EX-04, RM-03, TRD ADR-002 | Terminé |
| L1.5 | 1 | Formulaire de proposition, validation accessible, apparition et persistance | EX-05, RD-01 à RD-05 | Terminé |
| L2.1 | 2 | Responsive 320 à 1440 px, zones tactiles 44 px | EX-06 | Terminé |
| L2.2 | 2 | Audit RGAA, tests Vitest des modules, audit Lighthouse | PRD §6, §7 | Terminé |
| L2.3 | 2 | Identité éditoriale des écrans et composants Astro réutilisables documentés dans Storybook | EX-01 à EX-06 | Terminé |
| L2.4 | 2 | Rendu des propositions avec `CarteFemme` et page statique de détail chargée depuis le stockage local | EX-03, EX-04, EX-05, TRD ADR-012 | Terminé |
| L2.5 | 2 | Pagination de la liste d'accueil, filtres appliqués à tous les résultats et région de statut annonçant la page | EX-01, EX-02, EX-06, RM-01, RM-04, RM-05, TRD ADR-013 | Terminé |
| L2.6 | 2 | Migrer les scripts applicatifs en TypeScript strict, typer le domaine, migrer le sitemap et vérifier les parcours | EX-02, EX-03, EX-04, EX-05, TRD ADR-014 | Terminé |
| L3.1 | 3 | Workflow GitHub Actions, publication, vérification des URLs sur Pages, ajout de l'adresse publique au README | EX-07, TRD ADR-004 | Terminé |
| L3.2 | 3 | SEO et GEO : HTML sémantique, titre et description propres à chaque page, URL canonique, Open Graph et JSON-LD selon le thème biographique | EX-03, RGAA §6 | Terminé |

> Un lot doit tenir en une session de travail. Trop gros ? Découpez-le.

## 3. Definition of Done

Un lot est terminé quand :

- [ ] Tous les critères d'acceptation des exigences liées sont remplis
- [ ] Les tests passent prévus pour le lot
- [ ] Après chaque lot, lancer `/audit-rgaa` sur les pages, composants et parcours concernés ; corriger les non-conformités bloquantes puis relancer le skill. Le skill est défini dans `.github/skills/audit-rgaa/SKILL.md` et ne modifie aucun fichier.
- [ ] Aucune valeur en dur : uniquement des tokens
- [ ] Aucune dépendance ajoutée sans justification
- [ ] Les docs sont à jour (APP_FLOW, BACKEND_SCHEMA, ADR si nouvelle décision)
- [ ] Le commit cite l'identifiant de l'exigence
- [ ] Une relecture humaine a validé le code, y compris les fiches du JSON pour L0.1