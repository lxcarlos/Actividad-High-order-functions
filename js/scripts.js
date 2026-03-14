
const estudiantes = [
  { nombre: "ana",    edad: 20, promedio: 9.2, activo: true  },
  { nombre: "luis",   edad: 17, promedio: 7.5, activo: false },
  { nombre: "maría",  edad: 22, promedio: 8.8, activo: true  },
  { nombre: "carlos", edad: 19, promedio: 6.3, activo: true  },
  { nombre: "sofía",  edad: 21, promedio: 9.5, activo: false },
];

// forEach recorre el arreglo y muestra el nombre y edad de cada estudiante, no retorna nada
const listaForEach = document.createElement("ul");
estudiantes.forEach(function(e) {
  const li = document.createElement("li");
  li.textContent = `${e.nombre} — Edad: ${e.edad}`;
  listaForEach.appendChild(li);
});
crearSeccion(
  "1 forEach Recorrer",
  "recorre cada elemento del arreglo, no retorna nada, solo ejecuta algo por cada elemento",
  listaForEach
);

// map recorre el arreglo y retorna uno nuevo solo con los nombres de cada estudiante
const nombres = estudiantes.map(function(e) {
  return e.nombre;
});
crearSeccion(
  "2 map Transformar",
  "transforma cada elemento y retorna un nuevo arreglo, aqui extraemos solo los nombres",
  crearResultado("Nombres: " + nombres.join(", "))
);

// filter revisa cada estudiante y retorna solo los que tienen 18 años o más
const mayores = estudiantes.filter(function(e) {
  return e.edad >= 18;
});
crearSeccion(
  "3 filter Filtrar",
  "filtra los elementos que cumplen una condicion aqui filtramos estudiantes mayores de edad, 18 años.",
  crearTabla(mayores, ["nombre", "edad", "promedio"])
);

// some revisa si al menos un estudiante tiene promedio menor a 7, retorna true o false
const hayReprobados = estudiantes.some(function(e) {
  return e.promedio < 7.0;
});
crearSeccion(
  "4 some Verificar",
  "Retorna true si AL MENOS UN elemento cumple la condicion aqui verificamos si hay estudiantes con promedio menor a 7",
  crearResultado("hay algun reprobado? " + (hayReprobados ? "Si" : "No"))
);

// sort ordena el arreglo de estudiantes de mayor a menor según su promedio
const porPromedio = [...estudiantes].sort(function(a, b) {
  return b.promedio - a.promedio;
});
crearSeccion(
  "5 sort Ordenar",
  "Ordena los elementos del arreglo, aqui ordenamos de mayor a menor promedio.",
  crearTabla(porPromedio, ["nombre", "edad", "promedio"])
);