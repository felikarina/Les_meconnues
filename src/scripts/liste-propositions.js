import femmes from '../data/femmes.json';
import {
  creerStrategiePropositionsLocalStorage,
  nomsEgaux,
} from './propositions.js';

function initialiserListePropositions() {
  const liste = document.querySelector('#liste-femmes');
  const modele = document.querySelector('#modele-carte-proposition');
  if (!liste || !modele) return;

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

  propositionsAffichables.slice().reverse().forEach((proposition) => {
    const item = document.createElement('li');
    item.dataset.femmeNom = proposition.nom;
    item.dataset.femmeCategorie = proposition.categorie;

    const carte = modele.content.cloneNode(true);
    const article = carte.querySelector('article');
    const titre = carte.querySelector('.carte-femme__titre');
    const reperes = carte.querySelector('.carte-femme__reperes');
    const badges = reperes.querySelectorAll('.badge-editorial');
    const badgePeriode = reperes.querySelector('.badge-editorial--periode');
    const portrait = carte.querySelector('.carte-femme__portrait');
    const indisponible = carte.querySelector('.carte-femme__image-indisponible');
    const lienDetail = carte.querySelector('.carte-femme__lien');
    const bouton = carte.querySelector('button[data-femme-id][data-femme-nom]');

    article.setAttribute('aria-labelledby', `femme-${proposition.id}`);
    titre.id = `femme-${proposition.id}`;
    titre.textContent = proposition.nom;
    badges[0].textContent = proposition.categorie;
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
    lienDetail.href = `${modele.dataset.baseUrl}proposition/?id=${encodeURIComponent(proposition.id)}`;
    lienDetail.setAttribute('aria-label', `Découvrir le portrait de ${proposition.nom}`);

    bouton.dataset.femmeId = proposition.id;
    bouton.dataset.femmeNom = proposition.nom;
    bouton.setAttribute('aria-pressed', 'false');
    bouton.setAttribute('aria-label', `Ajouter aux favoris : ${proposition.nom}`);
    item.append(carte);
    liste.prepend(item);
  });

  document.dispatchEvent(new Event('femmes:propositions-chargees'));
}

if (typeof document !== 'undefined') {
  initialiserListePropositions();
}
