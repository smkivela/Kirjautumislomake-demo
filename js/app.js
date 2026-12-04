// SAMULIN TEKEMÄ JS



import { tarkistaSahkoposti } from "./validointi.js";
import { tallennaVastaukset } from "./storage.js";



// Tarkistaa sähköpostin ja tallentaa vastaukset, jos se on oikeassa muodossa.

const lomake = document.getElementById("kyselylomake");

lomake.addEventListener("submit", (event) => {

    event.preventDefault();

    if (!tarkistaSahkoposti(lomake)) {
        return;
    }

    tallennaVastaukset(lomake);
    alert("Ilmoittautuminen tallennettu!");
    lomake.reset();

});
