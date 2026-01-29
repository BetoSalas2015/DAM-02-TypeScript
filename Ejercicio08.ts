function obtenerDatosUsuario(id: number): { nombre: string, edad: number } {
    return {
        nombre: "Roberto Salazar",
        edad: 30
    };
}

let usuario = obtenerDatosUsuario(1);
console.log(usuario.nombre); // Output: Roberto Salazar