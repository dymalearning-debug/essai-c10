import assert from 'node:assert/strict';
import { test } from 'node:test';
import { clotureDe, estOuverte } from '../src/calendrier.ts';
import { pageFamille } from '../src/pages.ts';

const jeudi = '2027-01-14';
const fam = { id: 1, nom: 'Diallo', telephone: '0600000000', habituelle: [] };

function pageA(maintenant: string): string {
  return pageFamille({
    fam, jeudi, catalogue: [], lignes: [], cloture: clotureDe(jeudi),
    ouverte: estOuverte(jeudi, maintenant), enPause: false, enregistree: false,
  });
}

test('avant la clôture, la page dit jusqu’à quand on peut modifier', () => {
  const page = pageA('2027-01-12T19:59');
  assert.ok(page.includes('À modifier avant le mardi 12/01/2027 à 20 h.'));
  assert.ok(!page.includes('closes'));
});

test('à 20 h 00 pile, la page dit que les commandes sont closes', () => {
  const page = pageA('2027-01-12T20:00');
  assert.ok(page.includes('Les commandes sont closes pour cette semaine.'));
  assert.ok(!page.includes('À modifier avant'));
});
