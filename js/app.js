let solicitudes = [];

let tarifas = {
  E01: 30000,
  E02: 35000,
  E03: 25000,
  E04: 40000,
  E05: 60000 
};

let nombresTipos = {
    E01: "Computador de escritorio",
    E02: "Computador portátil",
    E03: "Impresora",
    E04: "Equipo de red",
    E05: "Servidor"

}


let formulario = document.getElementById("formulario");
let tabla = document.getElementById("tablaSolicitudes");



function registrarSolicitud(evento) {

evento.preventDefault();

let codigo = document.getElementById("codigo").value.trim().toUpperCase();
let nombre = document.getElementById("nombre").value.trim();
let tipo = document.getElementById("tipo").value;
let horas = Number(document.getElementById("horas").value);
let nivel = Number(document.getElementById("nivel").value);


if (codigo === "" || nombre === "" || tipo === "") {
alert("Todos los campos son obligatorios.");
return;
}


let repetido = solicitudes.find(function(s) {
return s.codigo === codigo;
});

if (repetido) {
alert("Este código ya está registrado.");
return;
}


if (!Number.isInteger(horas) || horas <= 0) {
alert("Las horas deben ser un número entero mayor que cero.");
return;
}


if (!Number.isInteger(nivel) || nivel < 1 || nivel > 5) {
alert("El nivel debe estar entre 1 y 5.");
return;
}


let prioridad;

if (nivel <= 2) {
prioridad = "Baja";
} else if (nivel === 3) {
prioridad = "Media";
} else {
prioridad = "Alta";
}


let costoBase = horas * tarifas[tipo];
let costoFinal = costoBase;

if (prioridad === "Alta") {
costoFinal = costoBase * 1.15;
}

let solicitud = {
codigo: codigo,
nombre: nombre,
tipo: nombresTipos[tipo],
horas: horas,
nivel: nivel,
prioridad: prioridad,
costo: costoFinal
};


solicitudes.push(solicitud);

alert("Solicitud registrada correctamente.");

formulario.reset();

actualizarPagina();
}



function mostrarSolicitudes(lista) {

tabla.innerHTML = "";

for (let i = 0; i < lista.length; i++) {

let solicitud = lista[i];

tabla.innerHTML += `
<tr>
<td>${solicitud.codigo}</td>
<td>${solicitud.nombre}</td>
<td>${solicitud.tipo}</td>
<td>${solicitud.horas}</td>
<td>${solicitud.prioridad}</td>
<td>${formatearDinero(solicitud.costo)}</td>
</tr>
`;
}
}



function mostrarEquipos() {

let equipos = solicitudes.map(function(s) {
return s.nombre;
});

if (equipos.length === 0) {
document.getElementById("listaEquipos").textContent =
"No hay equipos registrados.";
} else {
document.getElementById("listaEquipos").textContent =
equipos.join(", ");
}
}


function calcularResumen() {

let total = 0;
let altas = 0;
let horas = 0;
let costo = 0;

for (let i = 0; i < solicitudes.length; i++) {

total++;

if (solicitudes[i].prioridad === "Alta") {
altas++;
}

horas += solicitudes[i].horas;
costo += solicitudes[i].costo;
}

document.getElementById("totalSolicitudes").textContent = total;
document.getElementById("totalAltas").textContent = altas;
document.getElementById("totalHoras").textContent = horas;
document.getElementById("totalCosto").textContent =
formatearDinero(costo);
}



function filtrarSolicitudes() {

let prioridad = document.getElementById("filtro").value;

if (prioridad === "Todas") {
mostrarSolicitudes(solicitudes);
} else {

let resultado = solicitudes.filter(function(s) {
return s.prioridad === prioridad;
});

mostrarSolicitudes(resultado);
}
}



function buscarSolicitud() {

let codigo = document.getElementById("buscarCodigo").value.trim().toUpperCase();

let resultado = solicitudes.find(function(s) {
return s.codigo === codigo;
});

let mensaje = document.getElementById("mensajeBusqueda");

if (codigo === "") {
mensaje.textContent = "Escribe un código para buscar.";
} else if (resultado) {

mensaje.textContent =
"Código: " + resultado.codigo +
" | Equipo: " + resultado.nombre +
" | Tipo: " + resultado.tipo +
" | Horas: " + resultado.horas +
" | Nivel: " + resultado.nivel +
" | Prioridad: " + resultado.prioridad +
" | Costo: " + formatearDinero(resultado.costo);

} else {
mensaje.textContent = "No se encontró ninguna solicitud.";
}
}



function actualizarPagina() {

mostrarSolicitudes(solicitudes);
mostrarEquipos();
calcularResumen();
}



function formatearDinero(valor) {

return "$" + valor.toLocaleString("es-CO");
}



formulario.addEventListener("submit", registrarSolicitud);

document.getElementById("filtro").addEventListener("change", filtrarSolicitudes);

document.getElementById("buscar").addEventListener("click", buscarSolicitud);


document.getElementById("limpiar").addEventListener("click", function() {

solicitudes = [];

actualizarPagina();

document.getElementById("mensajeBusqueda").textContent = "";
document.getElementById("buscarCodigo").value = "";
document.getElementById("filtro").value = "Todas";

alert("Todos los registros fueron eliminados.");
});


actualizarPagina();
