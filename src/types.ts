export type Produit = {
  id: string;
  nom: string;
  producteur: string;
  /** Prix en centimes. */
  prix: number;
};

export type Ligne = {
  produit: string;
  quantite: number;
};

export type Famille = {
  id: number;
  nom: string;
  telephone: string;
  /** Commande reprise chaque semaine, sauf changement. */
  habituelle: Ligne[];
};

/** `fam` est le numéro de la famille, `jeudi` le jour de la distribution. */
export type Commande = {
  fam: number;
  jeudi: string;
  lignes: Ligne[];
};

export type Pause = {
  fam: number;
  lundi: string;
};

export type Retrait = {
  fam: number;
  jeudi: string;
};
