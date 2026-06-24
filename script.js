// script.js

// === Funciones que deben completar los alumnos ===

// Reto 1: Par o impar
function retoParImpar(n) {
  if (n % 2 === 0) {
    return "Es par";
  }else {
    return 'Es impar'
  };
}

// Reto 2: Contar hasta N
//function retoContarHastaN(n) {
  // Usa un bucle for para contar del 1 a n y devuelve los números separados por comas.
  //for(let i = 0; i <= n; i++){
    //console.log(i)
  //}
//}

function retoContarHastaN(n) {
  // Usa un bucle for para contar del 1 a n y devuelve los números separados por comas.
  let suma = ""

  for(let i = 0; i <= n; i++){
    suma += i + ","
  }

  return suma
}

//retoContarHastaN(10)

// Reto 3: Tabla de multiplicar
  // Devuelve un string con la tabla del número hasta 10.
  // Ejemplo de una línea: "3 x 1 = 3"
function retoTablaMultiplicar(n) {
  //console.log(n)
  let resultado = ""

  for (let i = 0; i <= 10; i++) {
    //console.log(n +  ' x ' + i + ' = ' + i*n)
    resultado += n +  ' x ' + i + ' = ' + i*n + '\n'
  }

  return resultado;
}

//retoTablaMultiplicar(5)

// Reto 4: Contar vocales
// Recorre el string y cuenta cuántas vocales (a, e, i, o, u) contiene.
function retoContarVocales(texto, letra) {
  
  //console.log(texto)
  let contador = 0
  const array = texto.split('')
  for(let i = 0; i < array.length; i++ ){
    //console.log(array[i])
    if(array[i] === 'a') {
      contador = contador+1
    }

    if(array[i] === 'e') {
      contador = contador+1
    }

    if(array[i] === 'i') {
      contador = contador+1
    }

    if(array[i] === 'o') {
      contador = contador+1
    }

    if(array[i] === 'u') {
      contador = contador+1
    }
  }
  
  //console.log(contador)
  return contador;
}

//retoContarVocales('patata')

// Reto 5: Calculadora simple
function retoCalculadora(number1, number2, operation) {
  // Usa funciones internas para sumar, restar, multiplicar y dividir.
  //console.log(number1, number2, operation)
  
  if(operation === 'suma'){
    return number1 + number2
  }
  
  if(operation === 'resta'){
    return number1 - number2
  }
  
  if(operation === 'multiplicar'){
    return number1 * number2
  }
  
  if(operation === 'dividir'){
    return number1 / number2
  }
 
return "Operación no válida"

}

//retoCalculadora(5, 10, 'DIVIDE')

