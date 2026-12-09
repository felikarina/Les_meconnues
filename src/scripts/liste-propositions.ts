import femmes from '../data/femmes.json';
import type { Proposition } from '../types';
import {
  creerStrategiePropositionsLocalStorage,
  nomsEgaux,
} from './propositions';
import { obtenirElement } from './dom';

function initialiserListePropositions(): void {
  const liste = document.querySelector<HTMLUListElement>('#liste-femmes');
  const modele = document.querySelector<HTMLTemplateElement>(
    '#modele-carte-proposition',
  );
  if (!liste || !modele) return;

  const noteStockage = document.querySelector<HTMLElement>('#stockage-indisponible');
  const categoriesAutorisees = [...new Set(femmes.map((femme) => femme.categorie))];
  let stockage: Storage | null = null;
  try {
    stockage = window.localStorage;
  } catch {
    if (noteStockage) noteStockage.hidden = false;
  }

  if (!stockage) return;

  const propositions = creerStrategiePropositionsLocalStorage(
    stockage,
    categoriesAutorisees,
  ).lire();

  if (!propositions) {
    if (noteStockage) noteStockage.hidden = false;
    return;
  }

  const nomsAffiches = femmes.map((femme) => femme.nom);
  const propositionsAffichables = propositions.filter((proposition) => {
    if (nomsAffiches.some((nom) => nomsEgaux(nom, proposition.nom))) return false;
    nomsAffiches.push(proposition.nom);
    return true;
  });

  propositionsAffichables.slice().reverse().forEach((proposition) => {
    afficherProposition(liste, modele, proposition);
  });

  document.dispatchEvent(new Event('femmes:propositions-chargees'));
}

function afficherProposition(
  liste: HTMLUListElement,
  modele: HTMLTemplateElement,
  proposition: Proposition,
): void {
  const item = document.createElement('li');
  item.dataset.femmeNom = proposition.nom;
  item.dataset.femmeCategorie = proposition.categorie;

  const carte = modele.content.cloneNode(true);
  if (!(carte instanceof DocumentFragment)) {
    throw new Error('Le modèle de carte doit produire un fragment DOM.');
  }

  const article = obtenirElement<HTMLElement>(carte, 'article');
  const titre = obtenirElement<HTMLElement>(carte, '.carte-femme__titre');
  const reperes = obtenirElement<HTMLElement>(carte, '.carte-femme__reperes');
  const badgeCategorie = obtenirElement<HTMLElement>(reperes, '.badge-editorial');
  const badgePeriode = obtenirElement<HTMLElement>(
    reperes,
    '.badge-editorial--periode',
  );
  const portrait = obtenirElement<HTMLElement>(carte, '.carte-femme__portrait');
  const indisponible = obtenirElement<HTMLElement>(
    carte,
    '.carte-femme__image-indisponible',
  );
  const lienDetail = obtenirElement<HTMLAnchorElement>(carte, '.carte-femme__lien');
  const bouton = obtenirElement<HTMLButtonElement>(
    carte,
    'button[data-femme-id][data-femme-nom]',
  );

  article.setAttribute('aria-labelledby', `femme-${proposition.id}`);
  titre.id = `femme-${proposition.id}`;
  titre.textContent = proposition.nom;
  badgeCategorie.textContent = proposition.categorie;
  if (proposition.periode) {
    badgePeriode.textContent = proposition.periode;
  } else {
    badgePeriode.remove();
  }
  portrait.textContent = proposition.portrait;
  indisponible.setAttribute(
    'aria-label',
    `Portrait de ${proposition.nom} indisponible`,
  );
  const baseUrl = modele.dataset.baseUrl;
  if (baseUrl === undefined) {
    throw new Error('Le modèle de carte ne contient pas la base de l’URL du détail.');
  }
  lienDetail.href = `${baseUrl}proposition/?id=${encodeURIComponent(proposition.id)}`;
  lienDetail.setAttribute('aria-label', `Découvrir le portrait de ${proposition.nom}`);

  bouton.dataset.femmeId = proposition.id;
  bouton.dataset.femmeNom = proposition.nom;
  bouton.setAttribute('aria-pressed', 'false');
  bouton.setAttribute('aria-label', `Ajouter aux favoris : ${proposition.nom}`);
  item.append(carte);
  liste.prepend(item);
}

if (typeof document !== 'undefined') {
  initialiserListePropositions();
}
