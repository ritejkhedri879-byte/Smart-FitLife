var btn=document.querySelectorAll(".ajouter");
var liste=document.getElementById("liste");
var conf=document.getElementById("confirmation");
var nbr=document.getElementById("compteur");
var n=0;
for (var i=0;i<btn.length;i++) {
    btn[i].addEventListener("click", function() {
        n++;
        nbr.textContent = n;
        var nom = this.parentElement.querySelector("h2").textContent;
        var el = document.createElement("li");
        el.textContent = nom;
        liste.appendChild(el);
        conf.textContent ="Exercise added successfully!";
    });
}
var btnC=document.getElementById("couleur");
if (btnC != null) {
    btnC.addEventListener("click", function() {
        document.body.style.backgroundColor = "#fce8ee";
    });
}
var btnT=document.querySelectorAll(".termine");
var btnS=document.querySelectorAll(".supprimer");
var msg=document.getElementById("message");

for (var i=0;i<btnT.length;i++) {
    btnT[i].addEventListener("click", function() {
        this.textContent="Terminé !";
        msg.textContent="Bravo ! Activité terminée.";
    });
}

for (var i=0;i<btnS.length;i++) {
    btnS[i].addEventListener("click",function() {
        var carte=this.parentElement;
        carte.parentElement.removeChild(carte);
        msg.textContent="Activité supprimée.";
    });
}

var nom=document.getElementById("nomActivite");
var jour=document.getElementById("jourActivite");
var btnA=document.getElementById("ajouterActivite");
var prog=document.querySelector(".programme");

if (btnA != null) {
    btnA.addEventListener("click", function() {
        if (nom.value != "" && jour.value != "") {
            var carte=document.createElement("div");
            carte.className="jour";
            var titre=document.createElement("h2");
            titre.textContent=jour.value;
            var act=document.createElement("p");
            act.textContent=nom.value;
            var btnT=document.createElement("button");
            btnT.textContent="Terminé";
            btnT.className="termine";
            var btnS=document.createElement("button");
            btnS.textContent="Supprimer";
            btnS.className="supprimer";
            carte.appendChild(titre);
            carte.appendChild(act);
            carte.appendChild(btnT);
            carte.appendChild(btnS);
            prog.appendChild(carte);
            nom.value = "";
            jour.value = "";
            msg.textContent ="Activité ajoutée avec succès !";
        } else {
            msg.textContent ="Remplissez tous les champs !";
        }
    });
}
