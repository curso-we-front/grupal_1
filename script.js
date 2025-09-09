// script.js

// === Funciones que deben completar los alumnos ===

// Reto 1: Par o impar
function retoParImpar(n) {

  if(n%2 === 0){
    return 'Par'
  }

  return "Impar";
  
}

// Reto 2: Contar hasta N
function retoContarHastaN(n) {
  // Usa un bucle for para contar del 1 a n y devuelve los números separados por comas.

  let resultado = "";

  for(let i = 1; i <= n; i++){

    resultado += `${i}, `;   
    
  }

  return resultado;
  
}

// Reto 3: Tabla de multiplicar
function retoTablaMultiplicar(n) {
  // Devuelve un string con la tabla del número hasta 10.
  // Ejemplo de una línea: "3 x 1 = 3"

  let resultado = "";

  for(let i = 0; i <= 10; i++){
    
    resultado += `${n} x ${i} = ${n*i} \n`
  }
  
  return resultado;
}

// Reto 4: Contar vocales
function retoContarVocales(texto) {
  // Recorre el string y cuenta cuántas vocales (a, e, i, o, u) contiene.

  let contador = 0;

  for(let i = 0; i < texto.length; i++){

    if(texto[i] === 'a' || texto[i] === 'e' || texto[i] === 'i' || texto[i] === 'o' || texto[i] === 'u'){
      contador++;
    }

  }

  return contador;
}


// Reto 5: Calculadora simple
function retoCalculadora(number1, number2, operation) {  
  // Usa funciones internas para sumar, restar, multiplicar y dividir.
  
  if(operation.toLowerCase() === "suma"){
    
    return `${number1} + ${number2} = ${number1 + number2} `;
    
  }else if(operation.toLowerCase() === "restar"){
    
    return `${number1} - ${number2} = ${number1 - number2} `;
    
  }else if(operation.toLowerCase() === "multiplicar"){
    
    return `${number1} x ${number2} = ${number1 * number2} `;
    
  }else if(operation.toLowerCase() === "dividir"){
    
    return `${number1} / ${number2} = ${number1 / number2} `;
  }
  
}


