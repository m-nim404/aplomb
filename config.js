// ===============================================
//  RÉGLAGES — c'est le seul fichier à modifier
// ===============================================
window.APLOMB = Object.freeze({
  // Prix TTC payé par un client (TVA comprise)
  // Il s'affiche automatiquement au bon format : 9,99 € / €9.99
  prix: 9.99,

  // Ancien prix, affiché barré à côté du prix actuel (mettre null pour ne plus l'afficher)
  prixBarre: 31.20,

  // Lien de paiement Whop (le client reçoit les 5 carnets PDF après paiement)
  lienPaiement: "https://whop.com/checkout/plan_1f9VA6xp4Wo5O",

  // Adresse de contact affichée dans la FAQ et le pied de page
  emailContact: ["nimsofficial7", "gmail.com"].join("@") // découpée pour limiter les robots spammeurs
});
