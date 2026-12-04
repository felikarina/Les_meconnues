# DESIGN_SYSTEM · Les méconnues

> Règle d'or : jamais de valeur visuelle en dur ; un composant consomme uniquement un token sémantique ou un token de composant.

## 1. Architecture des tokens

Fichier source : `src/styles/tokens.css`

Les tokens sont organisés en trois couches :

1. **Primitives** (`--primitive-*`) : valeurs brutes du système. Elles ne sont consommées que par les définitions de tokens.
2. **Tokens sémantiques** : expriment une intention, par exemple `--color-text-default`. Les composants et les styles globaux peuvent les consommer.
3. **Tokens de composant** : API de personnalisation d'un composant, par exemple `--carte-femme-padding`. Ils peuvent référencer des primitives ou des tokens sémantiques.

Un composant ne référence jamais directement `--primitive-*`. Pour modifier l'échelle visuelle, on change la primitive ; pour modifier une intention ou un composant, on change le token correspondant sans disperser les valeurs dans les styles.

### 1.1 Primitives

| Token | Valeur | Usage |
| --- | --- | --- |
| `--primitive-color-brand-50` | `#f5f0ff` | Fond de marque clair |
| `--primitive-color-brand-600` | `#6d28d9` | Marque et action principale |
| `--primitive-color-brand-700` | `#5b21b6` | Texte de marque |
| `--primitive-color-brand-950` | `#2e1065` | Fond de marque sombre |
| `--primitive-color-neutral-0` | `#ffffff` | Blanc |
| `--primitive-color-neutral-200` | `#e4e4ea` | Bordure claire |
| `--primitive-color-neutral-700` | `#3f4451` | Texte secondaire |
| `--primitive-color-neutral-900` | `#171a21` | Texte principal |
| `--primitive-color-green-50` | `#f1f8f2` | Fond clair des dates |
| `--primitive-color-green-700` | `#15803d` | Vert foncé |
| `--primitive-color-red-700` | `#c62828` | Rouge |
| `--primitive-space-0` | `0` | Absence d'espacement |
| `--primitive-space-1` à `--primitive-space-24` | `0.25rem` à `6rem` | Échelle d'espacement (1, 2, 4, 6, 8, 12, 16, 24) |
| `--primitive-font-family-base` | `"Atkinson Hyperlegible", system-ui, sans-serif` | Famille de police |
| `--primitive-font-size-100`, `--primitive-font-size-200`, `--primitive-font-size-300`, `--primitive-font-size-400`, `--primitive-font-size-500` | `0.875rem`, `1rem`, `1.25rem`, `2rem`, `3rem` | Échelle de tailles |
| `--primitive-line-height-body` | `1.5` | Hauteur de ligne |
| `--primitive-font-weight-semibold` | `600` | Graisse semi-grasse |
| `--primitive-radius-md`, `--primitive-radius-lg` | `8px`, `16px` | Échelle de rayons |
| `--primitive-border-width-default` | `1px` | Épaisseur de bordure |
| `--primitive-focus-ring-width`, `--primitive-focus-ring-offset` | `3px`, `2px` | Géométrie du focus |
| `--primitive-duration-base` | `250ms` | Durée |
| `--primitive-shadow-raised` | `0 4px 16px rgb(23 26 33 / 0.12)` | Ombre |
| `--primitive-size-control-min` | `44px` | Taille minimale |
| `--primitive-size-card-image-inline`, `--primitive-size-card-image-block`, `--primitive-size-card-min-inline`, `--primitive-size-page-max-inline`, `--primitive-size-detail-portrait-block` | `6rem`, `7.5rem`, `18rem`, `75rem`, `32rem` | Dimensions des cartes, page et détail |
| `--primitive-opacity-disabled` | `0.6` | Opacité |

La police « Atkinson Hyperlegible » n'est utilisée que si elle est disponible sur l'appareil ; aucune police distante n'est téléchargée.

### 1.2 Tokens sémantiques

| Token | Primitive référencée | Intention |
| --- | --- | --- |
| `--color-action-primary` | `--primitive-color-brand-600` | Action principale |
| `--color-text-default` | `--primitive-color-neutral-900` | Texte courant (17:1 sur blanc) |
| `--color-text-subtle` | `--primitive-color-neutral-700` | Texte secondaire (9:1 sur blanc) |
| `--color-text-inverse` | `--primitive-color-neutral-0` | Texte sur fond sombre |
| `--color-text-brand` | `--primitive-color-brand-700` | Texte de marque (8:1 sur blanc) |
| `--color-text-success` | `--primitive-color-green-700` | Message de succès (5:1 sur blanc) |
| `--color-text-danger` | `--primitive-color-red-700` | Texte d’erreur |
| `--color-bg-default` | `--primitive-color-neutral-0` | Fond principal |
| `--color-bg-subtle` | `--primitive-color-brand-50` | Fond secondaire |
| `--color-bg-inverse` | `--primitive-color-brand-950` | Fond sombre |
| `--color-bg-danger` | `--primitive-color-red-700` | Fond d'erreur |
| `--color-border-default` | `--primitive-color-neutral-200` | Bordure courante |
| `--color-border-strong` | `--primitive-color-brand-600` | Bordure importante |
| `--color-border-focus` | `--primitive-color-brand-600` | Focus visible |
| `--color-border-danger` | `--primitive-color-red-700` | Bordure d'erreur |
| `--font-family-body`, `--font-size-body`, `--line-height-body` | Primitives typographiques correspondantes | Texte courant |
| `--font-size-card-title` | `--primitive-font-size-300` | Titre éditorial d’une carte |
| `--font-size-page-title`, `--font-size-section-title` | Primitives typographiques correspondantes | Titres de page et de section |
| `--font-size-small`, `--font-weight-emphasis` | Primitives typographiques correspondantes | Petit texte et emphase |
| `--radius-control`, `--radius-card` | Primitives de rayon correspondantes | Contrôles et cartes |
| `--focus-ring-width`, `--focus-ring-offset` | Primitives de focus correspondantes | Focus clavier |
| `--motion-duration-base` | `--primitive-duration-base` | Durée d'interaction |
| `--shadow-card-raised` | `--primitive-shadow-raised` | Élévation de carte |
| `--size-control-min` | `--primitive-size-control-min` | Taille minimale des contrôles |
| `--state-opacity-disabled` | `--primitive-opacity-disabled` | État désactivé |

