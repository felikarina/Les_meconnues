export const clePropositions = 'les-meconnues:propositions:v1';

export function nomsEgaux(nomA, nomB) {
  return String(nomA ?? '').localeCompare(String(nomB ?? ''), 'fr', {
    sensitivity: 'base',
  }) === 0;
}

export function validerProposition(proposition, categoriesAutorisees, nomsExistants = []) {
  const valeurs = {
    nom: String(proposition.nom ?? '').trim(),
    categorie: String(proposition.categorie ?? ''),
    portrait: String(proposition.portrait ?? '').trim(),
    periode: String(proposition.periode ?? '').trim(),
  };
  const erreurs = {};
  const doublon = valeurs.nom && nomsExistants.some((nom) => nomsEgaux(nom, valeurs.nom));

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

export function estPropositionValide(proposition, categoriesAutorisees = null) {
  return Boolean(
    proposition
    && typeof proposition.id === 'string'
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
    && typeof proposition.creeLe === 'string',
  );
}

export function lirePropositionsStorage(stockage, categoriesAutorisees = null) {
  let valeur;
  try {
    valeur = stockage.getItem(clePropositions);
  } catch {
    return null;
  }

  if (!valeur) return [];

  try {
    const propositions = JSON.parse(valeur);
    if (!Array.isArray(propositions)) return [];
    return propositions.filter((proposition) =>
      estPropositionValide(proposition, categoriesAutorisees),
    );
  } catch {
    return [];
  }
}

export function creerStrategiePropositionsMemoire(propositionsInitiales = []) {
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

export function creerStrategiePropositionsLocalStorage(stockage, categoriesAutorisees = null) {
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
