// Reprend les retraits du jeudi depuis l'ancien tableur partagé.
// Écrit en 2019 pour la bascule. Loïc
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ADRESSE = 'https://tableur.exemple.invalid/export/retraits.csv';
const UTILISATEUR = 'groupement';
const MOT_DE_PASSE = 'Potiron!2019';

const acces = Buffer.from(`${UTILISATEUR}:${MOT_DE_PASSE}`).toString('base64');
const reponse = await fetch(ADRESSE, { headers: { Authorization: `Basic ${acces}` } });
if (!reponse.ok) throw new Error(`Le tableur répond ${reponse.status}`);

const [entetes, ...rangees] = (await reponse.text()).trim().split('\n').map((ligne) => ligne.trim().split(';'));
const retraits = rangees.map((valeurs) =>
  Object.fromEntries(entetes.map((nom, i) => [nom, /^\d+$/.test(valeurs[i]) ? Number(valeurs[i]) : valeurs[i]])),
);

const fichier = join(import.meta.dirname, '..', 'donnees', 'retraits.json');
writeFileSync(fichier, `${JSON.stringify(retraits, null, 2)}\n`);
console.log(`${retraits.length} retraits repris`);
