import { describe, expect, it } from 'vitest';
import {
  creerStrategieCategorie,
  creerStrategieRecherche,
  filtrerFemmes,
  normaliserTexte,
} from '../src/scripts/filtres.js';

const femmes = [
  { nom: 'Marie Curie', categorie: 'Sciences' },
  { nom: 'Andrée de Jongh', categorie: 'Résistance' },
  { nom: 'Alice Guy-Blaché', categorie: 'Arts' },
];

describe('filtrage des femmes', () => {
  it('normalise la casse et les accents', () => {
    expect(normaliserTexte('  Andrée DE JONGH  ')).toBe('andree de jongh');
  });

  it('ignore la casse et les accents dans la recherche', () => {
    const strategies = [creerStrategieRecherche('andree de jongh')];
    expect(filtrerFemmes(femmes, strategies)).toEqual([femmes[1]]);
  });

  it('combine recherche et catégorie avec une logique ET', () => {
    const strategies = [
      creerStrategieRecherche('marie'),
      creerStrategieCategorie('Sciences'),
    ];
    expect(filtrerFemmes(femmes, strategies)).toEqual([femmes[0]]);
  });

  it('retourne un tableau vide sans correspondance', () => {
    const strategies = [
      creerStrategieRecherche('marie'),
      creerStrategieCategorie('Arts'),
    ];
    expect(filtrerFemmes(femmes, strategies)).toEqual([]);
  });
});
