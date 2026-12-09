export interface LicenceImage {
  name: string;
  url?: string;
}

export interface ImageFemme {
  src: string;
  alt: string;
  credit: string;
  source: string;
  license: LicenceImage;
}

export interface Femme {
  id: string;
  nom: string;
  categorie: string;
  portrait: string;
  periode?: string;
  image?: ImageFemme;
  sources?: string[];
}

export interface Proposition extends Omit<Femme, 'periode' | 'image' | 'sources'> {
  periode: string | null;
  creeLe: string;
}

export interface ValeursProposition {
  nom: string;
  categorie: string;
  portrait: string;
  periode: string;
}

export type ChampProposition = keyof ValeursProposition;

export type ErreursProposition = Partial<Record<ChampProposition, string>>;

export type FemmeFiltrable = Pick<Femme, 'id' | 'nom' | 'categorie'>;
