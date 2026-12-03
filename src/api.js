// Appels à l'API des annonces. Simulés dans ce dépôt : chaque appel est affiché dans la console.

const ID_BROUILLON = 42;

// Simule un aller-retour réseau.
function simulerAppel(methode, adresse, donnees) {
  console.info(`[API] ${methode} ${adresse}`, donnees);
  return new Promise((resoudre) => setTimeout(() => resoudre({ ok: true }), 150));
}

// Enregistre le brouillon de l'annonce.
export function enregistrerBrouillon(donnees) {
  return simulerAppel('PATCH', `/api/brouillons/${ID_BROUILLON}`, donnees);
}

// Publie l'annonce.
export function publierAnnonce(donnees) {
  return simulerAppel('POST', '/api/annonces', donnees);
}
