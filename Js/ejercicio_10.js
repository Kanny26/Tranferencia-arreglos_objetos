// 10.Clasificación por tipo de estructura: Observe las siguientes situaciones y decida si
// debe usar arreglo u objeto. Justifique con una frase, luego codifique su respuesta
// con un ejemplo.
// a. Lista de colores favoritos.
// b. Información completa de un estudiante.
// c. Precios de diferentes camisetas.
// d. Descripción de un computador portátil.


//un listado de colores, no tiene sino una sola caracteristica que es el mismo color 
let colores = ["Lila", "Azul", "Aguamarina"];
console.log(colores)


//la informacion de un estudiante requiere un campo y el respectivo valor del mismo
let estudiantes = {
    nombre: "Laura",
    edad: 34,
    nacimiento: 10/11/2025,
    ciudad: "Pereira",
    carrera: "CEO de marketing",
};

console.log(estudiantes)

//como son distintas camisas tiene distintos precios pero comparten la misma caracteristica que son camisas
let camisas = [25000, 35000, 45000];

console.log(camisas)

//el portatil tiene distintas caracteristicas que requieren una especificacion 

let computador = {
    marca: "Acer", 
    Ram: 16,
    procesador: "intel core i7",
    almacenamiento: "SSD"
}

console.log(computador)


