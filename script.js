// CloudEstim - validation du formulaire de démonstration (F-04, F-05)
(function () {
  "use strict";

  var formulaire = document.getElementById("formulaire");
  var confirmation = document.getElementById("confirmation");

  function erreur(id, message) {
    document.getElementById("erreur-" + id).textContent = message;
    document.getElementById(id).classList.toggle("invalide", message !== "");
  }

  function emailValide(valeur) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valeur);
  }

  formulaire.addEventListener("submit", function (e) {
    e.preventDefault();
    confirmation.className = "confirmation";
    confirmation.textContent = "";

    var nom = document.getElementById("nom").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var valide = true;

    if (nom === "") {
      erreur("nom", "Le nom est obligatoire.");
      valide = false;
    } else {
      erreur("nom", "");
    }

    if (email === "") {
      erreur("email", "L'adresse e-mail est obligatoire.");
      valide = false;
    } else if (!emailValide(email)) {
      erreur("email", "Format d'e-mail invalide (exemple : nom@domaine.com).");
      valide = false;
    } else {
      erreur("email", "");
    }

    if (message === "") {
      erreur("message", "Le message est obligatoire.");
      valide = false;
    } else {
      erreur("message", "");
    }

    if (!valide) return;

    formulaire.reset();
    confirmation.textContent =
      "Merci " + nom + " ! Ceci est une démonstration : votre demande n'a pas été envoyée ni enregistrée.";
    confirmation.className = "confirmation visible";
  });
})();
