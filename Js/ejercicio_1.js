// 1. Lista de asistencia: Cree un arreglo con los nombres de cinco aprendices. Agregue
// un nuevo nombre al final y elimine el primero. Finalmente, muestre la cantidad total
// de nombres registrados.


let aprendices = ["Jhonny", "David", "Laura", "Rubiela", "Marlen"];

//mostrar aprendices del arreglo inicial
console.log("listado inicial de aprendices: ", aprendices);

//agregar un aprendiz al final
aprendices.push("Abby");

//eliminar el primer aprendiz 
aprendices.shift();

console.log("Listado final de aprendices y cantidad total de nombres: ", aprendices.length);