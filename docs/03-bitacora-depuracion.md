# 03 - Bitacora de depuracion

Completa esta tabla durante el desarrollo. Debes registrar minimo 8 hallazgos.

| No. | Error encontrado | Tipo de error | Archivo y linea aproximada | Como lo detecte | Solucion aplicada | Prueba realizada | Resultado |
|---:|---|---|---|---|---|---|---|
| 1 | ID incorrecto en `getElementById("btnEjemplo")` (no existía) | Referencia | `js/app.js` inicio | Consola/inspección del HTML | Cambié a `btnEjemplos` para coincidir con el `id` en HTML | Clic en botón cargar casos de prueba | Botón carga casos correctamente |
| 2 | Identificador de panel de mensajes errado: `panelMensaje` | Referencia | `js/app.js` inicio | Comparación con `index.html` | Usé `panelMensajes` (coincide con HTML) | Mensajes se muestran en el panel correcto |
| 3 | Listener de formulario llamando la función en vez de pasarla (`submit`, `validarRegistro()` ) | Error de flujo / evento | `js/app.js` línea donde se añade el eventListener | Consola: la función se ejecutaba al cargar | Pasé la referencia `validarRegistro` y añadí `evento.preventDefault()` dentro | El formulario ya no recarga y valida correctamente |
| 4 | Lectura de campos con IDs incorrectos o sin conversión de tipo (`email` vs `correo`, valores numéricos como texto) | Referencia/Tipo | `js/app.js` dentro de `validarRegistro` | Errores en consola y resultados inesperados en cálculos | Usé `document.getElementById("correo")`; convertí `edad`, `nota`, `asistencia` a Number/parseFloat | Condiciones y cálculos funcionan correctamente |
| 5 | Paréntesis faltante en condición `if (nombre.length < 3 {` | Sintaxis | `js/app.js` en validación de nombre | Error de sintaxis en consola al cargar JS | Corregí el paréntesis de cierre: `if (nombre.length < 3)` | Archivo se carga sin errores de sintaxis |
| 6 | Validación de correo con `&&` que permitía formatos inválidos | Lógica | `js/app.js` validación correo | Pruebas manuales con correos inválidos | Cambié a `if (!correo.includes("@") || !correo.includes("."))` | Correos inválidos son rechazados |
| 7 | Comparación de edad invertida (`if (edad >= 12)` mostraba error) | Lógica | `js/app.js` validación edad | Pruebas manuales | Cambié a `if (isNaN(edad) || edad < 12)` | Jóvenes menores de 12 son rechazados correctamente |
| 8 | Rango de nota comprobado con `if (nota < 0 && nota > 5)` imposible | Lógica | `js/app.js` validación nota | Pruebas con notas fuera de rango | Cambié a `if (isNaN(nota) || nota < 0 || nota > 5)` | Notas inválidas son rechazadas |
| 9 | Asignación en vez de comparación: `if (estado = "No aprobado")` | Sintaxis/Lógica | `js/app.js` en `obtenerRecomendacion` | Resultado incorrecto en recomendaciones | Cambié a `if (estado === "No aprobado")` | Recomendaciones reflejan correctamente el estado |
| 10 | Bucle de renderizado con `i <= registros.length` causaba `undefined` | Lógica | `js/app.js` en `renderizarTabla` | Error al leer propiedades de `undefined` | Cambié a `for (let i = 0; i < registros.length; i++)` | Tabla renderiza solo registros existentes |

## Preguntas de cierre

1. Cual fue el error mas dificil de encontrar y por que?

Respuesta:

Respuesta: El error más difícil fue la asignación accidental en `if (estado = "No aprobado")` porque no siempre provoca un error en consola; cambiaba la lógica silenciosamente y fue necesario revisar la función completa de recomendaciones para detectarlo.


2. Que herramienta te ayudo mas: consola, `console.log()`, lectura del codigo o pruebas manuales?

Respuesta:

Respuesta: La consola del navegador combinada con lectura cuidadosa del código. `console.log()` ayudó a inspeccionar valores (tipos y contenidos) durante las pruebas.


3. Que aprendiste sobre control de flujos?

Respuesta:

Respuesta: Que las condiciones deben evaluarse con tipos adecuados (convertir strings a números) y que pequeñas inversiones lógicas o errores en operadores (`&&` vs `||`) cambian totalmente el flujo y los resultados.


4. Que buena practica aplicarias en tus proximos proyectos?

Respuesta:

Respuesta: Validar y convertir tipos inmediatamente al leer entradas, usar `===` para comparaciones estrictas, escribir pruebas o casos de ejemplo y documentar cada corrección en una bitácora.
