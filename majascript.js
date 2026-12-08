//Hitta div "projekt" och gör variabel
const majaProjekt = document.getElementById("projekt");
//Hämta maja.json och lägg i projekt
axios.get("maja.json").then(function (projekt) {
    //Lägg data i projektLista
        const projektLista = projekt.data;
        //Loopa igenom listan
        projektLista.forEach(function (item) {
            //Lägg till varje projekt i projekt-div
            majaProjekt.innerHTML += `<div class="projektkort">
                    <h3>${item.titel}</h3>
                    <p><strong>${item.kund}</strong> (${item.ar})</p>
                    <p>${item.beskrivning}</p>
                </div>`;
        });
    })
    .catch(function (fel) {
        console.error("Kunde inte hämta projekt:", fel);
    });

    //Lista med bilder
    const bilder = ["majabild1.jpeg", "majabild2.jpeg", "majabild3.jpeg"];
    //Håller koll på bildplats, börjar på index
    let nurvarandeBild = 0;
    //Hämta element
    const bildSpelare = document.getElementById("bildspelbild");
    const foregoendeBild = document.getElementById("bak");
    const nastaBild = document.getElementById("fram");
    //Sätt listans första bild till startbild
    bildSpelare.src = bilder[nurvarandeBild];

    //Klicka nästa
    nastaBild.addEventListener("click", function(){
        nurvarandeBild++;
        if(nurvarandeBild >= bilder.length){
            nurvarandeBild = 0;
        }
        bildSpelare.src = bilder[nurvarandeBild];
    });

    //Klicka föregående
    foregoendeBild.addEventListener("click", function(){
        nurvarandeBild--;
        if(nurvarandeBild < 0){
            nurvarandeBild = bilder.length - 1;
        }
        bildSpelare.src = bilder[nurvarandeBild];
    });