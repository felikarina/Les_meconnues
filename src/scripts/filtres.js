import { lireFavorisNavigateur } from './favoris.js';

const TAILLE_PAGE = 8;

export function normaliserTexte(valeur) {
  return String(valeur ?? '')
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .trim();
}

export function creerStrategieRecherche(terme) {
  const termeNormalise = normaliserTexte(terme);

  return (femme) => {
    if (!termeNormalise) {
      return true;
    }

    return normaliserTexte(femme.nom).includes(termeNormalise);
  };
}

export function creerStrategieCategorie(categorie) {
  const categorieNormalisee = String(categorie ?? '').trim();

  return (femme) => {
    if (!categorieNormalisee) {
      return true;
    }

    return femme.categorie === categorieNormalisee;
  };
}

export function creerStrategieFavoris(favoris, favorisUniquement = false) {
  const favorisActifs = new Set(Array.isArray(favoris) ? favoris : []);

  return (femme) => {
    if (!favorisUniquement) {
      return true;
    }

    return favorisActifs.has(femme.id);
  };
}

export function filtrerFemmes(femmes, strategies) {
  return femmes.filter((femme) =>
    strategies.every((strategie) => strategie(femme)),
  );
}

export function paginerFemmes(femmes, page, taillePage = TAILLE_PAGE) {
  const debut = Math.max(0, page - 1) * taillePage;
  return femmes.slice(debut, debut + taillePage);
}

function initialiserFiltres() {
  const formulaire = document.querySelector('#filtres-femmes');
  const recherche = document.querySelector('#recherche-femme');
  const categorie = document.querySelector('#categorie-femme');
  const favoris = document.querySelector('#favoris-femme');
  const liste = document.querySelector('#liste-femmes');
  const statut = document.querySelector('#statut-resultats');
  const aucunResultat = document.querySelector('#aucun-resultat');
  const pagination = document.querySelector('#pagination-femmes');
  const boutonPrecedent = pagination?.querySelector('.pagination__precedente');
  const boutonSuivant = pagination?.querySelector('.pagination__suivante');

  if (
    !formulaire || !recherche || !categorie || !favoris || !liste
    || !statut || !aucunResultat || !pagination
    || !boutonPrecedent || !boutonSuivant
  ) {
    return;
  }

  let favorisSelectionnes = lireFavorisNavigateur();
  let pageCourante = 1;
  let cartes = [...liste.children]
    .filter((element) => element.matches('li[data-femme-nom]'));

  const synchroniserCartes = () => {
    const nouvellesCartes = [...liste.children]
      .filter((element) => element.matches('li[data-femme-nom]'))
      .filter((element) => !cartes.includes(element));
    cartes.unshift(...nouvellesCartes);
  };

  const afficherPage = (femmesFiltrees) => {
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

  const appliquerFiltres = (reinitialiserPage = true) => {
    synchroniserCartes();
    if (reinitialiserPage) pageCourante = 1;

    const femmes = cartes.map((element) => ({
      element,
      femme: {
        id: element.querySelector('[data-femme-id]')?.dataset.femmeId ?? '',
        nom: element.dataset.femmeNom ?? '',
        categorie: element.dataset.femmeCategorie ?? '',
      },
    }));
    const strategies = [
      creerStrategieRecherche(recherche.value),
      creerStrategieCategorie(categorie.value),
      creerStrategieFavoris(favorisSelectionnes, favoris.checked),
    ];
    const femmesFiltrees = filtrerFemmes(
      femmes,
      strategies.map((strategie) => (carte) => strategie(carte.femme)),
    );

    afficherPage(femmesFiltrees.map((carte) => carte.element));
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
  document.addEventListener('femmes:propositions-chargees', appliquerFiltres);
  document.addEventListener('femmes:favoris-modifies', (evenement) => {
    favorisSelectionnes = Array.isArray(evenement.detail?.favoris)
      ? evenement.detail.favoris
      : [];
    appliquerFiltres(false);
  });
  formulaire.addEventListener('reset', () => {
    requestAnimationFrame(() => appliquerFiltres());
  });
  requestAnimationFrame(appliquerFiltres);
}

if (typeof document !== 'undefined') {
  initialiserFiltres();
}
