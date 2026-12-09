import { describe, expect, it } from 'vitest';
import {
  creerStrategieCategorie,
  creerStrategieFavoris,
  creerStrategieRecherche,
  filtrerFemmes,
  normaliserTexte,
  paginerFemmes,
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

  it('filtre uniquement les favoris quand le critère est actif', () => {
    const femmesAvecIdentifiants = [
      { id: 'marie-curie', nom: 'Marie Curie', categorie: 'Sciences' },
      { id: 'andree-de-jongh', nom: 'Andrée de Jongh', categorie: 'Résistance' },
    ];
    const strategies = [
      creerStrategieFavoris(['marie-curie'], true),
    ];
    expect(filtrerFemmes(femmesAvecIdentifiants, strategies))
      .toEqual([femmesAvecIdentifiants[0]]);
  });

  it('retourne uniquement les éléments de la page demandée', () => {
    const liste = Array.from({ length: 10 }, (_, index) => ({ id: index + 1 }));

    expect(paginerFemmes(liste, 2, 4).map((femme) => femme.id))
      .toEqual([5, 6, 7, 8]);
    expect(paginerFemmes(liste, 3, 4).map((femme) => femme.id))
      .toEqual([9, 10]);
  });

  it('combine le filtre favoris avec la catégorie', () => {
    const femmesAvecIdentifiants = [
      { id: 'marie-curie', nom: 'Marie Curie', categorie: 'Sciences' },
      { id: 'andree-de-jongh', nom: 'Andrée de Jongh', categorie: 'Résistance' },
    ];
    const strategies = [
      creerStrategieCategorie('Sciences'),
      creerStrategieFavoris(['marie-curie'], true),
    ];
    expect(filtrerFemmes(femmesAvecIdentifiants, strategies))
      .toEqual([femmesAvecIdentifiants[0]]);
  });
});
