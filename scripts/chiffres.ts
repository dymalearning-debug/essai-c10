import { jeudiDe } from '../src/calendrier.ts';
import { commandesDeLaSemaine, nombreDeCommandes, quantitesSemaine, totalSemaine } from '../src/commandes.ts';
import { lireCatalogue } from '../src/depot.ts';
import { euros } from '../src/pages.ts';

function estUnJeudi(jour: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(jour)) return false;
  const date = new Date(`${jour}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === jour && jeudiDe(jour) === jour;
}

const [jeudi, ...autres] = process.argv.slice(2);
if (!jeudi || autres.length > 0 || !estUnJeudi(jeudi)) {
  console.error('Usage : npm run chiffres -- AAAA-MM-JJ (indiquer la date d’un jeudi)');
  process.exitCode = 1;
} else {
  const commandes = commandesDeLaSemaine(jeudi);
  const quantites = quantitesSemaine(commandes, jeudi);
  console.log(`Nombre de commandes : ${nombreDeCommandes(commandes, jeudi)}`);
  console.log(`Total des produits : ${euros(totalSemaine(commandes, jeudi))}`);
  console.log('Quantités par produit :');
  for (const produit of lireCatalogue()) {
    console.log(`- ${produit.nom} : ${quantites.get(produit.id) ?? 0}`);
  }
}
