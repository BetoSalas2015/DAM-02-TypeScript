"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class FiguraGeometrica {
    mostrarArea() {
        console.log(`El área es: ${this.calcularArea()}`);
    }
}
class Rectangulo extends FiguraGeometrica {
    constructor(ancho, alto) {
        super();
        this.ancho = ancho;
        this.alto = alto;
    }
    calcularArea() {
        return this.ancho * this.alto;
    }
}
class Circulo extends FiguraGeometrica {
    constructor(radio) {
        super();
        this.radio = radio;
    }
    calcularArea() {
        return Math.PI * this.radio ** 2;
    }
}
const rectangulo = new Rectangulo(10, 5);
rectangulo.mostrarArea(); // Output: El área es: 50
const circulo = new Circulo(7);
circulo.mostrarArea(); // Output: El área es: 153.93804002589985
