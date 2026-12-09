import femmes from '../data/femmes.json';
import type { Proposition } from '../types';
import { creerStrategiePropositionsLocalStorage } from './propositions';
import { obtenirElement } from './dom';

function initialiserDetailProposition(): void {
  const statut = document.querySelector<HTMLElement>('#statut-proposition-detail');
  const cible = document.querySelector<HTMLElement>('#portrait-proposition');
  const modele = document.querySelector<HTMLTemplateElement>(
    '#modele-portrait-proposition',
  );
  if (!statut || !cible || !modele) return;

  const identifiant = new URLSearchParams(window.location.search).get('id');
  let stockage: Storage | null = null;
  try {
    stockage = window.localStorage;
  } catch {
    statut.textContent = 'Le stockage est indisponible : ce portrait proposé ne peut pas être chargé.';
    return;
  }

  const categoriesAutorisees = [...new Set(femmes.map((femme) => femme.categorie))];
  const propositions = creerStrategiePropositionsLocalStorage(
    stockage,
    categoriesAutorisees,
  ).lire();
  const proposition = propositions?.find((femme) => femme.id === identifiant);

  if (!proposition) {
    statut.textContent = 'Ce portrait proposé est introuvable dans les données conservées par ce navigateur.';
    return;
  }

  afficherDetail(cible, modele, proposition);
  statut.textContent = '';
  document.dispatchEvent(new Event('femmes:propositions-chargees'));
}

function afficherDetail(
  cible: HTMLElement,
  modele: HTMLTemplateElement,
  proposition: Proposition,
): void {
  const portrait = modele.content.cloneNode(true);
  if (!(portrait instanceof DocumentFragment)) {
    throw new Error('Le modèle de portrait doit produire un fragment DOM.');
  }

  const article = obtenirElement<HTMLElement>(portrait, '.portrait-editorial');
  const reperes = portrait.querySelectorAll<HTMLElement>('.badge-editorial');
  const badgePeriode = obtenirElement<HTMLElement>(
    portrait,
    '.badge-editorial--periode',
  );
  const description = obtenirElement<HTMLElement>(
    portrait,
    '.portrait-editorial__description',
  );
  const indisponible = obtenirElement<HTMLElement>(
    portrait,
    '.portrait-editorial__indisponible',
  );
  const boutonFavori = obtenirElement<HTMLButtonElement>(
    portrait,
    'button[data-femme-id][data-femme-nom]',
  );
  const titre = obtenirElement<HTMLElement>(document, '.page__titre h1');
  const filAriane = obtenirElement<HTMLElement>(document, '#fil-ariane-proposition');
  const badgeCategorie = reperes.item(0);
  if (!badgeCategorie) {
    throw new Error('Le modèle de portrait doit contenir un badge de catégorie.');
  }

  article.setAttribute('aria-label', `Portrait de ${proposition.nom}`);
  badgeCategorie.textContent = proposition.categorie;
  if (proposition.periode) {
    badgePeriode.textContent = proposition.periode;
  } else {
    badgePeriode.remove();
  }
  description.textContent = proposition.portrait;
  indisponible.setAttribute(
    'aria-label',
    `Portrait de ${proposition.nom} indisponible`,
  );
  boutonFavori.dataset.femmeId = proposition.id;
  boutonFavori.dataset.femmeNom = proposition.nom;
  boutonFavori.setAttribute('aria-label', `Ajouter aux favoris : ${proposition.nom}`);
  boutonFavori.setAttribute('aria-pressed', 'false');
  boutonFavori.textContent = 'Ajouter aux favoris';
  titre.textContent = proposition.nom;
  filAriane.textContent = proposition.nom;
  document.title = `${proposition.nom} · Les méconnues`;

  const metaDescription = document.querySelector<HTMLMetaElement>(
    'meta[name="description"]',
  );
  const openGraphTitle = document.querySelector<HTMLMetaElement>(
    'meta[property="og:title"]',
  );
  const openGraphDescription = document.querySelector<HTMLMetaElement>(
    'meta[property="og:description"]',
  );
  if (metaDescription) metaDescription.content = proposition.portrait;
  if (openGraphTitle) openGraphTitle.content = document.title;
  if (openGraphDescription) openGraphDescription.content = proposition.portrait;

  cible.replaceChildren(portrait);
}

if (typeof document !== 'undefined') {
  initialiserDetailProposition();
}
