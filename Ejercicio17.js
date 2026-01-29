"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    hacerSonido() {
        console.log(`${this.nombre} hace un sonido.`);
    }
}
class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre); // Llama al constructor de la clase base
        this.raza = raza;
    }
    hacerSonido() {
        console.log(`${this.nombre} ladra: ¡Guau! ¡Guau!`);
    }
    mostrarInfo() {
        console.log(`${this.nombre} es un ${this.raza}.`);
    }
}
const miPerro = new Perro("Max", "Golden Retriever");
miPerro.hacerSonido(); // Output: Max ladra: ¡Guau! ¡Guau!
miPerro.mostrarInfo(); // Output: Max es un Golden Retriever.
