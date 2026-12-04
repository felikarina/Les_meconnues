const clePropositions = 'les-meconnues:propositions:v1';

function afficherErreur(champ, erreur, message) {
  champ.setAttribute('aria-invalid', erreur ? 'true' : 'false');
  erreur.textContent = erreur ? message : '';
  erreur.hidden = !erreur;
}

function lirePropositions() {
  try {
    const valeur = window.localStorage.getItem(clePropositions);
    if (!valeur) return [];
    const propositions = JSON.parse(valeur);
    return Array.isArray(propositions) ? propositions : [];
  } catch {
    return [];
  }
}

function enregistrerProposition(proposition) {
  try {
    const propositions = lirePropositions();
    window.localStorage.setItem(
      clePropositions,
      JSON.stringify([proposition, ...propositions]),
    );
    return true;
  } catch {
    return false;
  }
}

function initialiserProposition() {
  const formulaire = document.querySelector('#formulaire-proposition');
  const statut = document.querySelector('#statut-proposition');
  if (!formulaire || !statut) return;

  const nom = formulaire.elements.namedItem('nom');
  const categorie = formulaire.elements.namedItem('categorie');
  const portrait = formulaire.elements.namedItem('portrait');
  const periode = formulaire.elements.namedItem('periode');
  const nomsExistants = JSON.parse(formulaire.dataset.noms ?? '[]');

  formulaire.addEventListener('submit', (evenement) => {
    evenement.preventDefault();

    const nomNettoye = String(nom.value ?? '').trim();
    const portraitNettoye = String(portrait.value ?? '').trim();
    const periodeNettoyee = String(periode.value ?? '').trim();
    const categoriesAutorisees = [...categorie.options]
      .map((option) => option.value)
      .filter(Boolean);

    const doublon = [...nomsExistants, ...lirePropositions().map((item) => item.nom)]
      .some((item) => item.localeCompare(nomNettoye, 'fr', { sensitivity: 'base' }) === 0);

    afficherErreur(nom, !nomNettoye || nomNettoye.length > 80 || doublon,
      doublon
        ? 'Une fiche porte déjà ce nom.'
        : 'Saisissez un nom de 80 caractères maximum.');
    afficherErreur(categorie, !categoriesAutorisees.includes(categorie.value),
      'Choisissez une catégorie.');
    afficherErreur(portrait, !portraitNettoye || portraitNettoye.length > 500,
      'Saisissez un portrait de 500 caractères maximum.');
    afficherErreur(
      periode,
      periodeNettoyee.length > 20,
      'Saisissez une période de 20 caractères maximum.',
    );

    if (!nomNettoye || nomNettoye.length > 80 || doublon ||
      !categoriesAutorisees.includes(categorie.value) ||
      !portraitNettoye || portraitNettoye.length > 500 ||
      periodeNettoyee.length > 20) {
      const premierInvalide = [...formulaire.elements].find(
        (element) => element.getAttribute('aria-invalid') === 'true',
      );
      premierInvalide?.focus();
      statut.textContent = 'La proposition n’a pas été enregistrée. Vérifiez les champs indiqués.';
      return;
    }

    const identifiantUnique =
      typeof crypto.randomUUID === 'function'
        ? crypto.randomUUID().slice(0, 8)
        : String(Date.now());
    const identifiant = `prop-${identifiantUnique}`;
    const proposition = {
      id: identifiant,
      nom: nomNettoye,
      categorie: categorie.value,
      portrait: portraitNettoye,
      periode: periodeNettoyee || null,
      creeLe: new Date().toISOString(),
    };

    if (!enregistrerProposition(proposition)) {
      statut.textContent = 'Le stockage est indisponible. Votre proposition reste temporaire pendant cette session.';
      return;
    }

    statut.textContent = 'Proposition enregistrée.';
    window.location.assign(`${formulaire.dataset.base}#liste-femmes`);
  });
}

if (typeof document !== 'undefined') {
  initialiserProposition();
}
