"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function obtenerDatosUsuario(id) {
    return {
        nombre: "Roberto Salazar",
        edad: 30
    };
}
let usuario = obtenerDatosUsuario(1);
console.log(usuario.nombre); // Output: Roberto Salazar
