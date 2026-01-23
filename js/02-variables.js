//funciones predefinidas

console.log("hola soy una funcion")

// captura un valor proporcionado por el usuario

let numero1 = Number(prompt('Dame un numero'))
let numero2 = Number(prompt('Dame otro numero', 0))

console.log(numero1)

let suma = numero1 + numero2
let resta = numero1 - numero2
let multiplicacion = numero1 * numero2
let dividir = numero1 / numero2

console.log(`La suma de ${numero1} + ${numero2} es: ${suma}`)
console.log(`La resta de ${numero1} - ${numero2} es: ${resta}`)
console.log(`La multiplicacion de ${numero1} * ${numero2} es: ${multiplicacion}`)
console.log(`La division de ${numero1} / ${numero2} es: ${dividir}`)