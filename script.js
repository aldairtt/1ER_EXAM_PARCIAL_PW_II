let n1 = parseFloat(prompt("Ingrese nota 1"));
let n2 = parseFloat(prompt("Ingrese nota 2"));
let n3 = parseFloat(prompt("Ingrese nota 3"));
let n4 = parseFloat(prompt("Ingrese nota 4"));
let n5 = parseFloat(prompt("Ingrese nota 5"));

let promedio = (n1 + n2 + n3 + n4 + n5) / 5;

let estado;

if(promedio >= 18){
    estado = "Excelente";
}
else if(promedio >= 14){
    estado = "Bueno";
}
else if(promedio >= 11){
    estado = "Regular";
}
else{
    estado = "Malo";
}

alert("Promedio: " + promedio + "\nEstado: " + estado);