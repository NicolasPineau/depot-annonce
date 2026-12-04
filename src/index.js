// Formulaire de dépôt d'annonce : construit les champs, enregistre le brouillon, publie l'annonce.
import { creerChampTexte } from './composants/champ-texte.js';
import { creerChampNombre } from './composants/champ-nombre.js';
import { creerChampSurface } from './composants/champ-surface.js';
import { enregistrerBrouillon, publierAnnonce } from './api.js';

const formulaire = document.getElementById('formulaire-annonce');
const etat = document.getElementById('etat');

const champs = {
  titre: creerChampTexte({ nom: 'titre', libelle: 'Titre de l’annonce', obligatoire: true }),
  ville: creerChampTexte({ nom: 'ville', libelle: 'Ville', obligatoire: true }),
  surface: creerChampSurface({ nom: 'surface', libelle: 'Surface habitable' }),
  pieces: creerChampNombre({ nom: 'pieces', libelle: 'Nombre de pièces', min: 1, max: 30, obligatoire: true }),
  prix: creerChampNombre({ nom: 'prix', libelle: 'Prix (€)', min: 1000, max: 10000000, pas: 1000, obligatoire: true }),
};

// Rassemble les valeurs de tous les champs.
function lireAnnonce() {
  return Object.fromEntries(Object.entries(champs).map(([nom, champ]) => [nom, champ.valeur()]));
}

const bouton = document.createElement('button');
bouton.type = 'submit';
bouton.textContent = 'Publier l’annonce';
formulaire.append(...Object.values(champs).map((champ) => champ.element), bouton);

// Enregistre le brouillon à chaque modification.
formulaire.addEventListener('change', async () => {
  await enregistrerBrouillon(lireAnnonce());
  etat.textContent = `Brouillon enregistré à ${new Date().toLocaleTimeString('fr-FR')}.`;
});

formulaire.addEventListener('submit', async (evenement) => {
  evenement.preventDefault();
  const valide = Object.values(champs).map((champ) => champ.verifier()).every(Boolean);
  if (!valide) return;
  await publierAnnonce(lireAnnonce());
  etat.textContent = 'Votre annonce est publiée.';
});
