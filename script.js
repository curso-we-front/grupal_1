// script.js

// === Funciones que deben completar los alumnos ===

// Reto 1: Par o impar
function retoParImpar(n) {
if (n % 2 === 0) {
    return 'Par';
  } else {
    return 'Impar';
  }
}


// Reto 2: Contar hasta N
function retoContarHastaN(n) {
  let suma  = ""
  for (let i = 0; i < n; i++) {
   suma += i + "," 
  }
  // Usa un bucle for para contar del 1 a n y devuelve los números separados por comas.
  return suma;
}


// Reto 3: Tabla de multiplicar
 // Devuelve un string con la tabla del número hasta 10.
  // Ejemplo de una línea: "3 x 1 = 3"
function retoTablaMultiplicar(numero) {
  let resultado = "";
  for  (let i = 1; i <= 10; i++){
    resultado += `${numero} x ${i} = ${numero * i}\n`;
  }
 
  return resultado;
}

// Reto 4: Contar vocales
function retoContarVocales(texto) {
  
  let contador = 0;
  const vocales = "aeiouAEIOU";
  for (let i = 0; i < texto.length; i++) {
    if (vocales.includes(texto[i])) {
      contador++;
    }
  }
  return contador;

}

// Reto 5: Calculadora simple
function retoCalculadora(number1, number2, operation) {
  if (operation === 'suma') {
    return number1 + number2;
  }
  if (operation === 'resta') {
    return number1 - number2;
  }
  if (operation === 'dividir') {
    return number1 / number2;
  }
  if (operation === 'multiplicar') {
    return number1 * number2;
  }
  return 'Operación no válida';
}



