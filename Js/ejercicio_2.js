// 2. Inventario de frutas: Dado el arreglo ["Manzana", "Pera", "Uva"], agregue “Banano”
// al inicio, retire el último elemento y muestre el arreglo final. Luego recórralo
// utilizando for...of.

//arreglo inicial
let frutas = ["Manzana", "Pera", "Uva"];

console.log("arreglo inicial" , frutas);

//agregar al inicio un elemento 
frutas.unshift("banano");

//eliminar el ultimo elemento
frutas.pop();

//mostrar arreglo final 
console.log("Arreglo final" , frutas)

//recorrer el arreglo con un for of
for (const fruta of frutas) {
    console.log(fruta)
}