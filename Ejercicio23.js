"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Motor {
    encender() {
        console.log("Motor encendido.");
    }
    apagar() {
        console.log("Motor apagado.");
    }
}
class Coche {
    constructor(marca) {
        this.marca = marca;
        this.motor = new Motor();
    }
    arrancar() {
        console.log(`${this.marca} arrancando...`);
        this.motor.encender();
    }
    detener() {
        console.log(`${this.marca} deteniéndose...`);
        this.motor.apagar();
    }
}
const miCoche = new Coche("Honda");
miCoche.arrancar();
// Output: Honda arrancando...
// Output: Motor encendido.
miCoche.detener();
// Output: Honda deteniéndose...
// Output: Motor apagado.
