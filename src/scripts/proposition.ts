import type {
  ChampProposition,
  ErreursProposition,
  Proposition,
  ValeursProposition,
} from '../types';
import {
  creerStrategiePropositionsLocalStorage,
  creerStrategiePropositionsMemoire,
  validerProposition,
} from './propositions';
import { lireTableauJson, obtenirElement } from './dom';

type ChampFormulaire = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function obtenirStockageDisponible(): Storage | null {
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

function afficherErreur(
  champ: ChampFormulaire,
  zoneErreur: HTMLElement,
  message: string,
): void {
  const invalide = Boolean(message);
  champ.setAttribute('aria-invalid', String(invalide));
  zoneErreur.textContent = message;
  zoneErreur.hidden = !invalide;
}

function initialiserProposition(): void {
  const formulaire = document.querySelector<HTMLFormElement>('#formulaire-proposition');
  const statut = document.querySelector<HTMLElement>('#statut-proposition');
  if (!formulaire || !statut) return;

  const nom = obtenirElement<HTMLInputElement>(formulaire, '[name="nom"]');
  const categorie = obtenirElement<HTMLSelectElement>(formulaire, '[name="categorie"]');
  const portrait = obtenirElement<HTMLTextAreaElement>(formulaire, '[name="portrait"]');
  const periode = obtenirElement<HTMLInputElement>(formulaire, '[name="periode"]');
  const compteurPortrait = document.querySelector<HTMLElement>('#compteur-portrait');
  const temporaire = document.querySelector<HTMLElement>('#proposition-temporaire');
  const contenuTemporaire = document.querySelector<HTMLElement>(
    '#proposition-temporaire-contenu',
  );
  const categoriesAutorisees = lireTableauJson(formulaire.dataset.categories);
  const nomsExistants = lireTableauJson(formulaire.dataset.noms);
  const stockage = obtenirStockageDisponible();
  let strategie = stockage
    ? creerStrategiePropositionsLocalStorage(stockage, categoriesAutorisees)
    : creerStrategiePropositionsMemoire();
  let soumissionTentee = false;

  const zonesErreur: Record<ChampProposition, HTMLElement> = {
    nom: obtenirElement(document, '#erreur-nom'),
    categorie: obtenirElement(document, '#erreur-categorie'),
    portrait: obtenirElement(document, '#erreur-portrait'),
    periode: obtenirElement(document, '#erreur-periode'),
  };
  const champs: Record<ChampProposition, ChampFormulaire> = {
    nom,
    categorie,
    portrait,
    periode,
  };
  const nomsChamps: ChampProposition[] = ['nom', 'categorie', 'portrait', 'periode'];

  const lireValeurs = (): ValeursProposition => ({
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

    nomsChamps.forEach((cle) => {
      afficherErreur(champs[cle], zonesErreur[cle], validation.erreurs[cle] ?? '');
    });

    return validation;
  };

  const mettreAJourCompteur = (): void => {
    if (compteurPortrait) {
      compteurPortrait.textContent = `${portrait.value.length} / 500 caractères`;
    }
  };

  mettreAJourCompteur();
  portrait.addEventListener('input', mettreAJourCompteur);

  formulaire.addEventListener('input', () => {
    if (soumissionTentee) validerChamps();
  });

  formulaire.addEventListener('submit', (evenement: SubmitEvent) => {
    evenement.preventDefault();
    soumissionTentee = true;

    const { valeurs, erreurs }: {
      valeurs: ValeursProposition;
      erreurs: ErreursProposition;
    } = validerChamps();
    const premierChampInvalide = nomsChamps.find((cle) => erreurs[cle]);
    if (premierChampInvalide) {
      statut.textContent = 'La proposition n’a pas été enregistrée. Vérifiez les champs indiqués.';
      champs[premierChampInvalide].focus();
      return;
    }

    const proposition: Proposition = {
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

    const base = formulaire.dataset.base;
    if (base === undefined) {
      throw new Error('Le formulaire ne contient pas la base de l’URL de retour.');
    }
    statut.textContent = 'Proposition enregistrée.';
    window.location.assign(`${base}#liste-femmes`);
  });
}

if (typeof document !== 'undefined') {
  initialiserProposition();
}
