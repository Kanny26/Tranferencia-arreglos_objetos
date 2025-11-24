// Lista de tareas: Cree un arreglo vacío llamado tareas. Agregue tres actividades
// utilizando push(). Luego elimine la última utilizando pop(). Muestre el resultado.

//arreglo de tareas vacio
let tareas = [];

//se agregaron 3 nuevas tareas al arreglo
tareas.push("Ejercicios", "Repaso", "Adelantar")

console.log("tienes estas tareas: ", tareas);

//se elimina la ultima tarea
tareas.pop()

console.log("Listado final de tareas: ", tareas)