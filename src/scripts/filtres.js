import { lireFavorisNavigateur } from './favoris.js';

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

function initialiserFiltres() {
  const formulaire = document.querySelector('#filtres-femmes');
  const recherche = document.querySelector('#recherche-femme');
  const categorie = document.querySelector('#categorie-femme');
  const favoris = document.querySelector('#favoris-femme');
  const liste = document.querySelector('#liste-femmes');
  const statut = document.querySelector('#statut-resultats');
  const aucunResultat = document.querySelector('#aucun-resultat');

  if (!formulaire || !recherche || !categorie || !favoris || !liste || !statut || !aucunResultat) {
    return;
  }

  let favorisSelectionnes = lireFavorisNavigateur();

  const annoncerNombre = (nombre) => {
    statut.textContent = `${nombre} ${nombre === 1 ? 'femme affichée' : 'femmes affichées'}`;
  };

  const appliquerFiltres = () => {
    const cartes = [...liste.children]
      .filter((element) => element.matches('li[data-femme-nom]'))
      .map((element) => ({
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
    const correspondances = new Set(
      filtrerFemmes(cartes.map(({ femme }) => femme), strategies)
        .map((femme) => femme.id),
    );

    cartes.forEach(({ element, femme }) => {
      element.hidden = !correspondances.has(femme.id);
    });

    const nombre = correspondances.size;
    annoncerNombre(nombre);
    aucunResultat.hidden = nombre !== 0;
    liste.hidden = nombre === 0;
  };

  recherche.addEventListener('input', appliquerFiltres);
  categorie.addEventListener('change', appliquerFiltres);
  favoris.addEventListener('change', appliquerFiltres);
  document.addEventListener('femmes:propositions-chargees', appliquerFiltres);
  document.addEventListener('femmes:favoris-modifies', (evenement) => {
    favorisSelectionnes = Array.isArray(evenement.detail?.favoris)
      ? evenement.detail.favoris
      : [];
    appliquerFiltres();
  });
  formulaire.addEventListener('reset', () => {
    requestAnimationFrame(appliquerFiltres);
  });
  requestAnimationFrame(appliquerFiltres);
}

if (typeof document !== 'undefined') {
  initialiserFiltres();
}
