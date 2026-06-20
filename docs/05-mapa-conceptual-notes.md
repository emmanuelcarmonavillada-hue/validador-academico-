# 05 - Mapa conceptual / Notes

Debes construir tus notes o mapa conceptual sobre el tema de la semana.

Puedes hacerlo en este archivo Markdown o crear una imagen en otra herramienta y guardarla en la carpeta `evidencias/`.

## Tema central

**Errores frecuentes en JavaScript, depuracion sistematica y control de flujos**

## Estructura sugerida

Completa cada rama con definiciones, ejemplos y buenas practicas.

### 1. Errores frecuentes en JavaScript

- Error de sintaxis:
  - Definicion: ocurre cuando el navegador no puede interpretar una instruccion porque esta mal escrita.
  - Ejemplo: falta un parentesis o una llave en un `if`.
  - Como se corrige: revisar la linea indicada por la consola y corregir la estructura del codigo.

- Error de referencia:
  - Definicion: sucede cuando se usa un nombre que no existe o no coincide con el HTML.
  - Ejemplo: `document.getElementById("panelMensaje")` cuando el ID real es `panelMensajes`.
  - Como se corrige: comparar IDs, variables y nombres entre HTML y JavaScript.

- Error de tipo:
  - Definicion: aparece cuando un dato se usa con un tipo distinto al esperado.
  - Ejemplo: sumar `input.value` sin convertirlo a numero.
  - Como se corrige: usar `Number()`, `parseInt()` o `parseFloat()` antes de comparar o calcular.

- Error logico:
  - Definicion: el programa corre, pero la regla o el resultado es incorrecto.
  - Ejemplo: usar `=` en vez de `===` dentro de una condicion.
  - Como se corrige: revisar las reglas de negocio y probar casos validos e invalidos.

- Error en eventos:
  - Definicion: Código que no respeta la gramática del lenguaje (paréntesis faltantes, comas, llaves, etc.).
  - Ejemplo: `if (edad >= 18 {` (falta `)`).
  - Como se corrige: Revisar la línea indicada por la consola y corregir la estructura.
  - Definicion: el evento del DOM no se conecta o no responde como se espera.
  - Ejemplo: usar `submit` con `validarRegistro()` en vez de pasar la funcion.
  - Definicion: Uso de identificadores que no existen o no están disponibles en el momento.
  - Ejemplo: `document.getElementById("email")` cuando el input se llama `correo`.
  - Como se corrige: Verificar los `id` en el HTML y usar los mismos nombres o cargar el script en el momento adecuado.
  - Como se corrige: pasar la referencia correcta y usar `event.preventDefault()` cuando aplique.

  - Definicion: Operaciones realizadas con tipos incorrectos (texto vs número).
  - Ejemplo: `let nota = document.getElementById("nota").value; let suma = nota + 1;` produce concatenación.
  - Como se corrige: Convertir con `Number()` o `parseFloat()` antes de operar.
### 2. Depuracion sistematica

  - Definicion: El código corre pero la lógica produce resultados incorrectos.
  - Ejemplo: Usar `&&` cuando se requiere `||` en validaciones de rango.
  - Como se corrige: Revisar condiciones, probar casos limite y escribir pruebas manuales.
- Reproducir error:
  Volver a ejecutar la pagina y repetir la accion que fallo.
  - Definicion: Conexión incorrecta entre elementos y manejadores (event listeners).
  - Ejemplo: Pasar `validarRegistro()` en vez de `validarRegistro` al `addEventListener`.
  - Como se corrige: Pasar la referencia de la función y usar `preventDefault` cuando corresponda.
- Leer consola:
  Identificar el primer mensaje de error y su linea aproximada.
- Usar `console.log()`:
  Imprimir valores para entender el flujo y confirmar hipotesis.
- Corregir una cosa a la vez:
  Evitar cambiar todo junto para saber que soluciono el problema.
- Probar de nuevo:
  Recargar y verificar que el error desaparecio y no se rompio otra parte.
- Documentar:
  Escribir el hallazgo, la causa y la solucion en la bitacora.

### 3. Control de flujos

- `if`:
  Toma una decision cuando se cumple una condicion.

### 2. Depuracion sistematica

- Reproducir error: Intentar reproducir el fallo de forma consistente.
- Leer consola: Usar mensajes de error para localizar archivo y línea.
- Usar `console.log()`: Inspeccionar valores y tipos en puntos críticos.
- Corregir una cosa a la vez: Aplicar cambios pequeños y volver a probar.
- Probar de nuevo: Verificar que la corrección no introduce nuevos errores.
- Documentar: Registrar hallazgos y pruebas en la bitácora.
- `else`:
  Define la accion alternativa cuando la condicion principal no se cumple.
- `else if`:
  Permite encadenar varias condiciones.
- `switch`:
  Selecciona una salida segun un valor concreto.
- `for`:
  Recorre una lista o un rango de veces.
- `while`:
  Repite instrucciones mientras una condicion siga siendo verdadera.

### 4. Buenas practicas

- Nombres claros:
  Facilitan entender variables, funciones y elementos del DOM.

### 3. Control de flujos

- `if`: Ejecuta un bloque cuando la condición es verdadera.
- `else`: Ejecuta alternativa cuando la condición es falsa.
- `else if`: Permite múltiples condiciones encadenadas.
- `switch`: Selección múltiple basada en el valor de una expresión.
- `for`: Iteración con contador (recorrer arreglos y estructuras indexadas).
- `while`: Iteración basada en una condición booleana.
- Conversion de tipos:
  Evita errores al leer numeros desde formularios.
- Validacion de entradas:
  Protege el sistema de datos vacios o invalidos.
- Comparaciones correctas:
  Usar `===` y condiciones de rango bien planteadas.
- Pruebas con datos validos e invalidos:
  Permite comprobar los estados aprobados, plan de mejora y no aprobado.
- Bitacora de depuracion:
  Sirve para registrar el proceso tecnico y la solucion aplicada.

## Version final del mapa

Tema central: depuracion sistematica para validar formularios y clasificar estudiantes.


### 4. Buenas practicas

- Nombres claros: Usar identificadores descriptivos que coincidan entre HTML y JS.
- Conversion de tipos: Convertir entradas antes de compararlas o calcular.
- Validacion de entradas: Validar rangos, formatos y campos obligatorios.
- Comparaciones correctas: Usar `===`/`!==` para evitar coerciones inesperadas.
- Pruebas con datos validos e invalidos: Incluir casos límite y datos atípicos.
- Bitacora de depuracion: Registrar hallazgos, soluciones y pruebas realizadas.
Nodos principales:

- Errores frecuentes: sintaxis, referencia, tipo, logica y eventos.
- Depuracion sistematica: reproducir, leer consola, corregir, probar y documentar.

Se puede usar este archivo como resumen; para evidencias gráficas, añadir capturas en la carpeta `evidencias/`.
- Control de flujos: `if`, `else`, `else if`, `switch`, `for` y validacion por rangos.
- Buenas practicas: nombres claros, conversion de tipos, pruebas con casos reales y bitacora.

Relacion entre nodos:

- Los errores de referencia se detectan comparando HTML y JavaScript.
- Los errores de tipo se corrigen convirtiendo datos antes de evaluar.
- El control de flujos decide si el estudiante queda aprobado, en plan de mejora o no aprobado.

