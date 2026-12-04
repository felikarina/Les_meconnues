import femmes from '../data/femmes.json';
import {
  creerStrategiePropositionsLocalStorage,
  nomsEgaux,
} from './propositions.js';

function creerElement(tag, classe, texte) {
  const element = document.createElement(tag);
  if (classe) element.className = classe;
  if (texte) element.textContent = texte;
  return element;
}

function initialiserListePropositions() {
  const liste = document.querySelector('#liste-femmes');
  if (!liste) return;

  const noteStockage = document.querySelector('#stockage-indisponible');
  const categoriesAutorisees = [...new Set(femmes.map((femme) => femme.categorie))];
  let stockage = null;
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

  propositionsAffichables.forEach((proposition) => {
    const item = document.createElement('li');
    item.dataset.femmeNom = proposition.nom;
    item.dataset.femmeCategorie = proposition.categorie;

    const article = creerElement('article', 'proposition-locale');
    article.append(
      creerElement('h3', 'proposition-locale__titre', proposition.nom),
      creerElement('p', 'proposition-locale__categorie', proposition.categorie),
    );

    if (proposition.periode) {
      article.append(creerElement('p', 'proposition-locale__periode', proposition.periode));
    }

    article.append(creerElement('p', 'proposition-locale__portrait', proposition.portrait));

    const bouton = creerElement('button', 'favori', 'Ajouter aux favoris');
    bouton.type = 'button';
    bouton.dataset.femmeId = proposition.id;
    bouton.dataset.femmeNom = proposition.nom;
    bouton.setAttribute('aria-pressed', 'false');
    bouton.setAttribute('aria-label', `Ajouter aux favoris : ${proposition.nom}`);
    article.append(bouton);
    item.append(article);
    liste.prepend(item);
  });

  document.dispatchEvent(new Event('femmes:propositions-chargees'));
}

if (typeof document !== 'undefined') {
  initialiserListePropositions();
}
