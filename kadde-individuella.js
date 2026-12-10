const foregaendeKnapp = document.getElementById("foregaende");
const nastaKnapp = document.getElementById("nasta");
const hamtaBild = document.getElementById("bild");

const bilder = ["jonas01.png", "jonas02.png", "jonas03.png", "jonas04.png"];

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




const sokProjekt = document.getElementById("sokProjekt");
const sorteraProjekt = document.getElementById("sorteraProjekt");

let allaProjekt = [];

// Filtrerar och sorterar projekten.
const uppdateraProjekt = () => {
    const sokText = sokProjekt.value.toLowerCase();

    const filterProjekt = allaProjekt.filter(ettProjekt => {
        return ettProjekt.titel.toLowerCase().includes(sokText);
    });

    if (sorteraProjekt.value === "az") {
        filterProjekt.sort((a, b) => a.titel.localeCompare(b.titel, "sv"));
    }

    if (sorteraProjekt.value === "za") {
        filterProjekt.sort((a, b) => b.titel.localeCompare(a.titel, "sv"));
    }

    document.getElementById("projektLista").innerHTML = "";

    filterProjekt.forEach(ettProjekt => {
        visaProjekt(ettProjekt);
    });
};

// Hämtar projekten från JSON.
axios.get("kadde-projekt.json").then((response) => {
    allaProjekt = response.data;
    uppdateraProjekt();
});

// Uppdaterar projekten i realtid.
sokProjekt.addEventListener("input", () => {
    uppdateraProjekt();
});

sorteraProjekt.addEventListener("change", () => {
    uppdateraProjekt();
});




//Knapp funktion för att förstora första bilden.
const bildPaJonas = document.getElementById("bildPaJonas");
const forstoraKnapp = document.getElementById("forstoraKnapp");

forstoraKnapp.addEventListener("click", () =>{
    bildPaJonas.classList.toggle("forstorad");
});



