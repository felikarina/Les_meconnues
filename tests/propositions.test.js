import { describe, expect, it } from 'vitest';
import {
  clePropositions,
  creerStrategiePropositionsLocalStorage,
  creerStrategiePropositionsMemoire,
  lirePropositionsStorage,
  validerProposition,
} from '../src/scripts/propositions.ts';

const categories = ['Arts', 'Sciences'];
const propositionValide = {
  nom: '  Ada Exemple  ',
  categorie: 'Sciences',
  portrait: '  Un portrait court.  ',
  periode: '',
};

describe('validation des propositions', () => {
  it('nettoie les espaces avant de valider les valeurs', () => {
    const resultat = validerProposition(propositionValide, categories);

    expect(resultat.valeurs).toEqual({
      nom: 'Ada Exemple',
      categorie: 'Sciences',
      portrait: 'Un portrait court.',
      periode: '',
    });
    expect(resultat.erreurs).toEqual({});
  });

  it('rejette un nom en doublon sans tenir compte de la casse', () => {
    const resultat = validerProposition(
      { ...propositionValide, nom: 'ada exemple' },
      categories,
      ['Ada Exemple'],
    );

    expect(resultat.erreurs.nom).toBe('Une fiche porte déjà ce nom.');
  });

  it('accepte les longueurs maximales autorisées', () => {
    const resultat = validerProposition({
      nom: 'N'.repeat(80),
      categorie: 'Arts',
      portrait: 'P'.repeat(500),
      periode: '1'.repeat(20),
    }, categories);

    expect(resultat.erreurs).toEqual({});
  });

  it('rejette les catégories non autorisées et les champs hors limite', () => {
    const resultat = validerProposition({
      nom: 'N',
      categorie: 'Inconnue',
      portrait: 'P'.repeat(501),
      periode: '1'.repeat(21),
    }, categories);

    expect(resultat.erreurs).toEqual({
      categorie: 'Choisissez une catégorie.',
      portrait: 'Saisissez un portrait de 500 caractères maximum.',
      periode: 'Saisissez une période de 20 caractères maximum.',
    });
  });

  it('signale les champs obligatoires vides', () => {
    const resultat = validerProposition({
      nom: ' ',
      categorie: '',
      portrait: ' ',
      periode: '',
    }, categories);

    expect(resultat.erreurs.nom).toBeDefined();
    expect(resultat.erreurs.categorie).toBeDefined();
    expect(resultat.erreurs.portrait).toBeDefined();
  });
});

describe('stockage des propositions', () => {
  it('ajoute et relit les propositions via la stratégie localStorage', () => {
    const valeurs = new Map();
    const stockage = {
      getItem: (cle) => valeurs.get(cle) ?? null,
      setItem: (cle, valeur) => valeurs.set(cle, valeur),
    };
    const strategie = creerStrategiePropositionsLocalStorage(stockage, categories);
    const proposition = {
      id: 'prop-1',
      nom: 'Ada Exemple',
      categorie: 'Sciences',
      portrait: 'Un portrait court.',
      periode: null,
      creeLe: '2026-12-04T00:00:00.000Z',
    };

    expect(strategie.ajouter(proposition)).toBe(true);
    expect(JSON.parse(valeurs.get(clePropositions))).toEqual([proposition]);
    expect(strategie.lire()).toEqual([proposition]);
  });

  it('utilise une stratégie mémoire si la persistance échoue', () => {
    const stockage = {
      getItem: () => null,
      setItem: () => {
        throw new Error('Stockage indisponible');
      },
    };
    const persistante = creerStrategiePropositionsLocalStorage(stockage, categories);
    const temporaire = creerStrategiePropositionsMemoire();
    const proposition = { id: 'prop-2', nom: 'Exemple' };

    expect(persistante.ajouter(proposition)).toBe(false);
    temporaire.ajouter(proposition);
    expect(temporaire.lire()).toEqual([proposition]);
  });

  it('ignore les propositions illisibles ou non conformes', () => {
    const stockage = {
      getItem: () => JSON.stringify([{ nom: 'Sans identifiant' }]),
    };

    expect(lirePropositionsStorage(stockage, categories)).toEqual([]);
    expect(lirePropositionsStorage({
      getItem: () => {
        throw new Error('Stockage inaccessible');
      },
    }, categories)).toBeNull();
  });
});
