export function obtenirElement<T extends Element>(
  contexte: ParentNode,
  selecteur: string,
): T {
  const element = contexte.querySelector<T>(selecteur);
  if (!element) {
    throw new Error(`Élément DOM requis introuvable : ${selecteur}`);
  }
  return element;
}

export function lireTableauJson(valeur: string | undefined): string[] {
  if (!valeur) return [];

  const resultat: unknown = JSON.parse(valeur);
  if (!Array.isArray(resultat)) return [];

  return resultat.filter(
    (element: unknown): element is string => typeof element === 'string',
  );
}
