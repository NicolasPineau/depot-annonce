// Champ de saisie d'un nombre, avec son libellé, ses bornes et son message d'erreur.
export function creerChampNombre({ nom, libelle, min, max, pas = 1, obligatoire = false }) {
  const champ = document.createElement('label');
  champ.className = 'champ';
  champ.textContent = libelle;

  const saisie = document.createElement('div');
  saisie.className = 'saisie';
  const entree = document.createElement('input');
  entree.name = nom;
  entree.type = 'number';
  entree.inputMode = 'decimal';
  entree.min = min;
  entree.max = max;
  entree.step = pas;
  saisie.append(entree);

  const erreur = document.createElement('span');
  erreur.className = 'erreur';

  champ.append(saisie, erreur);
  return {
    element: champ,
    valeur: () => (entree.value === '' ? null : Number(entree.value)),
    verifier() {
      if (entree.value === '') {
        erreur.textContent = obligatoire ? 'Ce champ est obligatoire.' : '';
      } else if (Number(entree.value) < min || Number(entree.value) > max) {
        erreur.textContent = `Saisissez un nombre entre ${min} et ${max}.`;
      } else {
        erreur.textContent = '';
      }
      return erreur.textContent === '';
    },
  };
}
