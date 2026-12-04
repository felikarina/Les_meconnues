---
name: audit-rgaa
description: Audite une page ou un composant du projet selon les critères RGAA. À lancer après chaque lot et après toute création ou modification d'interface ou de formulaire.
---

# Audit RGAA

Audite uniquement les pages, composants et parcours concernés par le lot en cours. Consulte les exigences d'accessibilité du PRD, le parcours correspondant dans `docs/APP_FLOW.md` et les règles visuelles dans `docs/DESIGN_SYSTEM.md`.

1. Lister les éléments interactifs présents et ceux prévus par les exigences du périmètre.
2. Vérifier que chacun possède un nom accessible (texte visible, label ou nom ARIA pertinent).
3. Vérifier la navigation au clavier et la visibilité du focus. Signaler les cibles interactives inférieures à 44 px.
4. Vérifier le contraste des textes : ratio minimum de 4,5:1. Préciser les couleurs et les ratios vérifiés.
5. Pour les formulaires, vérifier les labels visibles, l'association des erreurs au champ (`aria-describedby`, `aria-invalid`) et l'annonce des erreurs.
6. Vérifier que les messages de statut dynamiques sont annoncés avec une région adaptée (`role="status"` ou `aria-live`).

Ne modifie aucun fichier. Distingue les défauts constatés des contrôles impossibles ou non applicables, et n'affirme pas qu'un test navigateur a été effectué s'il s'agit d'une inspection statique.

## Sortie attendue

Commencer par résumer le périmètre et lister les éléments interactifs. Puis fournir un tableau avec les colonnes :

| Critère | Statut (conforme ou non conforme) | Correctif proposé |
| --- | --- | --- |

Pour chaque non-conformité, donner un correctif concret et renvoyer aux exigences concernées (EX/RM/RD) lorsqu'elles s'appliquent.
