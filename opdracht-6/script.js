function kleur_aanpassen(){

// haal het element titel up uit HTML en slaat het op in de variable
let titel = document.getElementById("titel");
// pas de titel aan naar de kleur de rood door style.color te gebruiken
titel.style.color = "blue";
// pas de titel aan naar een andere Text 
titel.innerHTML = "Inhoud aangepast!"
}

kleur_aanpassen();