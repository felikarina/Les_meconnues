# BACKEND_SCHEMA · Les méconnues

> **Aucun backend en V1** (PRD §11, TRD ADR-002). Les données vivent dans le `localStorage` du navigateur. N'ajoute ni serveur, ni base de données, ni API.

## 1. Stockage local

Deux clés distinctes, préfixées par le nom de l'app :

- `les-meconnues:favoris:v1` : les favoris (EX-04)
- `les-meconnues:propositions:v1` : les femmes proposées via le formulaire (EX-05)

La liste de référence des femmes n'est pas stockée : elle vit dans `src/data/femmes.json`, embarquée au build (RM-01).

### 1.1 Clé `les-meconnues:favoris:v1`

- **Valeur** : un tableau JSON d'identifiants de femmes, dans l'ordre d'ajout des favoris.

| Champ | Type | Description |
| --- | --- | --- |
| (tableau) | texte | Chaque entrée est l'`id` d'une femme du JSON de référence ou d'une proposition locale |

Exemple :

```json
["9c1e", "a7f3"]
```

Un favori qui pointe vers un identifiant absent de la liste affichée (JSON modifié entre-temps) est ignoré à l'affichage, sans être supprimé.

### 1.2 Clé `les-meconnues:propositions:v1`

- **Valeur** : un tableau JSON de femmes proposées, dans l'ordre d'ajout. Chaque entrée respecte la structure RD-06.

| Champ | Type | Obligatoire | Description |
| --- | --- | --- | --- |
| id | texte | Oui | Identifiant unique, par exemple `crypto.randomUUID()` ; préfixé `prop-` pour le distinguer des identifiants du JSON de référence |
| nom | texte | Oui | 80 caractères maximum, unique sans tenir compte des majuscules (RD-01, RD-05) |
| categorie | texte | Oui | Une des catégories fixes du JSON de référence (RD-02) |
| portrait | texte | Oui | Description courte, 500 caractères maximum (RD-03) |
| periode | texte ou `null` | Non | Année ou période, 20 caractères maximum ; enregistrée comme `null` si le champ est vide (RD-04) |
| creeLe | texte | Oui | Date et heure de création, au format ISO |

Exemple :

```json
[
  {
    "id": "prop-4d2b",
    "nom": "Alice Guy",
    "categorie": "Arts",
    "portrait": "Pionnière du cinéma, première réalisatrice de l'histoire du film narratif.",
    "periode": "1873 - 1968",
    "creeLe": "2026-11-27T14:32:00.000Z"
  }
]
```

### 1.3 Images des fiches de référence

Les fiches du JSON peuvent contenir un objet `image` optionnel. Ses images sont des fichiers locaux dans `public/images/femmes/`, référencés sans slash initial afin que le composant puisse appliquer le `base` GitHub Pages.

| Champ | Type | Obligatoire avec `image` | Description |
| --- | --- | --- | --- |
| src | texte | Oui | Chemin local sous `public/`, par exemple `images/femmes/ada-lovelace.jpg` |
| alt | texte | Oui | Description fidèle de l'image ; les portraits non confirmés sont décrits comme tels |
| credit | texte | Oui | Auteur ou organisme crédité, avec mention du redimensionnement lorsque requis |
| source | URL | Oui | Page de provenance du fichier, ouverte dans un nouvel onglet |
| license.name | texte | Oui | Licence ou statut de réutilisation |
| license.url | URL | Non | Lien vers la licence, notamment pour les licences Creative Commons |

Les images de référence sont optimisées et servies localement ; aucune image distante n'est chargée à l'affichage. Une fiche sans image utilise un état de remplacement explicite. Les propositions locales ne sont pas concernées et conservent le schéma RD-06.

### 1.4 Détail d'une proposition locale

La route statique `/proposition/` accepte un identifiant dans le paramètre `id`. Le navigateur cherche une proposition correspondante dans `les-meconnues:propositions:v1` et affiche son détail. Cette page ne copie ni ne transmet les données ; sans la proposition dans le stockage local courant, elle affiche un message d'indisponibilité. Le lien n'est donc pas partageable entre navigateurs.

## 2. Règles d'accès au stockage

- Toute lecture et toute écriture du `localStorage` passent par un `try/catch` : s'il est indisponible, les favoris fonctionnent en mémoire et le formulaire garde la proposition temporaire dans la page courante, en le signalant (EX-04, EX-05, TRD ADR-002). Cette proposition temporaire ne peut pas survivre à une navigation ou à un rechargement sans moyen de stockage persistant et ne peut pas ouvrir son détail local.
- Une valeur illisible ou non conforme au schéma (pas un tableau, champ obligatoire manquant) est ignorée : on repart d'une liste vide pour cette clé, sans planter.
- Les catégories proposées proviennent des valeurs distinctes de `categorie` présentes dans le JSON de référence (RD-02).
- À l'affichage, les propositions sont fusionnées avec le JSON de référence : les propositions sont en tête, de la plus récente à la plus ancienne, puis viennent les fiches du JSON de référence dans leur ordre d'origine ; les noms en doublon sont exclus (RM-02, RD-05).
- Les accès aux clés de stockage passent par `src/scripts/favoris.ts` et `src/scripts/propositions.ts` ; le formulaire et le rendu de la liste utilisent ces stratégies et utilitaires (TRD §3).

## 3. Données personnelles (RGPD)

| Donnée | Pourquoi on la garde | Durée de conservation |
| --- | --- | --- |
| Identifiants des femmes mises en favori | Afficher le compteur et retrouver ses portraits préférés | Jusqu'à ce que l'utilisatrice retire le favori ou vide les données de son navigateur |
| Femmes proposées (nom, catégorie, portrait, période, date de création `creeLe`) | Faire apparaître la proposition dans la liste et enregistrer sa date de création | Jusqu'à ce que l'utilisatrice vide les données de son navigateur |

Aucune donnée ne quitte le navigateur.