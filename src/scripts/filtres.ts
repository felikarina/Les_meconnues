import type { FemmeFiltrable } from '../types';
import { lireFavorisNavigateur } from './favoris';

const TAILLE_PAGE = 8;

type StrategieFiltre = (femme: FemmeFiltrable) => boolean;

interface DetailFavorisModifies {
  favoris: string[];
}

export function normaliserTexte(valeur: string | null | undefined): string {
  return String(valeur ?? '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim();
}

export function creerStrategieRecherche(terme: string): StrategieFiltre {
  const termeNormalise = normaliserTexte(terme);

  return (femme) => {
    if (!termeNormalise) return true;
    return normaliserTexte(femme.nom).includes(termeNormalise);
  };
}

export function creerStrategieCategorie(categorie: string): StrategieFiltre {
  const categorieNormalisee = categorie.trim();

  return (femme) => {
    if (!categorieNormalisee) return true;
    return femme.categorie === categorieNormalisee;
  };
}

export function creerStrategieFavoris(
  favoris: string[],
  favorisUniquement = false,
): StrategieFiltre {
  const favorisActifs = new Set(favoris);

  return (femme) => {
    if (!favorisUniquement) return true;
    return favorisActifs.has(femme.id);
  };
}

export function filtrerFemmes<T extends FemmeFiltrable>(
  femmes: T[],
  strategies: StrategieFiltre[],
): T[] {
  return femmes.filter((femme) =>
    strategies.every((strategie) => strategie(femme)),
  );
}

export function paginerFemmes<T>(
  femmes: T[],
  page: number,
  taillePage = TAILLE_PAGE,
): T[] {
  const debut = Math.max(0, page - 1) * taillePage;
  return femmes.slice(debut, debut + taillePage);
}

function lireCartes(liste: HTMLUListElement): HTMLLIElement[] {
  return Array.from(liste.children).filter(
    (element): element is HTMLLIElement =>
      element instanceof HTMLLIElement && element.matches('li[data-femme-nom]'),
  );
}

function lireFavorisEvenement(evenement: Event): string[] {
  if (!(evenement instanceof CustomEvent)) return [];
  const detail: unknown = evenement.detail;
  if (typeof detail !== 'object' || detail === null || !('favoris' in detail)) {
    return [];
  }
  const favoris: unknown = detail.favoris;
  if (!Array.isArray(favoris)) return [];
  return favoris.filter(
    (identifiant: unknown): identifiant is string =>
      typeof identifiant === 'string',
  );
}

function initialiserFiltres(): void {
  const formulaire = document.querySelector<HTMLFormElement>('#filtres-femmes');
  const recherche = document.querySelector<HTMLInputElement>('#recherche-femme');
  const categorie = document.querySelector<HTMLSelectElement>('#categorie-femme');
  const favoris = document.querySelector<HTMLInputElement>('#favoris-femme');
  const liste = document.querySelector<HTMLUListElement>('#liste-femmes');
  const statut = document.querySelector<HTMLElement>('#statut-resultats');
  const aucunResultat = document.querySelector<HTMLElement>('#aucun-resultat');
  const pagination = document.querySelector<HTMLElement>('#pagination-femmes');
  const boutonPrecedent = pagination?.querySelector<HTMLButtonElement>(
    '.pagination__precedente',
  );
  const boutonSuivant = pagination?.querySelector<HTMLButtonElement>(
    '.pagination__suivante',
  );

  if (
    !formulaire || !recherche || !categorie || !favoris || !liste
    || !statut || !aucunResultat || !pagination
    || !boutonPrecedent || !boutonSuivant
  ) {
    return;
  }

  let favorisSelectionnes = lireFavorisNavigateur();
  let pageCourante = 1;
  let cartes = lireCartes(liste);

  const synchroniserCartes = (): void => {
    const nouvellesCartes = lireCartes(liste)
      .filter((element) => !cartes.includes(element));
    cartes.unshift(...nouvellesCartes);
  };

  const afficherPage = (femmesFiltrees: HTMLLIElement[]): void => {
    const nombre = femmesFiltrees.length;
    const nombrePages = Math.max(1, Math.ceil(nombre / TAILLE_PAGE));
    pageCourante = Math.min(pageCourante, nombrePages);

    liste.replaceChildren(...paginerFemmes(femmesFiltrees, pageCourante));
    pagination.hidden = nombre <= TAILLE_PAGE;
    boutonPrecedent.disabled = pageCourante === 1;
    boutonSuivant.disabled = pageCourante === nombrePages;
    statut.textContent = nombre === 0
      ? 'Aucune femme affichée.'
      : `${nombre} ${nombre === 1 ? 'femme affichée' : 'femmes affichées'}. Page ${pageCourante} sur ${nombrePages}.`;
    aucunResultat.hidden = nombre !== 0;
    liste.hidden = nombre === 0;

    document.dispatchEvent(new Event('femmes:pagination-modifiee'));
  };

  const appliquerFiltres = (reinitialiserPage = true): void => {
    synchroniserCartes();
    if (reinitialiserPage) pageCourante = 1;

    const femmes = cartes.map((element) => ({
      element,
      femme: {
        id: element.querySelector<HTMLElement>('[data-femme-id]')?.dataset.femmeId ?? '',
        nom: element.dataset.femmeNom ?? '',
        categorie: element.dataset.femmeCategorie ?? '',
      },
    }));
    const strategies = [
      creerStrategieRecherche(recherche.value),
      creerStrategieCategorie(categorie.value),
      creerStrategieFavoris(favorisSelectionnes, favoris.checked),
    ];
    const femmesFiltrees = new Set(
      filtrerFemmes(
        femmes.map((carte) => carte.femme),
        strategies,
      ),
    );

    afficherPage(
      femmes
        .filter((carte) => femmesFiltrees.has(carte.femme))
        .map((carte) => carte.element),
    );
  };

  recherche.addEventListener('input', () => appliquerFiltres());
  categorie.addEventListener('change', () => appliquerFiltres());
  favoris.addEventListener('change', () => appliquerFiltres());
  boutonPrecedent.addEventListener('click', () => {
    pageCourante -= 1;
    appliquerFiltres(false);
  });
  boutonSuivant.addEventListener('click', () => {
    pageCourante += 1;
    appliquerFiltres(false);
  });
  document.addEventListener('femmes:propositions-chargees', () => appliquerFiltres());
  document.addEventListener('femmes:favoris-modifies', (evenement) => {
    favorisSelectionnes = lireFavorisEvenement(evenement);
    appliquerFiltres(false);
  });
  formulaire.addEventListener('reset', () => {
    requestAnimationFrame(() => appliquerFiltres());
  });
  requestAnimationFrame(() => appliquerFiltres());
}

if (typeof document !== 'undefined') {
  initialiserFiltres();
}
