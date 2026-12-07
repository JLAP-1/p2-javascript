let budget = 10;
let product = 60;

let resultaat = document.getElementById("budget");

if (budget >= product) {
  resultaat.innerHTML= "je heb pap";
  resultaat.style.color = "green";
}
else{
    resultaat.innerHTML = "je heb 0 PAP PA!!!";
    resultaat.style.color = "red";
}


