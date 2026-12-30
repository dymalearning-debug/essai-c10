import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import {
  commandesDeLaSemaine, enregistrerCommande, lignesDe, nombreDeCommandes, totalFamille, totalSemaine,
} from '../src/commandes.ts';
import { lireCatalogue, lireFamilles, utiliserDossier } from '../src/depot.ts';
import { pageSemaine } from '../src/pages.ts';

const copie = mkdtempSync(join(tmpdir(), 'jeudi-potiron-'));

before(() => {
  cpSync(join(import.meta.dirname, '..', 'donnees'), copie, { recursive: true });
  utiliserDossier(copie);
});

after(() => rmSync(copie, { recursive: true }));

function trouver(nom: string) {
  const fam = lireFamilles().find((f) => f.nom === nom);
  assert.ok(fam, `famille ${nom} introuvable`);
  return fam;
}

test('le total d’une famille suit sa commande de la semaine', () => {
  const fam = trouver('Nguyen');
  assert.equal(totalFamille(lignesDe(fam, '2026-11-05')), 2450);
});

test('le total de la semaine additionne toutes les familles', () => {
  const commandes = commandesDeLaSemaine('2027-01-21');
  assert.equal(nombreDeCommandes(commandes, '2027-01-21'), 60);
  assert.equal(totalSemaine(commandes, '2027-01-21'), 112740);
});

test('une commande enregistrée se voit aussitôt', () => {
  const fam = trouver('Nguyen');
  assert.equal(totalFamille(lignesDe(fam, '2027-01-21')), 2110);
  enregistrerCommande(fam, '2027-01-21', [{ produit: 'panier', quantite: 2 }]);
  assert.equal(totalFamille(lignesDe(fam, '2027-01-21')), 2800);
});

test('le tableau suit l’ordre alphabétique des familles', () => {
  const familles = lireFamilles();
  const html = pageSemaine({
    familles,
    catalogue: lireCatalogue(),
    commandes: commandesDeLaSemaine('2027-02-11'),
    total: 0,
    nombre: 0,
  });
  const nomsDe = new Map(familles.map((fam) => [fam.id, fam.nom]));
  const noms = [...html.matchAll(/data-fam="(\d+)"/g)]
    .map((trouve) => nomsDe.get(Number(trouve[1])) ?? '');
  const comparateur = new Intl.Collator('fr', { sensitivity: 'base' });
  assert.deepEqual(noms, [...noms].sort(comparateur.compare));
  const diallo = noms.indexOf('Diallo');
  assert.deepEqual(noms.slice(diallo, diallo + 3), ['Diallo', 'Évrard', 'Fontanel']);
});
