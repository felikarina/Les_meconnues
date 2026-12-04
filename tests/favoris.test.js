import { describe, expect, it } from 'vitest';
import {
  ajouterFavori,
  compterFavoris,
  creerStrategieFavorisMemoire,
  creerStrategieFavorisLocalStorage,
  estFavori,
  lireFavorisStorage,
  retirerFavori,
} from '../src/scripts/favoris.js';

describe('gestion des favoris', () => {
  it('ajoute un favori sans doublon', () => {
    expect(ajouterFavori([], 'ada-lovelace')).toEqual(['ada-lovelace']);
    expect(ajouterFavori(['ada-lovelace'], 'ada-lovelace')).toEqual(['ada-lovelace']);
  });

  it('retire un favori', () => {
    expect(retirerFavori(['ada-lovelace', 'lise-meitner'], 'ada-lovelace'))
      .toEqual(['lise-meitner']);
  });

  it('recherche un favori', () => {
    expect(estFavori(['ada-lovelace'], 'ada-lovelace')).toBe(true);
    expect(estFavori(['ada-lovelace'], 'lise-meitner')).toBe(false);
  });

  it('compte les favoris présents dans la liste connue', () => {
    expect(compterFavoris(
      ['ada-lovelace', 'identifiant-retire'],
      ['ada-lovelace', 'lise-meitner'],
    )).toBe(1);
  });

  it('ignore une valeur de stockage invalide', () => {
    const stockage = {
      getItem: () => '{"pas":"un tableau"}',
    };
    expect(lireFavorisStorage(stockage)).toEqual([]);
  });

  it('signale une erreur de lecture', () => {
    const stockage = {
      getItem: () => {
        throw new Error('Stockage indisponible');
      },
    };
    expect(lireFavorisStorage(stockage)).toBeNull();
  });

  it('utilise une stratégie mémoire interchangeable', () => {
    const strategie = creerStrategieFavorisMemoire();
    strategie.enregistrer(['ada-lovelace']);
    expect(strategie.lire()).toEqual(['ada-lovelace']);
  });

  it('utilise une stratégie localStorage interchangeable', () => {
    const valeurs = new Map();
    const stockage = {
      getItem: (cle) => valeurs.get(cle) ?? null,
      setItem: (cle, valeur) => valeurs.set(cle, valeur),
    };
    const strategie = creerStrategieFavorisLocalStorage(stockage);

    expect(strategie.enregistrer(['lise-meitner'])).toBe(true);
    expect(strategie.lire()).toEqual(['lise-meitner']);
  });
});
