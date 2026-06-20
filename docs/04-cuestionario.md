# 04 - Cuestionario Semana 11

Responde el cuestionario en este mismo archivo. Algunas preguntas son de seleccion multiple y otras son abiertas.

## Preguntas de seleccion multiple

### 1. Que es un error de sintaxis en JavaScript?

A. Un error que ocurre cuando el codigo esta mal escrito.  
B. Un error que ocurre cuando el resultado no coincide con lo esperado, pero el programa corre.  
C. Un error de conexion a internet.  
D. Un error exclusivo de CSS.

Respuesta: A
A. Un error que ocurre cuando el codigo esta mal escrito.



### 2. Que herramienta del navegador permite revisar errores de JavaScript?

A. Historial.  
B. Consola.  
C. Marcadores.  
D. Descargas.

Respuesta: B
B. Consola.



### 3. Que significa que `document.getElementById("btnEnviar")` devuelva `null`?

A. Que el boton tiene demasiados estilos.  
B. Que no existe un elemento con ese ID o no esta disponible en ese momento.  
C. Que JavaScript no permite botones.  
D. Que el navegador no soporta HTML.

Respuesta: B
B. Que no existe un elemento con ese ID o no esta disponible en ese momento.



### 4. Que hace `event.preventDefault()` en un formulario?

A. Evita que el formulario recargue o envie la pagina automaticamente.  
B. Borra todos los datos del navegador.  
C. Cierra la consola.  
D. Cambia el color del formulario.

Respuesta: A
A. Evita que el formulario recargue o envie la pagina automaticamente.



### 5. Cual es una buena practica al depurar?

A. Cambiar muchas cosas al tiempo.  
B. Ignorar los mensajes de consola.  
C. Corregir una cosa, probar y documentar.  
D. Borrar todo el archivo.

Respuesta: C
C. Corregir una cosa, probar y documentar.



### 6. Que estructura permite tomar decisiones?

A. `if`.  
B. `table`.  
C. `body`.  
D. `src`.

Respuesta: A
A. `if`.



### 7. Que estructura permite recorrer varios registros?

A. `for`.  
B. `alert`.  
C. `placeholder`.  
D. `href`.

Respuesta: A
A. `for`.



### 8. Que problema puede causar este codigo?

```js
let nota = document.getElementById("nota").value;
let suma = nota + 1;
```

A. Que `nota` se trate como texto y no como numero.  
B. Que el HTML se borre.  
C. Que el CSS no cargue.  
D. Ningun problema posible.

Respuesta: A
A. Que `nota` se trate como texto y no como numero.



### 9. Que operador debe usarse para comparar igualdad estricta en JavaScript?

A. `=`  
B. `==`  
C. `===`  
D. `=>`

Respuesta: C
C. `===`



### 10. Que error hay en este fragmento?

```js
if (edad >= 18 {
  console.log("Mayor de edad");
}
```

A. Falta un parentesis de cierre.  
B. Falta una etiqueta HTML.  
C. Sobra la palabra edad.  
D. No se puede usar `if`.

Respuesta: A
A. Falta un parentesis de cierre.



## Preguntas abiertas

### 11. Explica con tus palabras que es depurar codigo.


Respuesta: Depurar es el proceso sistemático de detectar, diagnosticar y corregir errores en el código. Implica reproducir fallos, leer mensajes de la consola, formular hipótesis, aplicar correcciones y verificar resultados.
Depurar codigo es revisar un programa paso a paso para encontrar por que no se comporta como se espera, identificar el error y probar la solucion hasta que funcione correctamente.



### 12. Cual es la diferencia entre un error de sintaxis y un error logico?


Respuesta: Un error de sintaxis ocurre cuando el código no cumple las reglas del lenguaje y evita que el programa se ejecute; un error lógico ocurre cuando el código se ejecuta pero produce resultados incorrectos.
Un error de sintaxis impide que JavaScript lea el archivo porque hay una escritura incorrecta, mientras que un error logico permite ejecutar el codigo pero produce resultados equivocados.



### 13. Por que es importante documentar los errores encontrados?


Respuesta: Porque permite rastrear cómo surgió el fallo, qué pruebas se hicieron y justificar la solución; facilita reproducibilidad y evaluación técnica.
Porque deja evidencia del proceso, ayuda a recordar que se corrigio, facilita explicar el trabajo al docente y permite repetir la solucion si aparece el mismo problema en otro proyecto.



### 14. Describe una prueba que realizaste para comprobar que el sistema funcionaba.


Respuesta: Probé el formulario con datos válidos e inválidos (edad, nota, asistencia) y verifiqué que: la página no recarga, los mensajes de error aparecen y los registros válidos se agregan a la tabla.
Primero valide un registro aprobado con nota 4.2 y asistencia 92, y luego cargue los casos de prueba para confirmar que la tabla, el resumen y los estados academicos se actualizaban correctamente.



### 15. Que relacion tiene el control de flujos con la validacion de formularios?


Respuesta: El control de flujos determina qué validaciones se ejecutan y en qué orden; `if`, `else if` y `switch` permiten clasificar estados y tomar decisiones según los datos del formulario.
El control de flujos decide que hacer con cada dato. En una validacion de formulario permite aceptar informacion correcta, rechazar la incorrecta y clasificar al estudiante segun sus resultados.
