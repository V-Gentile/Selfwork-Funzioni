function controllaPalindroma(testo) {

    let testoPulito = testo.replace(/\W/g, "").toLowerCase();

    let testoInvertito = testoPulito.split("").reverse().join("");

    return testoPulito === testoInvertito;
}

console.log(controllaPalindroma("i topi non avevano nipoti"));

console.log(controllaPalindroma("Anna"));

console.log(controllaPalindroma("JavaScript"));
