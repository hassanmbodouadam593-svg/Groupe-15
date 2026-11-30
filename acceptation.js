// CloudEstim - checklist des critères d'acceptation
(function () {
  "use strict";

  // [id, critère, condition d'acceptation, essentiel ?]
  var CRITERES = [
    ["A-01", "Pages prévues", "Toutes les pages du périmètre sont accessibles.", true],
    ["A-02", "Navigation", "Tous les liens principaux conduisent à la bonne destination.", true],
    ["A-03", "Formulaire", "Les champs requis sont contrôlés et le message de confirmation fonctionne.", true],
    ["A-04", "Responsive", "Aucun contenu essentiel n'est coupé sur un écran mobile courant.", false],
    ["A-05", "Performance", "Sur un échantillon documenté, la majorité des chargements respecte l'objectif de 3 secondes.", false],
    ["A-06", "Sécurité", "Aucun secret ou donnée personnelle réelle n'est exposé ; HTTPS est vérifié si disponible.", false],
    ["A-07", "Accès Cloud", "Le site est accessible par son URL publique pendant la recette.", true],
    ["A-08", "Coût", "Aucun service payant non autorisé n'a été activé.", false]
  ];

  var conteneur = document.getElementById("criteres");
  var cases = [];

  function construire() {
    CRITERES.forEach(function (c) {
      var label = document.createElement("label");
      var input = document.createElement("input");
      input.type = "checkbox";
      input.addEventListener("change", evaluer);
      cases.push(input);

      var texte = document.createElement("span");
      var titre = document.createElement("strong");
      titre.textContent = c[0] + " - " + c[1] + (c[3] ? " (essentiel)" : "");
      var detail = document.createElement("span");
      detail.textContent = " : " + c[2];
      texte.appendChild(titre);
      texte.appendChild(detail);

      label.appendChild(input);
      label.appendChild(texte);
      conteneur.appendChild(label);
    });
  }

  function evaluer() {
    var valides = 0;
    var essentielManquant = false;

    cases.forEach(function (input, i) {
      if (input.checked) valides++;
      else if (CRITERES[i][3]) essentielManquant = true;
    });

    document.getElementById("compteur").textContent =
      valides + " critère(s) satisfait(s) sur " + CRITERES.length + ".";

    var zone = document.getElementById("decision");
    if (valides === 0) {
      zone.className = "decision refuse";
      zone.textContent = "Décision : Refusé (aucun critère vérifié pour le moment).";
    } else if (essentielManquant) {
      zone.className = "decision refuse";
      zone.textContent = "Décision : Refusé (au moins un critère essentiel n'est pas satisfait).";
    } else if (valides < CRITERES.length) {
      zone.className = "decision reserve";
      zone.textContent = "Décision : Accepté sous réserve (anomalies mineures à corriger).";
    } else {
      zone.className = "decision accepte";
      zone.textContent = "Décision : Accepté (tous les critères sont satisfaits).";
    }
  }

  document.getElementById("reset").addEventListener("click", function () {
    cases.forEach(function (input) { input.checked = false; });
    evaluer();
  });

  construire();
  evaluer();
})();
