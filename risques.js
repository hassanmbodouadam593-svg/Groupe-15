// CloudEstim - registre et calcul de criticité des risques
(function () {
  "use strict";

  var INITIAL = [
    ["Indisponibilité de la plateforme", 3, 4, "Prévoir une copie locale et vérifier l'accès avant la présentation."],
    ["Accès non autorisé au compte", 3, 5, "Mot de passe robuste, MFA et partage limité des accès."],
    ["Perte des fichiers du projet", 2, 5, "Sauvegarde dans un dépôt et copie indépendante."],
    ["Dépassement de budget", 3, 4, "Surveiller quotas, facturation et ressources activées."],
    ["Mauvaise configuration Cloud", 4, 5, "Relecture de configuration et test avant publication."],
    ["Coupure de connexion Internet", 4, 3, "Préparer une démonstration locale de secours."],
    ["Retard de réalisation", 3, 3, "Répartition claire et suivi régulier."],
    ["Manque de maîtrise technique", 3, 4, "Documentation, entraide et répétition de la démonstration."]
  ];

  var risques = [];
  var corps = document.getElementById("registre");

  function niveau(c) {
    if (c <= 4) return { nom: "Faible", classe: "faible" };
    if (c <= 9) return { nom: "Modéré", classe: "modere" };
    if (c <= 16) return { nom: "Élevé", classe: "eleve" };
    return { nom: "Critique", classe: "critique" };
  }

  function charger() {
    risques = INITIAL.map(function (r) {
      return { nom: r[0], p: r[1], i: r[2], mesure: r[3] };
    });
  }

  function creerSelect(valeur, surChangement) {
    var s = document.createElement("select");
    for (var n = 1; n <= 5; n++) {
      var o = document.createElement("option");
      o.value = n;
      o.textContent = n;
      if (n === valeur) o.selected = true;
      s.appendChild(o);
    }
    s.addEventListener("change", surChangement);
    return s;
  }

  function cellule(contenu) {
    var td = document.createElement("td");
    if (typeof contenu === "string") td.textContent = contenu;
    else td.appendChild(contenu);
    return td;
  }

  function afficher() {
    corps.innerHTML = "";
    var compte = { faible: 0, modere: 0, eleve: 0, critique: 0 };

    risques.forEach(function (r, index) {
      var c = r.p * r.i;
      var n = niveau(c);
      compte[n.classe]++;

      var tr = document.createElement("tr");
      tr.appendChild(cellule("R" + (index + 1)));
      tr.appendChild(cellule(r.nom));
      tr.appendChild(cellule(creerSelect(r.p, function (e) {
        r.p = parseInt(e.target.value, 10);
        afficher();
      })));
      tr.appendChild(cellule(creerSelect(r.i, function (e) {
        r.i = parseInt(e.target.value, 10);
        afficher();
      })));
      tr.appendChild(cellule(String(c)));

      var badge = document.createElement("span");
      badge.className = "niveau " + n.classe;
      badge.textContent = n.nom;
      tr.appendChild(cellule(badge));

      tr.appendChild(cellule(r.mesure));

      var bouton = document.createElement("button");
      bouton.type = "button";
      bouton.className = "secondaire";
      bouton.style.marginTop = "0";
      bouton.textContent = "Supprimer";
      bouton.addEventListener("click", function () {
        risques.splice(index, 1);
        afficher();
      });
      tr.appendChild(cellule(bouton));

      corps.appendChild(tr);
    });

    var resume = document.getElementById("resume");
    resume.innerHTML = "";
    [["faible", "Faible"], ["modere", "Modéré"], ["eleve", "Élevé"], ["critique", "Critique"]]
      .forEach(function (item) {
        var span = document.createElement("span");
        span.className = "niveau " + item[0];
        span.textContent = item[1] + " : " + compte[item[0]];
        resume.appendChild(span);
      });
  }

  function remplirSelects() {
    ["r-p", "r-i"].forEach(function (id) {
      var s = document.getElementById(id);
      for (var n = 1; n <= 5; n++) {
        var o = document.createElement("option");
        o.value = n;
        o.textContent = n;
        s.appendChild(o);
      }
    });
  }

  function erreur(idChamp, message) {
    document.getElementById("erreur-" + idChamp).textContent = message;
    document.getElementById(idChamp).classList.toggle("invalide", message !== "");
  }

  document.getElementById("form-risque").addEventListener("submit", function (e) {
    e.preventDefault();
    var nom = document.getElementById("r-nom").value.trim();
    var mesure = document.getElementById("r-mesure").value.trim();
    var valide = true;

    erreur("r-nom", nom === "" ? "La description est obligatoire." : "");
    erreur("r-mesure", mesure === "" ? "La mesure est obligatoire." : "");
    if (nom === "" || mesure === "") valide = false;
    if (!valide) return;

    risques.push({
      nom: nom,
      p: parseInt(document.getElementById("r-p").value, 10),
      i: parseInt(document.getElementById("r-i").value, 10),
      mesure: mesure
    });
    document.getElementById("form-risque").reset();
    afficher();
  });

  document.getElementById("reset").addEventListener("click", function () {
    charger();
    afficher();
  });

  remplirSelects();
  charger();
  afficher();
})();
