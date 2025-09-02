// L’utente sceglie pari o dispari e inserisce un numero da 1 a 5.
// Generiamo un numero random (sempre da 1 a 5) per il computer (usando una funzione).
// Sommiamo i due numeri
// Stabiliamo se la somma dei due numeri è pari o dispari (usando una funzione)
// Dichiariamo chi ha vinto.



// input pari o dispari
const sceltaUtente = prompt("Scegli: pari o dispari");
console.log("Hai scelto: " + sceltaUtente);

// condizione per verificare che l'utente abbia inserito l'input giusto
if (sceltaUtente !== "pari" && sceltaUtente !== "dispari") {
    console.log("Hai sbagliato ad inserire, aggiorna la pagina");
} else {
    // input numero da 1 a 5
    const numeroUtente = parseInt(prompt("Inserisci un numero da 1 a 5"));
    console.log("Numero Utente: " + numeroUtente);

// condizione per verificare che l'utente abbia inserito il numero giusto
    if (numeroUtente < 1 || numeroUtente > 5) {
        console.log("Hai sbagliato ad inserire il numero, aggiorna la pagina");
    } else {
        // funzione per generare un numero random per il computer
        function generaNumeroRandom(min, max) {
            return Math.floor(Math.random() * (max - min + 1)) + min;
        }

        const numeroComputer = generaNumeroRandom(1,5);
        console.log("Numero computer: " + numeroComputer);

        // somma dei numeri
        let somma = numeroUtente + numeroComputer;
        console.log("Somma: " + somma);

        //funzione per stabilire se è pari o dispari
        function pari(somma) {
            return somma % 2 === 0;
        }

        // condizione per stampare il vincitore
        if ((pari(somma) && sceltaUtente === "pari") || (!pari(somma) && sceltaUtente === "dispari")) {
            console.log("Hai vinto");
        } else {
            console.log("Ha vinto il computer");
        }

    }
}