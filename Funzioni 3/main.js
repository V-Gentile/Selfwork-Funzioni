function contaCifre(numero) {
    if (numero > 9999) {
        console.log("Numero troppo grande");
        return;
    }

    let cifre = numero.toString().length;

    if (cifre === 1) {
        console.log(`${cifre} cifra`);
    } else {
        console.log(`${cifre} cifre`);
    }
}

contaCifre(5);
contaCifre(29);
contaCifre(120);
contaCifre(1218);
contaCifre(12980);