import * as readline from "readline";

function convertirBase(numero: number, base: number): string {
    if (numero === 0) return "0";
    let negativo = numero < 0;
    if (negativo) numero = -numero;

    let digitos: number[] = [];
    while (numero > 0) {
        digitos.push(numero % base);
        numero = Math.floor(numero / base);
    }

    let resultado = negativo ? "-" : "";
    for (let i = digitos.length - 1; i >= 0; i--) {
        let d = digitos[i];
        if (d >= 10) {
            resultado += String.fromCharCode("A".charCodeAt(0) + (d - 10));
        } else {
            resultado += d.toString();
        }
    }
    return resultado;
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ingrese un número en base 10: ", (input) => {
    const numero = parseInt(input.trim());

    if (isNaN(numero)) {
        console.log("⚠️ Error: Debes ingresar un número válido.");
    } else {
        console.log("Binario     :", convertirBase(numero, 2));
        console.log("Octal       :", convertirBase(numero, 8));
        console.log("Hexadecimal :", convertirBase(numero, 16));
    }

    rl.close();
});
