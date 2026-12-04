// SAMULIN TEKEMÄ JS


// Tarkistaa, onko sähköpostiosoite oikeaa muotoa (tehtävänannon valmis funktio)

export function emailIsValid(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Tarkistaa lomakkeen sähköpostikentän. Palauttaa true, jos osoite on kunnossa.
// Muuten näyttää ilmoituksen, siirtää kursorin kenttään ja palauttaa false.
// Käyttö: if (!tarkistaSahkoposti(lomake)) { event.preventDefault(); }

export function tarkistaSahkoposti(lomake) {
    const sahkoposti = lomake.email.value;

    if (emailIsValid(sahkoposti)) {
        return true;
    } else {
        alert("Anna oikea sähköpostiosoitteesi");
        lomake.email.focus();
        return false;
    }
}
