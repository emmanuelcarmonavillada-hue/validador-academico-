/*
  SEMANA 11 - EVALUACION PRACTICA
  Archivo corregido para el validador academico comunitario.
*/

const form = document.getElementById("formRegistro");
const btnLimpiar = document.getElementById("btnLimpiar");
const btnEjemplos = document.getElementById("btnEjemplos");
const panelMensajes = document.getElementById("panelMensajes");
const tablaRegistros = document.getElementById("tablaRegistros");
const resumen = document.getElementById("resumen");

const registros = [];

const casosPorDefecto = [
  {
    nombre: "Ana Torres",
    correo: "ana.torres@colegio.edu",
    edad: 15,
    nota: 4.2,
    asistencia: 92,
    proyecto: "Feria digital rural",
    linea: "web"
  },
  {
    nombre: "Luis Mejia",
    correo: "luis.mejia@colegio.edu",
    edad: 13,
    nota: 3.2,
    asistencia: 68,
    proyecto: "Registro de cultivos",
    linea: "datos"
  },
  {
    nombre: "Sara Rios",
    correo: "sara.rios@colegio.edu",
    edad: 16,
    nota: 2.8,
    asistencia: 54,
    proyecto: "Formulario de asistencia",
    linea: "formulario"
  }
];

form.addEventListener("submit", validarRegistro);
btnLimpiar.addEventListener("click", limpiarFormulario);
btnEjemplos.addEventListener("click", cargarCasosPrueba);

actualizarResumen();
renderizarTabla();

function validarRegistro(evento) {
  evento.preventDefault();

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const edad = Number(document.getElementById("edad").value);
  const nota = Number(document.getElementById("nota").value);
  const asistencia = Number(document.getElementById("asistencia").value);
  const proyecto = document.getElementById("proyecto").value.trim();
  const linea = document.getElementById("linea").value;

  if (nombre.length < 3) {
    mostrarMensaje("El nombre debe tener minimo 3 caracteres.", "error");
    return;
  }

  if (!esCorreoValido(correo)) {
    mostrarMensaje("El correo debe tener un formato valido.", "error");
    return;
  }

  if (Number.isNaN(edad) || edad < 12 || edad > 120) {
    mostrarMensaje("La edad debe estar entre 12 y 120 anos.", "error");
    return;
  }

  if (Number.isNaN(nota) || nota < 0 || nota > 5) {
    mostrarMensaje("La nota debe estar entre 0.0 y 5.0.", "error");
    return;
  }

  if (Number.isNaN(asistencia) || asistencia < 0 || asistencia > 100) {
    mostrarMensaje("La asistencia debe estar entre 0 y 100.", "error");
    return;
  }

  if (!proyecto || linea === "") {
    mostrarMensaje("Debes registrar el proyecto y seleccionar una linea.", "error");
    return;
  }

  const estado = calcularEstado(nota, asistencia);
  const recomendacion = obtenerRecomendacion(estado, edad, linea);

  registros.push({
    nombre,
    correo,
    edad,
    nota,
    asistencia,
    proyecto,
    linea,
    estado,
    recomendacion
  });

  renderizarTabla();
  actualizarResumen();
  mostrarMensaje("Registro validado correctamente.", "success");
  form.reset();
}

function esCorreoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

function calcularEstado(nota, asistencia) {
  if (nota >= 3.5 && asistencia >= 70) {
    return "Aprobado";
  }

  if (nota >= 3.0 || asistencia >= 60) {
    return "Plan de mejora";
  }

  return "No aprobado";
}

function obtenerRecomendacion(estado, edad, linea) {
  let recomendacion = "";

  switch (linea) {
    case "web":
      recomendacion = "Fortalecer estructura HTML, estilos CSS y validaciones JS.";
      break;
    case "datos":
      recomendacion = "Revisar calidad de datos, entradas, salidas y consistencia.";
      break;
    case "automatizacion":
      recomendacion = "Documentar tareas repetitivas y validar resultados automatizados.";
      break;
    case "formulario":
      recomendacion = "Mejorar reglas de validacion y mensajes al usuario.";
      break;
    default:
      recomendacion = "Completar la informacion del proyecto.";
      break;
  }

  if (estado === "No aprobado") {
    recomendacion = "Requiere acompanamiento docente y nueva prueba funcional.";
  } else if (estado === "Plan de mejora") {
    recomendacion += " Se recomienda una nueva revision con el docente.";
  } else {
    recomendacion += " Mantener la calidad y documentar el proceso.";
  }

  if (edad < 14) {
    recomendacion += " Sugerencia: trabajar con apoyo de un companero tutor.";
  }

  return recomendacion;
}

