// Definir un tipo de función
type OperacionMatematica = (a: number, b: number) => number;

// Asignar funciones que cumplan con el tipo
let sumar: OperacionMatematica = (a, b) => a + b;
let restar: OperacionMatematica = (a, b) => a - b;

console.log(sumar(10, 5)); // Output: 15
console.log(restar(10, 5)); // Output: 5