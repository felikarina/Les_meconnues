import femmesReference from '../data/femmes.json';

export const cleFavoris = 'les-meconnues:favoris:v1';

export function creerStrategieFavorisMemoire(favorisInitial = []) {
  let favoris = [...favorisInitial];

  return {
    lire() {
      return [...favoris];
    },
    enregistrer(nouveauxFavoris) {
      favoris = [...nouveauxFavoris];
      return true;
    },
  };
}

export function creerStrategieFavorisLocalStorage(stockage) {
  return {
    lire() {
      if (!stockage) return null;
      return lireFavorisStorage(stockage);
    },
    enregistrer(nouveauxFavoris) {
      if (!stockage) return false;

      try {
        stockage.setItem(cleFavoris, JSON.stringify(nouveauxFavoris));
        return true;
      } catch {
        return false;
      }
    },
  };
}

export function lireFavorisStorage(stockage) {
  try {
    const valeur = stockage.getItem(cleFavoris);
    if (!valeur) return [];
    const favoris = JSON.parse(valeur);
    if (!Array.isArray(favoris)) return [];
    return favoris.filter((identifiant) => typeof identifiant === 'string');
  } catch {
    return null;
  }
}

export function ajouterFavori(favoris, identifiant) {
  if (!identifiant || favoris.includes(identifiant)) return [...favoris];
  return [...favoris, identifiant];
}

export function retirerFavori(favoris, identifiant) {
  return favoris.filter((favori) => favori !== identifiant);
}

export function estFavori(favoris, identifiant) {
  return favoris.includes(identifiant);
}

export function compterFavoris(favoris, identifiantsConnus = null) {
  if (!Array.isArray(favoris)) return 0;
  if (!identifiantsConnus) return new Set(favoris).size;
  const connus = new Set(identifiantsConnus);
  return new Set(favoris.filter((identifiant) => connus.has(identifiant))).size;
}

function obtenirStockage() {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function lireFavoris() {
  const favoris = strategieFavoris.lire();
  return Array.isArray(favoris) ? favoris : [];
}

function enregistrerFavoris(favoris) {
  return strategieFavoris.enregistrer(favoris);
}

let strategieFavoris = creerStrategieFavorisMemoire();

function initialiserFavoris() {
  const boutons = [...document.querySelectorAll('[data-femme-id][data-femme-nom]')];
  const compteur = document.querySelector('#compteur-favoris');
  const statut = document.querySelector('#statut-favoris');
  const noteStockage = document.querySelector('#stockage-indisponible');
  if (!boutons.length && !compteur) return;

  const stockage = obtenirStockage();
  let strategieInitiale = creerStrategieFavorisMemoire();
  let stockageDisponible = false;

  if (stockage) {
    try {
      const cleTest = 'les-meconnues:test:v1';
      stockage.setItem(cleTest, '1');
      stockage.removeItem(cleTest);
      stockageDisponible = true;
      strategieInitiale = creerStrategieFavorisLocalStorage(stockage);
    } catch {
      stockageDisponible = false;
    }
  }

  strategieFavoris = strategieInitiale;
  let favoris = lireFavoris();
  if (!stockageDisponible && noteStockage) {
    noteStockage.hidden = false;
  }

  const identifiantsConnus = [
    ...new Set([
      ...femmesReference.map((femme) => femme.id),
      ...boutons.map((bouton) => bouton.dataset.femmeId),
    ]),
  ];

  const mettreAJourInterface = (message = '') => {
    boutons.forEach((bouton) => {
      const identifiant = bouton.dataset.femmeId;
      const nom = bouton.dataset.femmeNom;
      const selectionne = estFavori(favoris, identifiant);
      bouton.setAttribute('aria-pressed', String(selectionne));
      bouton.setAttribute(
        'aria-label',
        `${selectionne ? 'Retirer' : 'Ajouter'} ${nom} ${selectionne ? 'des' : 'aux'} favoris`,
      );
      bouton.textContent = selectionne ? 'Retirer des favoris' : 'Ajouter aux favoris';
    });

    if (compteur) {
      const nombre = compterFavoris(favoris, identifiantsConnus);
      compteur.textContent = `${nombre} ${nombre === 1 ? 'favori' : 'favoris'}`;
    }

    if (message && statut) {
      statut.textContent = message;
    }
  };

  boutons.forEach((bouton) => {
    bouton.addEventListener('click', () => {
      const identifiant = bouton.dataset.femmeId;
      const nom = bouton.dataset.femmeNom;
      const selectionne = estFavori(favoris, identifiant);

      favoris = selectionne
        ? retirerFavori(favoris, identifiant)
        : ajouterFavori(favoris, identifiant);

      const conserve = enregistrerFavoris(favoris);
      if (!conserve && noteStockage) {
        strategieFavoris = creerStrategieFavorisMemoire(favoris);
        noteStockage.hidden = false;
      }

      mettreAJourInterface(
        `${selectionne ? 'Retirée des favoris' : 'Ajoutée aux favoris'} : ${nom}.`,
      );
    });
  });

  mettreAJourInterface();
}

if (typeof document !== 'undefined') {
  initialiserFavoris();
}
