// Lien de contact (adresse lue dans config.js)
document.querySelectorAll("[data-email]").forEach(el => { el.href = "mailto:" + window.APLOMB.emailContact; });