function renderizarTabla() {
  tablaRegistros.innerHTML = "";

  if (registros.length === 0) {
    tablaRegistros.innerHTML =
      '<tr><td colspan="7" class="empty">Cuando el sistema funcione, los registros apareceran aqui.</td></tr>';
    return;
  }

  for (let i = 0; i < registros.length; i++) {
    const registro = registros[i];
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <td>${registro.nombre}<br><small>${registro.correo}</small></td>
      <td>${registro.edad}</td>
      <td>${registro.nota.toFixed(1)}</td>
      <td>${registro.asistencia.toFixed(0)}%</td>
      <td>${formatearLinea(registro.linea)}</td>
      <td><span class="estado ${claseEstado(registro.estado)}">${registro.estado}</span></td>
      <td>${registro.recomendacion}</td>
    `;

    tablaRegistros.appendChild(fila);
  }
}

function actualizarResumen() {
  const aprobados = registros.filter((registro) => registro.estado === "Aprobado").length;
  const mejora = registros.filter((registro) => registro.estado === "Plan de mejora").length;
  const noAprobados = registros.filter((registro) => registro.estado === "No aprobado").length;

  resumen.innerHTML = `
    <strong>Resumen:</strong>
    <span>Total: ${registros.length} |
    Aprobados: ${aprobados} |
    Plan de mejora: ${mejora} |
    No aprobados: ${noAprobados}</span>
  `;
}

function formatearLinea(linea) {
  const etiquetas = {
    web: "Pagina web comunitaria",
    datos: "Registro y manejo de datos",
    automatizacion: "Automatizacion de tareas",
    formulario: "Formularios y validaciones"
  };

  return etiquetas[linea] || "Sin linea";
}

function claseEstado(estado) {
  if (estado === "Aprobado") return "aprobado";
  if (estado === "Plan de mejora") return "plan";
  return "no-aprobado";
}

function mostrarMensaje(texto, tipo) {
  panelMensajes.textContent = texto;
  panelMensajes.classList.remove("oculto", "error", "success", "warning");
  panelMensajes.classList.add(tipo);
}

function ocultarMensaje() {
  panelMensajes.textContent = "";
  panelMensajes.classList.add("oculto");
  panelMensajes.classList.remove("error", "success", "warning");
}

function limpiarFormulario() {
  form.reset();
  ocultarMensaje();
}

async function cargarCasosPrueba() {
  try {
    const respuesta = await fetch("data/casos-prueba.json");

    if (!respuesta.ok) {
      throw new Error("No fue posible leer el archivo de casos de prueba.");
    }

    const casos = await respuesta.json();
    registrarCasos(casos);
    mostrarMensaje("Casos de prueba cargados correctamente.", "success");
  } catch (error) {
    registrarCasos(casosPorDefecto);
    mostrarMensaje(
      "Se cargaron los casos de prueba internos porque no fue posible leer el archivo JSON.",
      "warning"
    );
    console.error(error);
  }
}

function registrarCasos(casos) {
  for (let i = 0; i < casos.length; i++) {
    const caso = casos[i];
    const estado = calcularEstado(Number(caso.nota), Number(caso.asistencia));

    registros.push({
      nombre: String(caso.nombre || "").trim(),
      correo: String(caso.correo || "").trim(),
      edad: Number(caso.edad),
      nota: Number(caso.nota),
      asistencia: Number(caso.asistencia),
      proyecto: String(caso.proyecto || "").trim(),
      linea: String(caso.linea || "").trim(),
      estado,
      recomendacion: obtenerRecomendacion(
        estado,
        Number(caso.edad),
        String(caso.linea || "").trim()
      )
    });
  }

  renderizarTabla();
  actualizarResumen();
}
