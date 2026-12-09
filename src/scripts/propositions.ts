import type {
  ErreursProposition,
  Proposition,
  ValeursProposition,
} from '../types';

export const clePropositions = 'les-meconnues:propositions:v1';

interface ResultatValidationProposition {
  valeurs: ValeursProposition;
  erreurs: ErreursProposition;
}

interface StrategiePropositions {
  lire(): Proposition[] | null;
  ajouter(proposition: Proposition): boolean;
}

type StockagePropositions = Pick<Storage, 'getItem' | 'setItem'>;

export function nomsEgaux(nomA: string, nomB: string): boolean {
  return nomA.localeCompare(nomB, 'fr', {
    sensitivity: 'base',
  }) === 0;
}

export function validerProposition(
  proposition: ValeursProposition,
  categoriesAutorisees: string[],
  nomsExistants: string[] = [],
): ResultatValidationProposition {
  const valeurs: ValeursProposition = {
    nom: proposition.nom.trim(),
    categorie: proposition.categorie,
    portrait: proposition.portrait.trim(),
    periode: proposition.periode.trim(),
  };
  const erreurs: ErreursProposition = {};
  const doublon = valeurs.nom
    && nomsExistants.some((nom) => nomsEgaux(nom, valeurs.nom));

  if (!valeurs.nom || valeurs.nom.length > 80 || doublon) {
    erreurs.nom = doublon
      ? 'Une fiche porte déjà ce nom.'
      : 'Saisissez un nom de 80 caractères maximum.';
  }
  if (!categoriesAutorisees.includes(valeurs.categorie)) {
    erreurs.categorie = 'Choisissez une catégorie.';
  }
  if (!valeurs.portrait || valeurs.portrait.length > 500) {
    erreurs.portrait = 'Saisissez un portrait de 500 caractères maximum.';
  }
  if (valeurs.periode.length > 20) {
    erreurs.periode = 'Saisissez une période de 20 caractères maximum.';
  }

  return { valeurs, erreurs };
}

function estObjetEnregistre(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

export function estPropositionValide(
  proposition: unknown,
  categoriesAutorisees: string[] | null = null,
): proposition is Proposition {
  if (!estObjetEnregistre(proposition)) return false;

  return (
    typeof proposition.id === 'string'
    && proposition.id.startsWith('prop-')
    && typeof proposition.nom === 'string'
    && proposition.nom.trim().length > 0
    && proposition.nom.trim().length <= 80
    && typeof proposition.categorie === 'string'
    && (!categoriesAutorisees || categoriesAutorisees.includes(proposition.categorie))
    && typeof proposition.portrait === 'string'
    && proposition.portrait.trim().length > 0
    && proposition.portrait.trim().length <= 500
    && (typeof proposition.periode === 'string' || proposition.periode === null)
    && (!proposition.periode || proposition.periode.trim().length <= 20)
    && typeof proposition.creeLe === 'string'
  );
}

export function lirePropositionsStorage(
  stockage: Pick<Storage, 'getItem'>,
  categoriesAutorisees: string[] | null = null,
): Proposition[] | null {
  let valeur: string | null;
  try {
    valeur = stockage.getItem(clePropositions);
  } catch {
    return null;
  }

  if (!valeur) return [];

  try {
    const propositions: unknown = JSON.parse(valeur);
    if (!Array.isArray(propositions)) return [];
    return propositions.filter(
      (proposition: unknown): proposition is Proposition =>
        estPropositionValide(proposition, categoriesAutorisees),
    );
  } catch {
    return [];
  }
}

export function creerStrategiePropositionsMemoire(
  propositionsInitiales: Proposition[] = [],
): StrategiePropositions {
  let propositions = [...propositionsInitiales];

  return {
    lire() {
      return [...propositions];
    },
    ajouter(proposition) {
      propositions = [proposition, ...propositions];
      return true;
    },
  };
}

export function creerStrategiePropositionsLocalStorage(
  stockage: StockagePropositions,
  categoriesAutorisees: string[] | null = null,
): StrategiePropositions {
  return {
    lire() {
      return lirePropositionsStorage(stockage, categoriesAutorisees);
    },
    ajouter(proposition) {
      const existantes = lirePropositionsStorage(stockage, categoriesAutorisees);
      if (!existantes) return false;

      try {
        stockage.setItem(clePropositions, JSON.stringify([proposition, ...existantes]));
        return true;
      } catch {
        return false;
      }
    },
  };
}
