# Résultats des audits

## Éco-conception — EcoIndex

Le score EcoIndex passe de **C (64/100)** avant optimisation à **A (84/100)**
après optimisation.

| Indicateur | Avant | Après |
| --- | ---: | ---: |
| Score EcoIndex | C · 64/100 | A · 84/100 |
| Poids de la page | 0,439 Mo | 0,135 Mo |
| Éléments dans le DOM | 624 | 241 |
| Requêtes HTTP | 38 | 18 |
| Bonnes pratiques — OK | 12 | 13 |
| Bonnes pratiques — à surveiller | 1 | 0 |
| Bonnes pratiques — échec | 1 | 1 |

<details>
<summary>Voir les captures EcoIndex avant et après</summary>

| Avant optimisation | Après optimisation |
| --- | --- |
| <img src="./EcoIndex_Avant.png" alt="Résultat EcoIndex avant optimisation : score C, 64 sur 100." width="360"> | <img src="./EcoIndex_Apres.png" alt="Résultat EcoIndex après optimisation : score A, 84 sur 100." width="360"> |

</details>

## Qualité — Lighthouse

| Appareil | Performances | Accessibilité | Bonnes pratiques | SEO | Navigation agentique |
| --- | ---: | ---: | ---: | ---: | ---: |
| Mobile | 99 | 100 | 96 | 100 | 2/2 |
| Bureau | 100 | 100 | 96 | 100 | 2/2 |

<details>
<summary>Voir les captures Lighthouse mobile et desktop</summary>
<img src="./LighthouseMobile.png" alt="Score lightouse mobile" width="800">

<img src="./LightouseDesktop.png" alt="Score lightouse desktop" width="800">
</details>

## Accessibilité — audit ciblé d'un parcours RGAA

**Date :** 9 décembre 2026

**Périmètre :** site publié, parcours accueil → recherche et catégorie → détail
d'une fiche → formulaire de proposition. L'envoi du formulaire a été testé avec
des champs obligatoires vides afin de vérifier les erreurs et le déplacement du
focus.

**Éléments interactifs examinés :** liens de navigation et de fil d'Ariane,
recherche, sélection de catégorie, filtre des favoris, réinitialisation,
pagination, liens vers les portraits, boutons favoris, liens de sources,
champs du formulaire, envoi et annulation.

| Critère | Statut |
| --- | --- |
| Noms accessibles des liens, boutons et champs | Conforme sur le parcours testé : les contrôles ont un texte ou un label associé. Les boutons favoris nomment la femme concernée. |
| Navigation au clavier et focus visible | Conforme sur les contrôles parcourus avec Tab : le focus est visible et l'ordre suit le contenu. |
| Formulaire : labels, erreurs et focus | Conforme sur l'envoi invalide testé : les labels sont visibles, les erreurs sont reliées par `aria-describedby`, `aria-invalid` est renseigné et le focus va au premier champ en erreur. |
| Annonce des changements et erreurs | Conforme : les résultats, compteurs et messages utilisent `role="status"` et/ou `aria-live="polite"`. L'annonce effective a été vérifiée avec un lecteur d'écran. |
| Contraste des couleurs du parcours | Conforme pour les couples vérifiés : texte `#171a21` sur blanc `#ffffff` **17,41:1** ; texte secondaire `#3f4451` sur blanc **9,74:1** ; texte de marque `#5b21b6` sur fond subtil `#f5f0ff` **8,04:1** ; erreur `#c62828` sur blanc **5,62:1** ; texte `#171a21` sur badge vert `#37a360` **5,45:1** ; focus `#6d28d9` sur fond subtil **6,36:1**. Tous dépassent 4,5:1. |
| Taille minimale des contrôles | Point de vigilance : les liens, boutons et champs examinés font au moins 44 px de haut. La case « favoris » à cocher mesure 32 × 32 px. |
| Hiérarchie des titres | Conforme sur les pages examinées : un seul `h1` est présent par page. |

## Données structurées

Les données structurées sont produites dans les pages Astro et injectées par
`BaseLayout.astro` dans un script `application/ld+json`. Une page
d'accueil et une fiche de référence :

| Page | Types attendus |
| --- | --- |
| `/` | `CollectionPage`, avec un `ItemList` dans `mainEntity` |
| `/femme/<id>/` | `Person` et `BreadcrumbList` ; `mainEntityOfPage` contient un `ProfilePage` en français |

<details>
<summary>Voir les captures du JSON-LD sur le site publié</summary>

**Accueil — `CollectionPage` et `ItemList`**

<img src="./LDJSON_collection.png" alt="Code source de la page d’accueil montrant le JSON-LD CollectionPage et sa liste ItemList de 28 femmes." width="800">

**Fiche Ada Lovelace — `Person`, `ProfilePage` et `BreadcrumbList`**

<img src="./LDJSON_portrait.png" alt="Code source de la fiche Ada Lovelace montrant le JSON-LD Person, ProfilePage avec inLanguage fr et BreadcrumbList." width="800">

</details>


### Avertissement Schema.org corrigé

Sur https://validator.schema.org/ le validateur signalait `inLanguage` comme propriété inconnue de `Person`.
Cette propriété décrit la langue du contenu de la page, pas une caractéristique
de la personne : elle a donc été déplacée dans l'objet `ProfilePage` référencé
par `mainEntityOfPage`. La vérification locale confirme la structure JSON-LD sur
les 28 pages de détail générées : `Person` ne porte plus `inLanguage`, et
`ProfilePage` porte `inLanguage: "fr"`.

