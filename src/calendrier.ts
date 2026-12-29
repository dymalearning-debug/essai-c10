import type { Famille, Pause } from './types.ts';

// Les jours s'écrivent « 2027-01-14 » et les heures « 2027-01-12T19:30 », à l'heure de Paris.
// Écrits ainsi, ils se comparent comme du texte.

const JEUDI = 4;

function decaler(jour: string, nombre: number): string {
  const date = new Date(`${jour}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + nombre);
  return date.toISOString().slice(0, 10);
}

/** L'heure qu'il est à Paris. */
export function maintenantAParis(): string {
  return new Date().toLocaleString('sv-SE', { timeZone: 'Europe/Paris' }).slice(0, 16).replace(' ', 'T');
}

/** Le jeudi de la prochaine distribution, le jour même compris. */
export function jeudiDe(maintenant: string): string {
  const jour = maintenant.slice(0, 10);
  const numero = new Date(`${jour}T00:00:00Z`).getUTCDay();
  return decaler(jour, (JEUDI - numero + 7) % 7);
}

/** Le lundi de la même semaine que ce jeudi. */
export function lundiDe(jeudi: string): string {
  return decaler(jeudi, -3);
}

/** La clôture des commandes : le mardi à 20 h 00. */
export function clotureDe(jeudi: string): string {
  return `${decaler(jeudi, -2)}T20:00`;
}

/** Le jeudi en toutes lettres : « jeudi 1er avril ». */
export function libelleSemaine(jeudi: string): string {
  const date = new Date(`${jeudi}T00:00:00Z`);
  return date.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Paris' }).replace(' 1 ', ' 1er ');
}

/** Peut-on encore commander pour ce jeudi ? À 20 h 00 pile, c'est clos. */
export function estOuverte(jeudi: string, maintenant: string): boolean {
  return maintenant < clotureDe(jeudi);
}

/** La famille a-t-elle mis cette semaine en pause ? */
export function estEnPause(fam: Pick<Famille, 'id'>, lundi: string, pauses: Pause[]): boolean {
  return pauses.some((pause) => pause.fam === fam.id && pause.lundi === lundi);
}
