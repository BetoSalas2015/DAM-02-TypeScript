"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Automovil {
    constructor(marca, modelo) {
        this.velocidad = 0;
        this.marca = marca;
        this.modelo = modelo;
    }
    acelerar() {
        this.velocidad += 10;
        console.log(`${this.marca} ${this.modelo} acelera. Velocidad: ${this.velocidad} km/h`);
    }
    frenar() {
        this.velocidad = Math.max(0, this.velocidad - 10);
        console.log(`${this.marca} ${this.modelo} frena. Velocidad: ${this.velocidad} km/h`);
    }
}
const miAuto = new Automovil("Toyota", "Corolla");
miAuto.acelerar(); // Output: Toyota Corolla acelera. Velocidad: 10 km/h
miAuto.acelerar(); // Output: Toyota Corolla acelera. Velocidad: 20 km/h
miAuto.frenar(); // Output: Toyota Corolla frena. Velocidad: 10 km/h
