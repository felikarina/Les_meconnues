# DESIGN_SYSTEM · Les méconnues

> Règle d'or : jamais de valeur en dur, et on réutilise un composant avant d'en créer un.

## 1. Tokens

Fichier source : `src/styles/tokens.css`

### 1.1 Couleurs

| Token | Valeur | Usage | Contraste |
| --- | --- | --- | --- |
| `--color-action-primary` | `#6d28d9` | Boutons principaux | Blanc sur violet : contraste supérieur à 7:1 |
| `--color-text-default` | `#171a21` | Texte courant | 17:1 sur blanc |
| `--color-text-subtle` | `#3f4451` | Texte secondaire | 9:1 sur blanc |
| `--color-text-inverse` | `#ffffff` | Texte sur fond sombre | Blanc sur `--color-bg-inverse` : contraste supérieur à 12:1 |
| `--color-text-brand` | `#5b21b6` | Texte de marque | 8:1 sur blanc |
| `--color-text-success` | `#15803d` | Messages de succès | 5:1 sur blanc |
| `--color-bg-default` | `#ffffff` | Fond principal | — |
| `--color-bg-subtle` | `#f5f0ff` | Fond secondaire | — |
| `--color-bg-inverse` | `#2e1065` | Fond sombre | — |
| `--color-bg-danger` | `#c62828` | Fond des messages d'erreur | Blanc sur rouge : contraste supérieur à 5:1 |
| `--color-border-default` | `#e4e4ea` | Bordures | — |
| `--color-border-strong` | `#6d28d9` | Bordures importantes | — |
| `--color-border-focus` | `#15803d` | Indicateur de focus | Vert foncé sur blanc : contraste supérieur à 5:1 |
| `--color-border-danger` | `#c62828` | Bordures d'erreur | — |

### 1.2 Espacements

| Token | Valeur |
| --- | --- |
| `--space-1` | `0.25rem` |
| `--space-2` | `0.5rem` |
| `--space-4` | `1rem` |
| `--space-6` | `1.5rem` |
| `--space-8` | `2rem` |
| `--space-12` | `3rem` |
| `--space-16` | `4rem` |
| `--space-24` | `6rem` |

### 1.3 Typographie

| Token | Valeur | Usage |
| --- | --- | --- |
| `--font-family-base` | `"Atkinson Hyperlegible", system-ui, sans-serif` | Police principale |
| `--font-size-100` | `0.875rem` | Petit texte |
| `--font-size-200` | `1rem` | Texte courant |
| `--line-height-body` | `1.5` | Hauteur de ligne |
| `--font-weight-semibold` | `600` | Texte semi-gras |

La police « Atkinson Hyperlegible » est utilisée lorsqu'elle est déjà disponible sur l'appareil. Aucun fichier ou service externe n'est téléchargé ; `system-ui` puis `sans-serif` constituent les alternatives.

### 1.4 Autres fondations

| Token | Valeur | Usage |
| --- | --- | --- |
| `--radius-md` | `8px` | Coins arrondis standards |
| `--radius-lg` | `16px` | Coins arrondis des cartes |
| `--border-width-default` | `1px` | Épaisseur des bordures |
| `--focus-ring-width` | `3px` | Épaisseur du focus |
| `--focus-ring-offset` | `2px` | Décalage du focus |
| `--duration-base` | `250ms` | Durée des animations |
| `--shadow-raised` | `0 4px 16px rgb(23 26 33 / 0.12)` | Ombre des cartes |
| `--size-control-min` | `44px` | Taille minimale des contrôles |
| `--opacity-disabled` | `0.6` | Opacité des éléments désactivés |

## 2. Composants

| Composant | Implémentation | Variantes | Règles d'accessibilité |
| --- | --- | --- | --- |
| Bouton | Éléments `<button>` dans `src/components/Favori.astro` et `src/components/FormulaireProposition.astro` | primaire, secondaire selon l'action | Focus visible, libellé explicite, taille minimale de 44px |
| Champ de formulaire | Éléments natifs dans `src/components/FormulaireProposition.astro` | texte, sélection, zone de texte | Label visible, erreur reliée par `aria-describedby` |
| Carte | `src/components/CarteFemme.astro` | standard, surélevée, survolée | Contraste suffisant, contenu compréhensible |

## 3. Règles d'usage

- Utiliser les tokens CSS, pas de valeurs en dur.
- Réutiliser les composants existants avant d'en créer de nouveaux.
- Utiliser un seul bouton primaire par écran lorsque c'est pertinent.
- Les icônes seules doivent toujours avoir un libellé accessible.
- Tous les éléments interactifs doivent avoir un focus visible.
- Respecter une taille minimale de 44px pour les contrôles.
- Respecter la préférence utilisateur `prefers-reduced-motion`.
- Utiliser les couleurs sémantiques pour faciliter le passage au thème sombre.
- Ne jamais communiquer une information uniquement par la couleur.
- Vérifier les contrastes des textes et des éléments interactifs.
