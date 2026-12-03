// Composant dédié à la saisie de la surface habitable d'un bien, exprimée en mètres carrés.
import { enregistrerBrouillon } from '../api.js';

// Surface minimale acceptée, en mètres carrés.
const SURFACE_MINIMALE = 9;

// Surface maximale acceptée, en mètres carrés.
const SURFACE_MAXIMALE = 1000;

// Transforme le texte saisi (« 85,5 », « 85 m2 », « 85m² ») en nombre de mètres carrés, ou null s'il n'est pas lisible.
export function canoniserSurface(texteSaisi) {
  // On retire les espaces au début et à la fin.
  const texteNettoye = texteSaisi.trim();
  // Si le texte est vide, il n'y a pas de surface.
  if (texteNettoye === '') {
    return null;
  }
  // On retire l'unité éventuelle (m2 ou m²) et on remplace la virgule par un point.
  const texteSansUnite = texteNettoye.replace(/\s*m(2|²)$/i, '').replace(',', '.');
  // On convertit le texte en nombre.
  const nombre = Number(texteSansUnite);
  // Si la conversion échoue, la surface n'est pas lisible.
  if (Number.isNaN(nombre)) {
    return null;
  }
  // Sinon, on renvoie la surface en mètres carrés.
  return nombre;
}

// Crée le champ de saisie de la surface, avec son libellé, son unité et son message d'erreur.
export function creerChampSurface({ nom, libelle }) {
  // L'état interne du champ : le texte saisi, la surface reconnue et sa validité.
  const etat = { texteSaisi: '', surface: null, valide: false };

  // Le libellé qui entoure le champ.
  const champ = document.createElement('label');
  champ.className = 'champ';
  champ.textContent = libelle;

  // Le cadre qui contient la saisie et l'unité.
  const saisie = document.createElement('div');
  saisie.className = 'saisie';

  // La zone de saisie : du texte, pour accepter la virgule et l'unité.
  const entree = document.createElement('input');
  entree.name = nom;
  entree.type = 'text';
  entree.inputMode = 'decimal';
  entree.placeholder = 'Par exemple 85,5';

  // L'unité affichée à droite de la saisie.
  const unite = document.createElement('span');
  unite.className = 'unite';
  unite.textContent = 'm²';

  saisie.append(entree, unite);

  // Le message d'erreur, sous le champ.
  const erreur = document.createElement('span');
  erreur.className = 'erreur';

  champ.append(saisie, erreur);

  // Met à jour l'état interne à partir du texte saisi.
  function hydraterEtatChamp() {
    // On mémorise le texte saisi.
    etat.texteSaisi = entree.value;
    // On calcule la surface correspondante.
    etat.surface = canoniserSurface(entree.value);
    // La surface est valide si elle est lisible et comprise entre les bornes.
    etat.valide = etat.surface !== null && etat.surface >= SURFACE_MINIMALE && etat.surface <= SURFACE_MAXIMALE;
  }

  // Prépare les données de la surface à envoyer à l'API.
  function consoliderChargeUtile() {
    // L'API attend la surface en mètres carrés, avec son unité.
    return { surface: etat.surface, unite: 'm2' };
  }

  // À chaque modification, on met à jour l'état et on enregistre la surface dans le brouillon.
  entree.addEventListener('change', async () => {
    // On met à jour l'état interne.
    hydraterEtatChamp();
    // On n'enregistre que les surfaces valides.
    if (etat.valide) {
      // On envoie la surface à l'API.
      await enregistrerBrouillon(consoliderChargeUtile());
    }
  });

  return {
    element: champ,
    // Renvoie la surface reconnue, en mètres carrés.
    valeur: () => etat.surface,
    // Vérifie la surface et affiche le message d'erreur correspondant.
    verifier() {
      // On met à jour l'état interne avant de vérifier.
      hydraterEtatChamp();
      // Si rien n'est saisi, le champ est obligatoire.
      if (etat.texteSaisi.trim() === '') {
        erreur.textContent = 'Ce champ est obligatoire.';
      // Si la surface n'est pas lisible ou hors bornes, on l'indique.
      } else if (!etat.valide) {
        erreur.textContent = `Saisissez une surface entre ${SURFACE_MINIMALE} et ${SURFACE_MAXIMALE} m².`;
      // Sinon, il n'y a pas d'erreur.
      } else {
        erreur.textContent = '';
      }
      // Le champ est valide s'il n'y a pas de message d'erreur.
      return erreur.textContent === '';
    },
  };
}
