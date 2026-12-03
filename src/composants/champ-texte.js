// Champ de saisie de texte, avec son libellé et son message d'erreur.
export function creerChampTexte({ nom, libelle, obligatoire = false }) {
  const champ = document.createElement('label');
  champ.className = 'champ';
  champ.textContent = libelle;

  const saisie = document.createElement('div');
  saisie.className = 'saisie';
  const entree = document.createElement('input');
  entree.name = nom;
  entree.type = 'text';
  entree.required = obligatoire;
  saisie.append(entree);

  const erreur = document.createElement('span');
  erreur.className = 'erreur';

  champ.append(saisie, erreur);
  return {
    element: champ,
    valeur: () => entree.value.trim(),
    verifier() {
      erreur.textContent = obligatoire && entree.value.trim() === '' ? 'Ce champ est obligatoire.' : '';
      return erreur.textContent === '';
    },
  };
}
