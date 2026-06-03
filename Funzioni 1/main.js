function giocaADadi() {
    
    let numeroTiri = Number(prompt("Quanti tiri di dado volete fare a testa?"));

    if (numeroTiri <= 0 || isNaN(numeroTiri)) {
        console.log("Inserisci un numero di tiri valido!");
        return;
    }

    let punteggioGiocatore1 = 0;
    let punteggioGiocatore2 = 0;

    console.log(`INIZIA LA PARTITA (${numeroTiri} TIRI)`);

    for (let i = 1; i <= numeroTiri; i++) {
        

        let lancio1 = Math.floor(Math.random() * 6) + 1;
        punteggioGiocatore1 += lancio1; 

        let lancio2 = Math.floor(Math.random() * 6) + 1;
        punteggioGiocatore2 += lancio2;
    }

    console.log(`Punteggio totale Giocatore 1: ${punteggioGiocatore1}`);
    console.log(`Punteggio totale Giocatore 2: ${punteggioGiocatore2}`);

    if (punteggioGiocatore1 > punteggioGiocatore2) {
        console.log("🏆 Ha vinto il Giocatore 1!");
    } else if (punteggioGiocatore2 > punteggioGiocatore1) {
        console.log("🏆 Ha vinto il Giocatore 2!");
    } else {
        console.log("🤝 Incredibile, è un pareggio!");
    }
}

giocaADadi();
