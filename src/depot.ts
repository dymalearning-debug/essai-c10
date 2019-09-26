import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Commande, Famille, Pause, Produit, Retrait } from './types.ts';

let dossier = join(import.meta.dirname, '..', 'donnees');
let lecturesDesCommandes = 0;

/** Change le dossier des données. Les tests travaillent sur une copie. */
export function utiliserDossier(chemin: string): void {
  dossier = chemin;
}

/** Combien de fois `commandes.json` a été lu depuis le démarrage. */
export function nombreDeLectures(): number {
  return lecturesDesCommandes;
}

function lire<T>(fichier: string): T[] {
  return JSON.parse(readFileSync(join(dossier, fichier), 'utf8'));
}

function ecrire<T>(fichier: string, elements: T[]): void {
  writeFileSync(join(dossier, fichier), `${JSON.stringify(elements, null, 2)}\n`);
}

export function lireCatalogue(): Produit[] {
  return lire<Produit>('catalogue.json');
}

export function lireFamilles(): Famille[] {
  return lire<Famille>('familles.json');
}

export function trouverFamille(id: number): Famille | undefined {
  return lireFamilles().find((fam) => fam.id === id);
}

export function lireCommandes(): Commande[] {
  lecturesDesCommandes += 1;
  return lire<Commande>('commandes.json');
}

export function ecrireCommandes(commandes: Commande[]): void {
  ecrire('commandes.json', commandes);
}

export function lirePauses(): Pause[] {
  return lire<Pause>('pauses.json');
}

export function ecrirePauses(pauses: Pause[]): void {
  ecrire('pauses.json', pauses);
}

export function lireRetraits(): Retrait[] {
  return lire<Retrait>('retraits.json');
}
