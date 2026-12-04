import femmes from '../data/femmes.json';
import { creerStrategiePropositionsLocalStorage } from './propositions.js';

function initialiserDetailProposition() {
  const statut = document.querySelector('#statut-proposition-detail');
  const cible = document.querySelector('#portrait-proposition');
  const modele = document.querySelector('#modele-portrait-proposition');
  if (!statut || !cible || !modele) return;

  const identifiant = new URLSearchParams(window.location.search).get('id');
  let stockage = null;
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

  const portrait = modele.content.cloneNode(true);
  const article = portrait.querySelector('.portrait-editorial');
  const reperes = portrait.querySelectorAll('.badge-editorial');
  const badgePeriode = portrait.querySelector('.badge-editorial--periode');
  const description = portrait.querySelector('.portrait-editorial__description');
  const indisponible = portrait.querySelector('.portrait-editorial__indisponible');
  const boutonFavori = portrait.querySelector('button[data-femme-id][data-femme-nom]');
  const titre = document.querySelector('.page__titre h1');
  const filAriane = document.querySelector('#fil-ariane-proposition');

  article.setAttribute('aria-label', `Portrait de ${proposition.nom}`);
  reperes[0].textContent = proposition.categorie;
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

  const metaDescription = document.querySelector('meta[name="description"]');
  const openGraphTitle = document.querySelector('meta[property="og:title"]');
  const openGraphDescription = document.querySelector('meta[property="og:description"]');
  if (metaDescription) metaDescription.content = proposition.portrait;
  if (openGraphTitle) openGraphTitle.content = document.title;
  if (openGraphDescription) openGraphDescription.content = proposition.portrait;

  cible.replaceChildren(portrait);
  statut.textContent = '';
  document.dispatchEvent(new Event('femmes:propositions-chargees'));
}

if (typeof document !== 'undefined') {
  initialiserDetailProposition();
}
