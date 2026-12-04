// SAMULIN TEKEMÄ JS



import { tarkistaSahkoposti } from "./validointi.js";



// estää lähetyksen jos sähköposti ei ole oikeassa muodossa.

const lomake = document.getElementById("kyselylomake")

lomake.addEventListener("submit", (event) => {

    if (!tarkistaSahkoposti(lomake)) {
        event.preventDefault();
    }

});