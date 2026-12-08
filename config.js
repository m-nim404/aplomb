// ===============================================
//  RÉGLAGES — c'est le seul fichier à modifier
// ===============================================
window.APLOMB = Object.freeze({
  // Prix TTC payé par un client en France (26 € HT + TVA 20 %)
  // Il s'affiche automatiquement au bon format : 31,20 € / €31.20
  prix: 31.20,

  // Lien de paiement Whop (le client reçoit les 5 carnets PDF après paiement)
  lienPaiement: "https://whop.com/checkout/plan_1f9VA6xp4Wo5O",

  // Adresse de contact affichée dans la FAQ et le pied de page
  emailContact: ["mahamadounimaga9090", "gmail.com"].join("@") // découpée pour limiter les robots spammeurs
});
