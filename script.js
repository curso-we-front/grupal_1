// script.js

// === Funciones que deben completar los alumnos ===

// Reto 1: Par o impar
function retoParImpar(number) {
  // if (number <= 0) {
  //   return "Este número no es divisible por 2.";
  // } else {
  if (number % 2 == 0) {
    return "Es par.";
  }
  return "Es impar.";
}
// }

// Reto 2: Contar hasta N
function retoContarHastaN(n) {
  // Usa un bucle for para contar del 1 a n y devuelve los números separados por comas.
  let contador = "";
  for (let i = 0; i <= n; i++) {
    contador += i + ",";
  }

  return contador;
}

// Reto 3: Tabla de multiplicar
function retoTablaMultiplicar(number) {
  // Devuelve un string con la tabla del número hasta 10.
  // Ejemplo de una línea: "3 x 1 = 3"

  let resultado = "";
  for (let i = 0; i <= 10; i++) {
    resultado += (number + " x " + i + " = " + number * i + "\n");
  }

  return resultado;
}

// Reto 4: Contar vocales
function retoContarVocales(texto) {
  // Recorre el string y cuenta cuántas vocales (a, e, i, o, u) contiene.
  const vocales = ["a", "e", "i", "o", "u"];
  let contador = 0;
  for (let i = 0; i < texto.length; i++) {
    if (vocales.includes(texto[i])) {
      contador++;
    }

  }
  return contador;
}

// Reto 5: Calculadora simple
function retoCalculadora(number1, number2, operation) {
  // Usa funciones internas para sumar, restar, multiplicar y dividir.
  if (operation === "suma") {
    return number1 + number2;
  }

  if (operation === "resta") {
    return number1 - number2;
  }

  if (operation === "multiplicar") {
    return number1 * number2;
  }

  if (operation === "dividir") {
    return number1 / number2;
  }

}
