"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Producto {
    constructor(id, nombre, precio) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
    }
    actualizarPrecio(nuevoPrecio) {
        this.precio = nuevoPrecio;
        // this.id = 123; // Error: No se puede asignar a 'id' porque es de solo lectura
    }
}
const producto = new Producto(1, "Laptop", 1200);
console.log(producto.id); // Output: 1
producto.actualizarPrecio(1000);
console.log(producto.precio); // Output: 1000
