const foregaendeKnapp = document.getElementById("foregaende");
const nastaKnapp = document.getElementById("nasta");
const hamtaBild = document.getElementById("bild");

const bilder = ["jonas.png", "maja.png", "leo.png", "hanna.png"];

let valdBild = 0;

nastaKnapp.addEventListener("click", function(){
    nastaKnapp += 1;
});