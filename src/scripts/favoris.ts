import femmesReference from '../data/femmes.json';

export const cleFavoris = 'les-meconnues:favoris:v1';

interface StrategieFavoris {
  lire(): string[] | null;
  enregistrer(nouveauxFavoris: string[]): boolean;
}

interface DetailFavorisModifies {
  favoris: string[];
}

type StockageLecture = Pick<Storage, 'getItem'>;
type StockageEcriture = Pick<Storage, 'getItem' | 'setItem'>;

export function creerStrategieFavorisMemoire(
  favorisInitial: string[] = [],
): StrategieFavoris {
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

export function creerStrategieFavorisLocalStorage(
  stockage: StockageEcriture | null,
): StrategieFavoris {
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

export function lireFavorisStorage(stockage: StockageLecture): string[] | null {
  try {
    const valeur = stockage.getItem(cleFavoris);
    if (!valeur) return [];
    const favoris: unknown = JSON.parse(valeur);
    if (!Array.isArray(favoris)) return [];
    return favoris.filter(
      (identifiant: unknown): identifiant is string =>
        typeof identifiant === 'string',
    );
  } catch {
    return null;
  }
}

export function ajouterFavori(favoris: string[], identifiant: string): string[] {
  if (!identifiant || favoris.includes(identifiant)) return [...favoris];
  return [...favoris, identifiant];
}

export function retirerFavori(favoris: string[], identifiant: string): string[] {
  return favoris.filter((favori) => favori !== identifiant);
}

export function estFavori(favoris: string[], identifiant: string): boolean {
  return favoris.includes(identifiant);
}

export function compterFavoris(
  favoris: string[],
  identifiantsConnus: string[] | null = null,
): number {
  if (!identifiantsConnus) return new Set(favoris).size;
  const connus = new Set(identifiantsConnus);
  return new Set(favoris.filter((identifiant) => connus.has(identifiant))).size;
}

function obtenirStockage(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function lireFavorisNavigateur(): string[] {
  const stockage = obtenirStockage();
  if (!stockage) return [];
  return lireFavorisStorage(stockage) ?? [];
}

function lireFavoris(): string[] {
  return strategieFavoris.lire() ?? [];
}

function enregistrerFavoris(favoris: string[]): boolean {
  return strategieFavoris.enregistrer(favoris);
}

let strategieFavoris: StrategieFavoris = creerStrategieFavorisMemoire();

function initialiserFavoris(): void {
  const compteur = document.querySelector<HTMLElement>('#compteur-favoris');
  const statut = document.querySelector<HTMLElement>('#statut-favoris');
  const noteStockage = document.querySelector<HTMLElement>('#stockage-indisponible');
  if (!document.querySelector('button[data-femme-id][data-femme-nom]') && !compteur) {
    return;
  }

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
  const identifiantsConnus = new Set(
    femmesReference.map((femme) => femme.id),
  );
  if (!stockageDisponible && noteStockage) {
    noteStockage.hidden = false;
  }

  const actualiserBoutons = (): void => {
    document
      .querySelectorAll<HTMLButtonElement>('button[data-femme-id][data-femme-nom]')
      .forEach((bouton) => {
        const identifiant = bouton.dataset.femmeId ?? '';
        const nom = bouton.dataset.femmeNom ?? '';
        const selectionne = estFavori(favoris, identifiant);
        const libelle = selectionne ? 'Retirer des favoris' : 'Ajouter aux favoris';
        bouton.setAttribute('aria-pressed', String(selectionne));
        bouton.setAttribute('aria-label', `${libelle} : ${nom}`);
        bouton.textContent = libelle;
        identifiantsConnus.add(identifiant);
      });
  };

  const actualiserCompteur = (): void => {
    if (!compteur) return;
    const nombre = compterFavoris(favoris, [...identifiantsConnus]);
    compteur.textContent = `${nombre} ${nombre === 1 ? 'favori' : 'favoris'}`;
  };

  const mettreAJourInterface = (message = ''): void => {
    actualiserBoutons();
    actualiserCompteur();

    if (message && statut) {
      statut.textContent = message;
    }

    document.dispatchEvent(
      new CustomEvent<DetailFavorisModifies>('femmes:favoris-modifies', {
        detail: { favoris },
      }),
    );
  };

  document.addEventListener('click', (evenement: MouseEvent) => {
    const cible = evenement.target;
    if (!(cible instanceof Element)) return;

    const bouton = cible.closest('button[data-femme-id][data-femme-nom]');
    if (!(bouton instanceof HTMLButtonElement)) return;

    const identifiant = bouton.dataset.femmeId ?? '';
    const nom = bouton.dataset.femmeNom ?? '';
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

  document.addEventListener('femmes:propositions-chargees', () => mettreAJourInterface());
  document.addEventListener('femmes:pagination-modifiee', () => {
    actualiserBoutons();
    actualiserCompteur();
  });
  mettreAJourInterface();
}

if (typeof document !== 'undefined') {
  initialiserFavoris();
}
