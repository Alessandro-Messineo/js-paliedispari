// Chiedere all’utente di inserire una parola
// Creare una funzione per capire se la parola inserita è palindroma



// input
let parola = prompt("Inserisci una parola:");
// funzione per verificare se una parola è palindroma
function palindromo(parola) {
  // inverte la parola
  let parolaInvertita = parola.split('').reverse().join('');
  // confronta la parola originale con quella invertita
  return parolaInvertita === parola;
}

// condizione per stampare il risultato
if (palindromo(parola)) {
  console.log("La parola " + parola + " è palindroma.");
} else {
  console.log("La parola " + parola + " non è palindroma.");
}
