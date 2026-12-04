import {
  creerStrategiePropositionsLocalStorage,
  creerStrategiePropositionsMemoire,
  validerProposition,
} from './propositions.js';

function obtenirStockageDisponible() {
  try {
    const stockage = window.localStorage;
    const cleTest = 'les-meconnues:test:v1';
    stockage.setItem(cleTest, '1');
    stockage.removeItem(cleTest);
    return stockage;
  } catch {
    return null;
  }
}

function afficherErreur(champ, zoneErreur, message) {
  const invalide = Boolean(message);
  champ.setAttribute('aria-invalid', String(invalide));
  zoneErreur.textContent = message;
  zoneErreur.hidden = !invalide;
}

function initialiserProposition() {
  const formulaire = document.querySelector('#formulaire-proposition');
  const statut = document.querySelector('#statut-proposition');
  if (!formulaire || !statut) return;

  const nom = formulaire.elements.namedItem('nom');
  const categorie = formulaire.elements.namedItem('categorie');
  const portrait = formulaire.elements.namedItem('portrait');
  const periode = formulaire.elements.namedItem('periode');
  const compteurPortrait = document.querySelector('#compteur-portrait');
  const temporaire = document.querySelector('#proposition-temporaire');
  const contenuTemporaire = document.querySelector('#proposition-temporaire-contenu');
  const categoriesAutorisees = JSON.parse(formulaire.dataset.categories ?? '[]');
  const nomsExistants = JSON.parse(formulaire.dataset.noms ?? '[]');
  const stockage = obtenirStockageDisponible();
  let strategie = stockage
    ? creerStrategiePropositionsLocalStorage(stockage, categoriesAutorisees)
    : creerStrategiePropositionsMemoire();
  let soumissionTentee = false;

  const zonesErreur = {
    nom: document.querySelector('#erreur-nom'),
    categorie: document.querySelector('#erreur-categorie'),
    portrait: document.querySelector('#erreur-portrait'),
    periode: document.querySelector('#erreur-periode'),
  };
  const champs = { nom, categorie, portrait, periode };

  const lireValeurs = () => ({
    nom: nom.value,
    categorie: categorie.value,
    portrait: portrait.value,
    periode: periode.value,
  });

  const validerChamps = () => {
    const nomsProposes = strategie.lire()?.map((proposition) => proposition.nom) ?? [];
    const validation = validerProposition(
      lireValeurs(),
      categoriesAutorisees,
      [...nomsExistants, ...nomsProposes],
    );

    Object.keys(champs).forEach((cle) => {
      afficherErreur(champs[cle], zonesErreur[cle], validation.erreurs[cle] ?? '');
    });

    return validation;
  };

  const mettreAJourCompteur = () => {
    if (compteurPortrait) {
      compteurPortrait.textContent = `${portrait.value.length} / 500 caractères`;
    }
  };

  mettreAJourCompteur();
  portrait.addEventListener('input', mettreAJourCompteur);

  formulaire.addEventListener('input', () => {
    if (soumissionTentee) validerChamps();
  });

  formulaire.addEventListener('submit', (evenement) => {
    evenement.preventDefault();
    soumissionTentee = true;

    const { valeurs, erreurs } = validerChamps();
    const premierChampInvalide = Object.keys(champs).find((cle) => erreurs[cle]);
    if (premierChampInvalide) {
      statut.textContent = 'La proposition n’a pas été enregistrée. Vérifiez les champs indiqués.';
      champs[premierChampInvalide].focus();
      return;
    }

    const proposition = {
      id: `prop-${typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`}`,
      nom: valeurs.nom,
      categorie: valeurs.categorie,
      portrait: valeurs.portrait,
      periode: valeurs.periode || null,
      creeLe: new Date().toISOString(),
    };

    if (!strategie.ajouter(proposition)) {
      const propositionsEnMemoire = strategie.lire() ?? [];
      strategie = creerStrategiePropositionsMemoire(propositionsEnMemoire);
      strategie.ajouter(proposition);
      if (temporaire && contenuTemporaire) {
        contenuTemporaire.textContent = `${proposition.nom} — ${proposition.categorie}. ${proposition.portrait}`;
        temporaire.hidden = false;
      }
      statut.textContent = 'Le stockage est indisponible. La proposition reste affichée ici, mais ne peut pas être conservée après le rechargement ni apparaître sur l’accueil.';
      return;
    }

    statut.textContent = 'Proposition enregistrée.';
    window.location.assign(`${formulaire.dataset.base}#liste-femmes`);
  });
}

if (typeof document !== 'undefined') {
  initialiserProposition();
}
