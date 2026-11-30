// CloudEstim - estimateur de charges et de coûts
(function () {
  "use strict";

  var TACHES = [
    ["Analyse des besoins", 2],
    ["Conception de l'architecture", 2],
    ["Préparation de l'environnement", 1],
    ["Développement de l'interface", 5],
    ["Développement du formulaire", 3],
    ["Tests et corrections", 3],
    ["Déploiement Cloud", 2],
    ["Documentation et démonstration", 2],
    ["Coordination et suivi", 2]
  ];

  var DEFAUTS = {
    marge: 10, tarif: 15000, hebergement: 5000, stockage: 2000,
    sauvegarde: 2000, transfert: 1000, mois: 12
  };

  var corps = document.getElementById("taches");

  function nombre(valeur) {
    var n = parseFloat(valeur);
    return isNaN(n) || n < 0 ? 0 : n;
  }

  function jp(n) {
    return (Math.round(n * 100) / 100).toLocaleString("fr-FR") + " JP";
  }

  function fcfa(n) {
    return Math.round(n).toLocaleString("fr-FR") + " FCFA";
  }

  function lire(id) {
    return nombre(document.getElementById(id).value);
  }

  function ecrire(id, texte) {
    document.getElementById(id).textContent = texte;
  }

  function construireTableau() {
    corps.innerHTML = "";
    TACHES.forEach(function (t) {
      var tr = document.createElement("tr");
      var tdNom = document.createElement("td");
      tdNom.textContent = t[0];
      var tdVal = document.createElement("td");
      var input = document.createElement("input");
      input.type = "number";
      input.className = "jp";
      input.min = "0";
      input.step = "0.5";
      input.value = t[1];
      input.setAttribute("aria-label", "Charge en JP : " + t[0]);
      input.addEventListener("input", calculer);
      tdVal.appendChild(input);
      tr.appendChild(tdNom);
      tr.appendChild(tdVal);
      corps.appendChild(tr);
    });
  }

  function calculer() {
    var total = 0;
    document.querySelectorAll("input.jp").forEach(function (champ) {
      total += nombre(champ.value);
    });

    var margeJP = total * lire("marge") / 100;
    var charge = total + margeJP;
    ecrire("total-base", jp(total));
    ecrire("marge-jp", jp(margeJP));
    ecrire("charge-prev", jp(charge));

    var travail = charge * lire("tarif");
    var mensuel = lire("hebergement") + lire("stockage") + lire("sauvegarde") + lire("transfert");
    var exploitation = mensuel * lire("mois");

    ecrire("cout-travail", fcfa(travail));
    ecrire("cout-mensuel", fcfa(mensuel));
    ecrire("cout-exploitation", fcfa(exploitation));
    ecrire("cout-total", fcfa(travail + exploitation));
  }

  function reinitialiser() {
    Object.keys(DEFAUTS).forEach(function (id) {
      document.getElementById(id).value = DEFAUTS[id];
    });
    construireTableau();
    calculer();
  }

  ["marge", "tarif", "hebergement", "stockage", "sauvegarde", "transfert", "mois"].forEach(function (id) {
    document.getElementById(id).addEventListener("input", calculer);
  });
  document.getElementById("reset").addEventListener("click", reinitialiser);

  construireTableau();
  calculer();
})();