Les thèmes futurs redéfiniront les tokens sémantiques, sans modifier les composants ni les primitives.

### 1.3 Tokens de composant

| Préfixe | Composant | API de personnalisation |
| --- | --- | --- |
| `--layout-*` | `BaseLayout.astro` | Marges, espacements, motif d'arrière-plan, intensité et épaisseur du trait, bordure d'en-tête et identité du site |
| `--accueil-*` | `pages/index.astro` | Espacements de section et de liste |
| `--panneau-filtres-*` | `PanneauFiltres.astro` | Dimensions des contrôles spécifiques du panneau de filtres |
| `--badge-editorial-*` | `BadgeEditorial.astro` | Fonds et couleurs des variantes catégorie et période |
| `--carte-femme-*` | `CarteFemme.astro` | Espacement, fond, bordure, rayon, ombre, couleurs et dimensions du portrait |

Les styles de ces composants ne consomment que les tokens sémantiques et de composant ; les primitives ne servent qu'à définir ces API.

## 2. Composants

| Composant | Implémentation | Variantes | Règles d'accessibilité |
| --- | --- | --- | --- |
| Bouton d'action | `src/components/BoutonAction.astro` | Principale, secondaire, texte, favori | Élément natif `<button>` ou `<a>` selon l'action ; nom explicite, focus visible, cible minimale de 44px |
| Champ de formulaire | `src/components/ChampFormulaire.astro` | Texte, recherche, sélection, zone de texte, erreur | Label visible, indication textuelle obligatoire/facultatif, erreur reliée par `aria-describedby` et `aria-invalid` |
| Repère éditorial | `src/components/BadgeEditorial.astro` | Catégorie, période | Texte visible, aucune information transmise par la couleur seule |
| Navigation | `src/components/NavigationSite.astro` | En-tête commun | Navigation nommée, liens explicites, compteur de favoris annoncé |
| Introduction | `src/components/IntroductionEditoriale.astro` | Avec portrait local ou portrait indisponible | Texte de présentation, image avec alternative et liens de découverte |
| Filtres | `src/components/PanneauFiltres.astro` | Catégories issues du JSON | Recherche et sélection avec labels, réinitialisation accessible |
| Carte | `src/components/CarteFemme.astro` | Avec portrait local ou portrait indisponible, lien de détail présent ou absent | Nom, catégorie et période en tête ; texte en dessous ; image alternative fidèle ; crédits lisibles ; liens de source ouverts dans un nouvel onglet avec une cible tactile minimale de 44px |
| Portrait détaillé | `src/components/PortraitEditorial.astro` | Avec portrait local ou portrait indisponible | Repères, description, favoris, sources et retour à la liste |
| Formulaire de proposition | `src/components/FormulaireProposition.astro` | Champs vides, erreurs documentées sur les stories de champ | Labels visibles, erreurs associées, compteur annoncé et message de statut |

Chaque composant visuel possède des stories dans `src/components/*.stories.js`. Les stories présentent les variantes et états utiles sans ajouter de dépendance au site ; Storybook est un outil de développement et n'est pas chargé par le site. Tous les composants consomment les tokens existants, sans redéfinir la palette ni les typographies.

## 3. Règles d'usage

- Ne jamais utiliser de valeur visuelle en dur dans un composant.
- Utiliser `.surface-lecture` pour placer les blocs de texte sur un fond uni opaque et préserver leur lisibilité sur le motif d'arrière-plan.
- Un composant ne consomme jamais une primitive ; il utilise un token sémantique ou de composant.
- Les primitives sont référencées uniquement par les définitions de tokens.
- Réutiliser les composants existants avant d'en créer de nouveaux.
- Utiliser un seul bouton primaire par écran lorsque c'est pertinent.
- Les icônes seules doivent toujours avoir un libellé accessible.
- Tous les éléments interactifs doivent avoir un focus visible.
- Respecter une taille minimale de 44px pour les contrôles.
- Respecter la préférence utilisateur `prefers-reduced-motion`.
- Utiliser les couleurs sémantiques pour faciliter le passage au thème sombre.
- Ne jamais communiquer une information uniquement par la couleur.
- Vérifier les contrastes des textes et des éléments interactifs.
- Ne jamais utiliser `tabindex="-1"`.
