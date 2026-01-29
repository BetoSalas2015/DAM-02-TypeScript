abstract class FiguraGeometrica {
    abstract calcularArea(): number;

    mostrarArea(): void {
        console.log(`El área es: ${this.calcularArea()}`);
    }
}

class Rectangulo extends FiguraGeometrica {
    constructor(private ancho: number, private alto: number) {
        super();
    }

    calcularArea(): number {
        return this.ancho * this.alto;
    }
}

class Circulo extends FiguraGeometrica {
    constructor(private radio: number) {
        super();
    }

    calcularArea(): number {
        return Math.PI * this.radio ** 2;
    }
}

const rectangulo = new Rectangulo(10, 5);
rectangulo.mostrarArea(); // Output: El área es: 50

const circulo = new Circulo(7);
circulo.mostrarArea(); // Output: El área es: 153.93804002589985