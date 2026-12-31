import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { test } from 'node:test';

const script = join(import.meta.dirname, '..', 'scripts', 'chiffres.ts');

test('les chiffres du 14 janvier excluent les familles en pause et la participation', () => {
  const sortie = execFileSync(process.execPath, [script, '2027-01-14'], { encoding: 'utf8' });
  assert.deepEqual(sortie.trimEnd().split(/\r?\n/), [
    'Nombre de commandes : 57',
    'Total des produits : 1 055,80 €',
    'Quantités par produit :',
    '- Panier de légumes : 50',
    '- Pommes de terre, 2 kg : 17',
    '- Carottes, 1 kg : 12',
    '- Potiron, la part de 1 kg : 5',
    '- Salade : 10',
    '- Œufs, boîte de 6 : 47',
    '- Pommes, 2 kg : 12',
    '- Jus de pomme, 1 L : 17',
  ]);
});

test('le script exige la date valide d’un jeudi', () => {
  for (const dates of [[], ['2027-01-13'], ['2027-04-31']]) {
    const resultat = spawnSync(process.execPath, [script, ...dates], { encoding: 'utf8' });
    assert.equal(resultat.status, 1);
    assert.equal(resultat.stdout, '');
    assert.match(resultat.stderr, /Usage : npm run chiffres/);
  }
});
