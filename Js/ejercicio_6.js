// Describiendo un objeto personal: Cree un objeto que represente algo que lleve
// consigo todos los días (ej. audífonos, libreta, termo). Debe tener al menos cuatro
// propiedades. Recorra sus claves y valores usando un ciclo for...of sobre
// Object.entries().

//objeto con las carateristicas de un anillo
let accesororios = {
    tipo: "Anillos",
    material: "Mostacilla",
    año: 2025,
    diseño: "Minimalista"
}


//ciclo for of para recorrer cada clave con sus respectivo valor del objeto accesorios
for (const accesororio of Object.entries(accesororios)) {
    console.log(accesororio)
}