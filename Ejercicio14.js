"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Persona {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    saludar() {
        console.log(`Hola, soy ${this.nombre} y tengo ${this.edad} años.`);
    }
}
const persona1 = new Persona("Roberto", 30);
persona1.saludar(); // Output: Hola, soy Roberto y tengo 30 años.
