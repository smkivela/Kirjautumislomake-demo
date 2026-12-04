// VIOLETAN TEKEMÄ JS

// Samulin muutos: kuuntelija poistettu ja tallennus muutettu exportatuksi funktioksi,
// jotta app.js voi tallentaa vastaukset vasta, kun sähköposti on tarkistettu.

export function tallennaVastaukset(form) {
  const answers = {
    nimi: form.elements.nimi.value,
    email: form.elements.email.value,
    ika: form.elements.ika.value,
    rooli: form.elements.rooli.value,
    nopeus: form.elements.nopeus.value,
    varusteet: Array.from(
      form.querySelectorAll('input[name="varusteet"]:checked')
    ).map((checkbox) => checkbox.value),
    kommentit: form.elements.kommentit.value,
    tallennettu: new Date().toISOString()
  };

  const savedAnswers = JSON.parse(
    localStorage.getItem("kurssivastaukset") || "[]"
  );

  savedAnswers.push(answers);
  localStorage.setItem("kurssivastaukset", JSON.stringify(savedAnswers));
}
