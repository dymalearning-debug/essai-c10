import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clotureDe, estOuverte, jeudiDe, libelleSemaine, lundiDe } from '../src/calendrier.ts';

test('la distribution est celle du prochain jeudi', () => {
  assert.equal(jeudiDe('2027-01-11T09:00'), '2027-01-14');
  assert.equal(jeudiDe('2027-01-15T09:00'), '2027-01-21');
});

test('le jeudi même, la distribution est celle du jour', () => {
  assert.equal(jeudiDe('2027-01-14T18:00'), '2027-01-14');
});

test('le lundi est celui de la même semaine, même en changeant de mois', () => {
  assert.equal(lundiDe('2027-01-14'), '2027-01-11');
  assert.equal(lundiDe('2027-04-01'), '2027-03-29');
});

test('la clôture tombe le mardi à 20 h 00', () => {
  assert.equal(clotureDe('2027-01-14'), '2027-01-12T20:00');
});

test('on commande jusqu’à 20 h 00, pas à 20 h 00 pile', () => {
  const familles = [
    { nom: 'Diallo', heure: '2027-01-12T19:59', ouverte: true },
    { nom: 'Nguyen', heure: '2027-01-12T20:00', ouverte: false },
  ];
  for (const fam of familles) assert.equal(estOuverte('2027-01-14', fam.heure), fam.ouverte, fam.nom);
});

// libelleSemaine : le 14 janvier 2027 donne « jeudi 14 janvier », le 1er avril « jeudi 1er avril »
test('libelleSemaine renvoie le jeudi en toutes lettres', () => {
  assert.equal(libelleSemaine('2027-01-14'), 'jeudi 14 janvier');
  assert.equal(libelleSemaine('2027-04-01'), 'jeudi 1er avril');
});
