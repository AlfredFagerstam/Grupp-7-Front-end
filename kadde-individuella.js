const foregaendeKnapp = document.getElementById("foregaende");
const nastaKnapp = document.getElementById("nasta");
const hamtaBild = document.getElementById("bild");

const bilder = ["jonas.png", "maja.png", "leo.png", "hanna.png"];

let valdBild = 0;

nastaKnapp.addEventListener("click", function(){
    valdBild += 1;

    if(valdBild>= bilder.length){
        valdBild = 0;
    }

    hamtaBild.src = bilder[valdBild];
});

foregaendeKnapp.addEventListener("click", function(){
    valdBild -= 1;

    if(valdBild < 0){
        valdBild = bilder.length -1;
    }

    hamtaBild.src = bilder[valdBild];
});


//Skapa projektkort.
const visaProjekt = (projekt) => {
    const kort = document.createElement("div"); //skapart en behållare/container
    kort.classList.add("projektkort");

    const titel = document.createElement("h3"); //Skapar ett h3 element
    titel.textContent = projekt.titel;

    const kund = document.createElement("p");
    kund.textContent = projekt.kund;

    const beskrivning = document.createElement("p");
    beskrivning.textContent = projekt.beskrivning;


    kort.appendChild(titel);
    kort.appendChild(kund);
    kort.appendChild(beskrivning);

    document.getElementById("projektLista").appendChild(kort);

};



axios.get("kadde-projekt.json").then((response) => {
    const projekt = response.data;

    projekt.forEach(ettProjekt => {
        visaProjekt(ettProjekt);
    });
});