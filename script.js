const modulos = {
  html: {
    nombre: "HTML", ico: "🧱", tag: "Módulo 1: HTML",
    titulo: "Estructura la web",
    lecciones: [
      { titulo: "¿Qué es HTML?", duracion: "15 min", contenido: "HTML es el esqueleto de toda página web. Usa etiquetas como <h1> para títulos y <p> para párrafos.", puntos: ["Etiquetas de apertura y cierre", "Jerarquía del h1 al h6", "Párrafos con <p>"], codigo: "<h1>Mi primera web</h1>\n<p>Hola mundo desde HTML.</p>", actividad: "Escribe desde cero un título <h1> y un párrafo <p>.", validador: ["<h1>", "</h1>", "<p>", "</p>"], pista: "Abre y cierra <h1>...</h1> y <p>...</p>.", quiz: [{ pregunta: "¿Cuál es la función principal de HTML en una web?", opciones: ["Aplicar animaciones", "Definir la estructura y contenido", "Conectar bases de datos", "Compilar JavaScript"], correcta: 1 }, { pregunta: "¿Qué jerarquía de encabezado es la más importante?", opciones: ["<h6>", "<header>", "<h1>", "<title>"], correcta: 2 }] },
      { titulo: "Enlaces e Imágenes", duracion: "15 min", contenido: "Con <a> creas enlaces usando href y con <img> muestras imágenes usando src y alt.", puntos: ["Atributo href en enlaces", "Texto alternativo alt", "target='_blank' para nueva pestaña"], codigo: "<a href='https://google.com'>Ir a Google</a>", actividad: "Crea un enlace <a> con href y texto visible.", validador: ["<a", "href", "</a>"], pista: "Usa <a href='...'>Texto</a>.", quiz: [{ pregunta: "¿Qué atributo define la URL destino en <a>?", opciones: ["src", "href", "url", "link"], correcta: 1 }, { pregunta: "¿Para qué sirve el atributo alt en <img>?", opciones: ["Cambiar el tamaño", "Texto alternativo si no carga la imagen", "Darle borde redondeado", "Acelerar la descarga"], correcta: 1 }] },
      { titulo: "Listas ordenadas y viñetas", duracion: "15 min", contenido: "Usa <ul> para listas con viñetas y <ol> para listas numeradas. Cada elemento va dentro de <li>.", puntos: ["<ul> viñetas", "<ol> numerada", "<li> cada ítem"], codigo: "<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>", actividad: "Crea una lista <ul> con al menos dos <li>.", validador: ["<ul>", "<li>", "</ul>"], pista: "Abre <ul>, pon <li>...</li> adentro y cierra </ul>.", quiz: [{ pregunta: "¿Qué etiqueta crea una lista numerada?", opciones: ["<ul>", "<dl>", "<ol>", "<li>"], correcta: 2 }, { pregunta: "¿Qué etiqueta debe ir directamente dentro de <ul>?", opciones: ["<p>", "<li>", "<span>", "<row>"], correcta: 1 }] },
      { titulo: "Formularios básicos", duracion: "18 min", contenido: "Los formularios capturan datos del usuario con <form>, <input> y <button>.", puntos: ["Campos <input>", "Botón de envío", "Atributo placeholder"], codigo: "<form>\n  <input placeholder='Tu nombre'>\n  <button>Enviar</button>\n</form>", actividad: "Crea un <form> con un <input> y un <button>.", validador: ["<form>", "<input", "<button"], pista: "Envuelve <input> y <button> dentro de <form>.", quiz: [{ pregunta: "¿Qué atributo muestra un texto guía dentro del input?", opciones: ["value", "placeholder", "hint", "label"], correcta: 1 }, { pregunta: "¿Qué tipo de input oculta los caracteres de una clave?", opciones: ["type='hidden'", "type='secret'", "type='password'", "type='lock'"], correcta: 2 }] },
      { titulo: "HTML Semántico", duracion: "15 min", contenido: "Etiquetas como <header>, <main> y <footer> ayudan a los navegadores y buscadores a entender tu página.", puntos: ["<header> cabecera", "<main> contenido principal", "<footer> pie de página"], codigo: "<header><h1>Mi Blog</h1></header>\n<main><p>Artículo</p></main>", actividad: "Usa <header> y <main> en tu estructura.", validador: ["<header>", "<main>"], pista: "Incluye <header>...</header> y <main>...</main>.", quiz: [{ pregunta: "¿Qué ventaja da el HTML semántico?", opciones: ["Mejor accesibilidad y SEO", "Carga CSS automático", "Elimina el uso de JS", "Cambia colores por defecto"], correcta: 0 }, { pregunta: "¿Cuántas etiquetas <main> visibles debe haber por página?", opciones: ["Una por sección", "Solo una principal", "Ninguna", "Una por cada div"], correcta: 1 }] }
    ]
  },
  css: {
    nombre: "CSS", ico: "🎨", tag: "Módulo 2: CSS",
    titulo: "Diseña con estilo",
    lecciones: [
      { titulo: "Colores y Fuentes", duracion: "15 min", contenido: "CSS da color y tipografía usando la etiqueta <style> o un archivo externo.", puntos: ["Propiedad color", "Fondo con background", "Tamaño con font-size"], codigo: "<style>\n  h1 { color: #1a6dff; }\n</style>\n<h1>Título azul</h1>", actividad: "Crea un bloque <style> y cambia color y font-size.", validador: ["<style>", "color:", "font-size:"], pista: "Dentro de <style> usa color: y font-size:.", quiz: [{ pregunta: "¿Qué propiedad cambia el color de fondo?", opciones: ["color", "background", "fill", "surface"], correcta: 1 }, { pregunta: "¿Qué formato representa un color hexadecimal válido?", opciones: ["rgb(12)", "#1a6dff", "hex-blue", "@blue"], correcta: 1 }] },
      { titulo: "Modelo de Caja", duracion: "18 min", contenido: "Todo elemento es una caja con padding (relleno interno), border (borde) y margin (espacio externo).", puntos: ["padding interno", "margin externo", "border alrededor"], codigo: "<style>\n  div { padding: 16px; border: 2px solid blue; }\n</style>\n<div>Caja</div>", actividad: "Aplica padding, border y margin a un elemento.", validador: ["padding:", "border:", "margin:"], pista: "Usa padding:, border: y margin: en CSS.", quiz: [{ pregunta: "¿Qué propiedad separa una caja de otras cajas vecinas?", opciones: ["padding", "margin", "border", "spacing"], correcta: 1 }, { pregunta: "¿Qué hace box-sizing: border-box?", opciones: ["Quita los bordes", "Incluye padding y border dentro del ancho total", "Centra la caja", "Duplica el margen"], correcta: 1 }] },
      { titulo: "Flexbox esencial", duracion: "18 min", contenido: "display: flex alinea elementos en fila o columna fácilmente usando justify-content y gap.", puntos: ["display: flex", "gap para separar", "justify-content y align-items"], codigo: "<style>\n  .fila { display: flex; gap: 10px; }\n</style>\n<div class='fila'><span>A</span><span>B</span></div>", actividad: "Usa display: flex y gap en una clase CSS.", validador: ["display:", "flex", "gap:"], pista: "Incluye display: flex; y gap: 10px;.", quiz: [{ pregunta: "¿Qué propiedad alinea elementos en el eje principal de Flexbox?", opciones: ["align-items", "justify-content", "flex-wrap", "place-self"], correcta: 1 }, { pregunta: "¿Qué propiedad cambia la dirección de fila a columna?", opciones: ["flex-axis", "flex-direction", "grid-flow", "direction"], correcta: 1 }] },
      { titulo: "Bordes y Sombras", duracion: "15 min", contenido: "border-radius redondea esquinas y box-shadow crea profundidad moderna.", puntos: ["border-radius", "box-shadow", "Tarjetas modernas"], codigo: "<style>\n  .card { border-radius: 12px; padding: 12px; background: #eef; }\n</style>\n<div class='card'>Tarjeta</div>", actividad: "Aplica border-radius y box-shadow a una tarjeta.", validador: ["border-radius:", "box-shadow:"], pista: "Usa border-radius: y box-shadow:.", quiz: [{ pregunta: "¿Qué valor de border-radius vuelve circular un cuadrado?", opciones: ["10px", "50%", "100px", "auto"], correcta: 1 }, { pregunta: "¿Qué orden llevan los primeros valores de box-shadow?", opciones: ["color, tamaño", "eje X, eje Y, desenfoque, color", "ancho, alto", "opacidad, borde"], correcta: 1 }] },
      { titulo: "Diseño Responsivo", duracion: "18 min", contenido: "Las Media Queries (@media) adaptan tu web al tamaño de pantallas móviles y escritorio.", puntos: ["@media (min-width)", "Unidades % y rem", "Enfoque mobile-first"], codigo: "<style>\n  @media (min-width: 600px) { body { background: #eef; } }\n</style>\n<p>Responsivo</p>", actividad: "Escribe una regla @media con min-width.", validador: ["@media", "min-width"], pista: "Usa @media (min-width: 600px) { ... }.", quiz: [{ pregunta: "¿Qué significa diseñar mobile-first?", opciones: ["Solo funciona en Android", "Diseñar primero para móvil y escalar con min-width", "Ocultar imágenes en PC", "Usar max-width: 300px siempre"], correcta: 1 }, { pregunta: "¿Qué unidad depende del ancho visible de la ventana?", opciones: ["px", "rem", "vw", "em"], correcta: 2 }] }
    ]
  },
      js: {
    nombre: "JavaScript", ico: "⚡", tag: "Módulo 3: JavaScript",
    titulo: "Lógica e interactividad",
    lecciones: [
      { titulo: "Variables y Tipos", duracion: "15 min", contenido: "Usa let y const para guardar datos dentro de <script>.", puntos: ["const para valores fijos", "let para valores que cambian", "Tipos: string, number, boolean"], codigo: "<script>\n  const nombre = 'Juan';\n  document.write('Hola ' + nombre);\n</script>", actividad: "Declara una variable const y una let dentro de <script>.", validador: ["<script>", "const ", "let "], pista: "Usa <script>, const y let.", quiz: [{ pregunta: "¿Qué ocurre si reasignas una variable declarada con const?", opciones: ["Cambia sin problema", "Lanza TypeError", "Se vuelve null", "Se borra"], correcta: 1 }, { pregunta: "¿Qué tipo de dato es true?", opciones: ["String", "Number", "Boolean", "Undefined"], correcta: 2 }] },
      { titulo: "Funciones", duracion: "18 min", contenido: "Una función agrupa instrucciones reutilizables que puedes llamar cuando ocurra un clic.", puntos: ["function nombre()", "Parámetros", "return"], codigo: "<button onclick='saludar()'>Toca</button>\n<script>\n  function saludar(){ alert('¡Hola!'); }\n</script>", actividad: "Crea una function con return dentro de <script>.", validador: ["function", "return"], pista: "Define function sumar(a,b){ return a+b; }.", quiz: [{ pregunta: "¿Para qué sirve return dentro de una función?", opciones: ["Imprimir en pantalla", "Devolver un valor y terminar la función", "Reiniciar la página", "Crear un bucle"], correcta: 1 }, { pregunta: "¿Cómo se llama a una función llamada iniciar?", opciones: ["call iniciar", "iniciar()", "run iniciar", "new iniciar"], correcta: 1 }] },
      { titulo: "Condicionales if/else", duracion: "15 min", contenido: "Con if y else tu programa toma decisiones según una condición.", puntos: ["if (condición)", "else if y else", "Operadores ===, && y ||"], codigo: "<script>\n  let puntos = 10;\n  if (puntos >= 10) { document.write('¡Ganaste!'); }\n</script>", actividad: "Escribe un bloque if y else en <script>.", validador: ["if", "else"], pista: "Incluye if (...) { ... } else { ... }.", quiz: [{ pregunta: "¿Cuál es la diferencia entre == y ===?", opciones: ["No hay diferencia", "=== compara valor y tipo de dato", "== es más rápido", "=== solo sirve para números"], correcta: 1 }, { pregunta: "¿Qué operador significa 'Y lógico' (ambas deben ser verdad)?", opciones: ["||", "&&", "!=", "++"], correcta: 1 }] },
      { titulo: "Manipular el DOM", duracion: "18 min", contenido: "document.getElementById permite cambiar texto o estilos de HTML desde JavaScript.", puntos: ["getElementById", "textContent vs innerHTML", "Eventos addEventListener"], codigo: "<p id='txt'>Antes</p>\n<button onclick=\"document.getElementById('txt').textContent='¡Cambiado!'\">Cambiar</button>", actividad: "Usa getElementById y textContent en tu código.", validador: ["getElementById", "textContent"], pista: "Incluye document.getElementById(...) y .textContent.", quiz: [{ pregunta: "¿Por qué textContent es más seguro que innerHTML para texto de usuario?", opciones: ["Es más rápido y evita inyección HTML", "Cambia el color automático", "Guarda en localStorage", "Traduce el texto"], correcta: 0 }, { pregunta: "¿Qué método selecciona el primer elemento por selector CSS?", opciones: ["getElement", "querySelector", "findCss", "selectOne"], correcta: 1 }] },
      { titulo: "Arreglos (Arrays)", duracion: "18 min", contenido: "Un arreglo guarda listas de datos entre corchetes [] y puedes recorrerlo o transformarlo.", puntos: ["Corchetes []", "Índice empieza en 0", "Métodos push, map y filter"], codigo: "<script>\n  const cursos = ['HTML', 'CSS', 'JS'];\n  document.write(cursos[0]);\n</script>", actividad: "Crea un arreglo con [] y usa .push o .length.", validador: ["[", "]", "const "], pista: "Ejemplo: const arr = ['A']; arr.length;", quiz: [{ pregunta: "¿Qué devuelve ['a','b','c'].length?", opciones: ["2", "3", "4", "0"], correcta: 1 }, { pregunta: "¿Qué método agrega un elemento al final de un arreglo?", opciones: ["add()", "push()", "append()", "insert()"], correcta: 1 }] }
    ]
  },
  ux: {
    nombre: "UX / UI", ico: "✨", tag: "Módulo 4: UX / UI",
    titulo: "Diseña para personas",
    lecciones: [
      { titulo: "Contraste y Legibilidad", duracion: "12 min", contenido: "Un buen diseño permite leer sin esfuerzo usando buen contraste entre fondo y texto.", puntos: ["Relación de contraste WCAG", "Tamaños legibles (>=14px)", "Espacio en blanco"], codigo: "<div style='background:#0a1e42;color:#fff;padding:16px;border-radius:10px;'>Texto legible</div>", actividad: "Crea un contenedor con background oscuro y color claro.", validador: ["background", "color", "padding"], pista: "Usa background, color y padding en style.", quiz: [{ pregunta: "¿Qué estándar mide la accesibilidad de contraste en la web?", opciones: ["HTTP", "WCAG", "JSON", "DNS"], correcta: 1 }, { pregunta: "¿Qué mejora más la lectura de párrafos largos?", opciones: ["Justificar todo", "Buen interlineado y ancho controlado", "Usar mayúsculas siempre", "Quitar los márgenes"], correcta: 1 }] },
      { titulo: "Jerarquía Visual", duracion: "12 min", contenido: "Guía la vista del usuario haciendo más grande y contrastado lo más importante.", puntos: ["Títulos claros", "Un solo botón primario por vista", "Agrupar datos"], codigo: "<h2>Plan Pro</h2><button style='background:#f5b400;padding:8px 14px;border:none;border-radius:8px;'>Elegir</button>", actividad: "Crea un título <h2> y un <button> con estilo.", validador: ["<h2>", "<button", "style="], pista: "Agrega <h2> y <button style='...'>.", quiz: [{ pregunta: "¿Por qué evitar tener 5 botones principales iguales juntos?", opciones: ["Consume mucha RAM", "Confunde al usuario sobre qué acción tomar", "HTML no lo permite", "Rompe el CSS"], correcta: 1 }, { pregunta: "¿Qué elemento suele atraer primero la atención?", opciones: ["El de mayor tamaño y contraste", "El que está abajo a la derecha", "El texto en cursiva", "El pie de página"], correcta: 0 }] },
      { titulo: "Diseño para Pulgares", duracion: "15 min", contenido: "En celulares los botones deben medir al menos 44px de alto para tocarlos sin error.", puntos: ["Botones amplios (44px+)", "Menú inferior accesible", "Separación entre enlaces"], codigo: "<button style='min-height:44px;padding:10px 20px;'>Tocar fácil</button>", actividad: "Crea un botón con min-height: 44px.", validador: ["<button", "44px"], pista: "Incluye min-height:44px en tu <button>.", quiz: [{ pregunta: "¿Dónde es más cómodo ubicar la navegación principal en móvil?", opciones: ["En la esquina superior izquierda", "En la barra inferior al alcance del pulgar", "Oculta en el footer", "En una ventana emergente"], correcta: 1 }, { pregunta: "¿Qué pasa si dos botones pequeños están muy pegados?", opciones: ["Aumentan los toques accidentales", "Carga más rápido", "Mejora el SEO", "Nada"], correcta: 0 }] },
      { titulo: "Estados y Feedback", duracion: "12 min", contenido: "El usuario siempre debe saber qué pasó al tocar un botón (cargando, éxito o error).", puntos: ["Mensajes claros", "Colores semánticos", "Deshabilitar mientras carga"], codigo: "<p style='color:green;font-weight:bold;'>✔ Guardado con éxito</p>", actividad: "Crea un mensaje de estado con color y font-weight.", validador: ["color:", "font-weight:"], pista: "Usa color: y font-weight: en style.", quiz: [{ pregunta: "¿Qué debe mostrar una app si falla la conexión al guardar?", opciones: ["Quedarse en blanco", "Un mensaje claro de error y opción de reintentar", "Cerrar la pestaña", "Decir 'Guardado' igual"], correcta: 1 }, { pregunta: "¿Para qué sirve el estado 'disabled' en un botón?", opciones: ["Cambiar la fuente", "Evitar clics repetidos mientras procesa", "Borrar el formulario", "Ocultar el botón"], correcta: 1 }] },
      { titulo: "Consistencia", duracion: "12 min", contenido: "Usa los mismos bordes, colores y estilos en toda tu app para que se sienta profesional.", puntos: ["Paleta limitada", "Variables CSS (--primary)", "Iconos coherentes"], codigo: "<button style='border-radius:10px;'>A</button> <button style='border-radius:10px;'>B</button>", actividad: "Crea dos botones con el mismo border-radius.", validador: ["<button", "border-radius"], pista: "Aplica border-radius a tus botones.", quiz: [{ pregunta: "¿Qué herramienta de CSS facilita mantener colores consistentes?", opciones: ["Variables CSS (:root)", "Etiquetas <font>", "Tablas HTML", "alert()"], correcta: 0 }, { pregunta: "¿Qué efecto tiene cambiar de estilo en cada pantalla?", opciones: ["Hace la app más divertida", "Genera desconfianza y curva de aprendizaje", "Mejora la velocidad", "Ahorra batería"], correcta: 1 }] }
    ]
  },

    qa: {
    nombre: "QA / Tester", ico: "🐞", tag: "Módulo 5: QA / Tester",
    titulo: "Encuentra y evita errores",
    lecciones: [
      { titulo: "¿Qué hace un QA?", duracion: "12 min", contenido: "QA (Quality Assurance) prueba la app antes que el usuario para detectar fallos.", puntos: ["Prevenir bugs", "Probar casos límite", "Validar requisitos"], codigo: "<p>Prueba 1: ¿El botón responde?</p>", actividad: "Escribe un caso de prueba usando <h3> y <p>.", validador: ["<h3>", "<p>"], pista: "Incluye <h3>...</h3> y <p>...</p>.", quiz: [{ pregunta: "¿En qué momento del proyecto conviene involucrar a QA?", opciones: ["Solo después de lanzar", "Desde la planeación y desarrollo", "Nunca si hay pocos usuarios", "Solo cuando hay quejas"], correcta: 1 }, { pregunta: "¿Qué es un 'caso límite' (edge case)?", opciones: ["El uso más común", "Una situación extrema o poco habitual", "Un error de internet", "Un diseño bonito"], correcta: 1 }] },
      { titulo: "Reportar un Bug", duracion: "15 min", contenido: "Un buen reporte tiene: Pasos para reproducir, Resultado esperado y Resultado real.", puntos: ["Pasos claros", "Captura o video", "Severidad y prioridad"], codigo: "<h3>Bug #1</h3><p>Esperado: Guarda. Real: No hace nada.</p>", actividad: "Redacta un reporte con <h3> y dos <p>.", validador: ["<h3>", "<p>", "</p>"], pista: "Usa <h3> y <p> para esperado y real.", quiz: [{ pregunta: "¿Qué dato es indispensable en un reporte de bug?", opciones: ["El color favorito del tester", "Pasos exactos para reproducirlo", "La marca del cargador", "La hora del almuerzo"], correcta: 1 }, { pregunta: "¿Qué indica la severidad de un bug?", opciones: ["Qué tan grave es su impacto técnico/funcional", "Cuántas líneas tiene el código", "Quién lo encontró", "Cuánto cuesta el celular"], correcta: 0 }] },
      { titulo: "Pruebas de Formularios", duracion: "15 min", contenido: "Prueba qué pasa si envían campos vacíos, textos muy largos o correos sin @.", puntos: ["Atributo required", "Tipo email", "Validación de longitud"], codigo: "<form><input type='email' required><button>Probar</button></form>", actividad: "Crea un <form> con <input type='email' required>.", validador: ["<form>", "email", "required"], pista: "Usa <form><input type='email' required>...</form>.", quiz: [{ pregunta: "¿Qué ocurre si envías un input con atributo required vacío?", opciones: ["Se envía igual", "El navegador bloquea el envío y avisa", "Borra el formulario", "Recarga la página"], correcta: 1 }, { pregunta: "¿Qué debes probar en un campo de edad?", opciones: ["Solo el número 20", "Negativos, cero, letras y vacío", "Solo dejarlo vacío", "Cambiarle el color"], correcta: 1 }] },
      { titulo: "Consola del Navegador", duracion: "12 min", contenido: "La consola muestra errores rojos de sintaxis o variables no definidas.", puntos: ["SyntaxError", "ReferenceError", "console.log para depurar"], codigo: "<script>console.log('Sin errores');</script><p>Revisa consola</p>", actividad: "Usa console.log dentro de <script>.", validador: ["<script>", "console.log"], pista: "Escribe <script>console.log('...');</script>.", quiz: [{ pregunta: "¿Qué significa ReferenceError: x is not defined?", opciones: ["Falta una coma", "Usaste una variable sin declararla antes", "El CSS está vacío", "No hay internet"], correcta: 1 }, { pregunta: "¿Qué indica SyntaxError?", opciones: ["Error de escritura en la gramática del código", "Servidor caído", "Batería baja", "Archivo muy largo"], correcta: 0 }] },
      { titulo: "Pruebas en Móvil", duracion: "12 min", contenido: "Verifica que nada se salga de la pantalla horizontalmente en celulares.", puntos: ["Sin scroll horizontal", "Texto legible", "Teclado no tape botones"], codigo: "<div style='max-width:100%;overflow:hidden;'>Seguro en móvil</div>", actividad: "Aplica max-width: 100% y overflow: hidden.", validador: ["max-width:", "overflow:"], pista: "Agrega max-width:100%; overflow:hidden;.", quiz: [{ pregunta: "¿Qué etiqueta meta es clave para que el móvil no escale mal la web?", opciones: ["meta charset", "meta viewport", "meta author", "meta refresh"], correcta: 1 }, { pregunta: "¿Qué debes revisar al abrir el teclado en pantalla?", opciones: ["Que el botón de enviar siga accesible", "El brillo", "La hora", "El volumen"], correcta: 0 }] }
    ]
  },
  datos: {
    nombre: "Datos", ico: "📊", tag: "Módulo 6: Datos",
    titulo: "JSON y almacenamiento",
    lecciones: [
      { titulo: "¿Qué es JSON?", duracion: "15 min", contenido: "JSON guarda datos estructurados en pares clave-valor, ideal para guardar progreso o leer APIs.", puntos: ["Llaves {}", "Claves entre comillas", "Ligero y universal"], codigo: "<script>\n  const user = { nombre: 'Ana', nivel: 3 };\n  document.write(user.nombre);\n</script>", actividad: "Crea un objeto en <script> y muestra una propiedad.", validador: ["<script>", "{", "}", "const "], pista: "Declara const obj = { a: 1 }; dentro de <script>.", quiz: [{ pregunta: "¿Qué símbolo encierra un objeto JSON?", opciones: ["[]", "()", "{}", "<>"], correcta: 2 }, { pregunta: "En JSON estricto, ¿cómo van las claves?", opciones: ["Sin comillas", "Con comillas dobles", "Con asteriscos", "En mayúsculas"], correcta: 1 }] },
      { titulo: "JSON.stringify y parse", duracion: "15 min", contenido: "stringify convierte objetos a texto; parse convierte texto de vuelta a objeto.", puntos: ["JSON.stringify()", "JSON.parse()", "Indispensable para localStorage"], codigo: "<script>\n  const txt = JSON.stringify({ xp: 50 });\n  document.write(txt);\n</script>", actividad: "Usa JSON.stringify dentro de <script>.", validador: ["<script>", "JSON.stringify"], pista: "Escribe JSON.stringify({ ... });.", quiz: [{ pregunta: "¿Qué hace JSON.parse(texto)?", opciones: ["Borra el texto", "Convierte texto JSON en objeto JS", "Lo envía por correo", "Lo cifra"], correcta: 1 }, { pregunta: "¿Qué pasa si pasas texto inválido a JSON.parse?", opciones: ["Devuelve 0", "Lanza SyntaxError", "Lo corrige solo", "Devuelve true"], correcta: 1 }] },
      { titulo: "localStorage", duracion: "18 min", contenido: "localStorage guarda datos en el navegador incluso si cierras la pestaña.", puntos: ["setItem(clave, valor)", "getItem(clave)", "removeItem(clave)"], codigo: "<script>\n  localStorage.setItem('demo', '100');\n  document.write(localStorage.getItem('demo'));\n</script>", actividad: "Usa localStorage.setItem y localStorage.getItem.", validador: ["localStorage.setItem", "localStorage.getItem"], pista: "Llama a setItem y getItem en <script>.", quiz: [{ pregunta: "¿Qué tipo de dato almacena directamente localStorage?", opciones: ["Solo números", "Solo cadenas de texto (String)", "Archivos MP4", "Objetos sin convertir"], correcta: 1 }, { pregunta: "¿Cuándo se borra lo guardado en localStorage?", opciones: ["Al cerrar la pestaña", "Al apagar el celular", "Solo cuando el usuario o código lo borra", "Cada 5 minutos"], correcta: 2 }] },
      { titulo: "Tablas de Datos", duracion: "12 min", contenido: "En HTML puedes mostrar estadísticas ordenadas con <table>, <tr>, <th> y <td>.", puntos: ["<table> tabla", "<tr> fila", "<th> encabezado y <td> celda"], codigo: "<table border='1'><tr><th>Curso</th><td>100%</td></tr></table>", actividad: "Crea una <table> con <tr>, <th> y <td>.", validador: ["<table>", "<tr>", "<th>", "<td>"], pista: "Usa <table><tr><th>...</th><td>...</td></tr></table>.", quiz: [{ pregunta: "¿Qué etiqueta define una celda de encabezado en tabla?", opciones: ["<td>", "<tr>", "<th>", "<thead>"], correcta: 2 }, { pregunta: "¿Para qué NO se deben usar las tablas hoy en día?", opciones: ["Mostrar precios", "Maquetar el diseño completo de una web", "Mostrar horarios", "Comparar planes"], correcta: 1 }] },
      { titulo: "Métricas Clave", duracion: "12 min", contenido: "Medir porcentajes y rachas te ayuda a tomar decisiones con datos reales.", puntos: ["KPIs claros", "Porcentaje = parte / total * 100", "Visualización"], codigo: "<p>Avance: <strong>75%</strong></p>", actividad: "Muestra un indicador usando <strong> y %.", validador: ["<strong>", "%"], pista: "Pon <strong>75%</strong>.", quiz: [{ pregunta: "Si completaste 10 de 40 lecciones, ¿qué porcentaje llevas?", opciones: ["10%", "25%", "40%", "50%"], correcta: 1 }, { pregunta: "¿Qué es un KPI?", opciones: ["Un lenguaje de programación", "Un indicador clave de rendimiento", "Un tipo de base de datos", "Un error de red"], correcta: 1 }] }
    ]
  },
    proyecto: {
    nombre: "Proyecto", ico: "🚀", tag: "Módulo 7: Proyecto",
    titulo: "Construye una app real",
    lecciones: [
      { titulo: "Planear antes de programar", duracion: "12 min", contenido: "Define qué problema resuelve tu app y qué pantallas necesita antes de escribir código.", puntos: ["Objetivo claro", "Lista de funciones MVP", "Boceto simple"], codigo: "<h2>App de Notas</h2><p>Objetivo: guardar ideas rápidas.</p>", actividad: "Define título <h2> y objetivo <p> de tu app.", validador: ["<h2>", "<p>"], pista: "Usa <h2> y <p>.", quiz: [{ pregunta: "¿Qué significa MVP en desarrollo de proyectos?", opciones: ["Producto Mínimo Viable", "Más Velocidad Posible", "Modelo Visual Perfecto", "Módulo Virtual Privado"], correcta: 0 }, { pregunta: "¿Por qué hacer un boceto antes de programar?", opciones: ["Es obligatorio por ley", "Ahorra tiempo y evita rehacer código", "Hace el CSS más corto", "Mejora el Wi-Fi"], correcta: 1 }] },
      { titulo: "Estructura de Tarjeta", duracion: "15 min", contenido: "Combina HTML y CSS para crear una tarjeta limpia de producto o perfil.", puntos: ["Contenedor div", "Título e información", "Botón de acción"], codigo: "<div style='border:1px solid #ccc;padding:14px;border-radius:12px;'><h3>Mi App</h3><button>Abrir</button></div>", actividad: "Crea una tarjeta <div> con <h3> y <button>.", validador: ["<div", "<h3>", "<button"], pista: "Pon <h3> y <button> dentro de un <div>.", quiz: [{ pregunta: "¿Qué diferencia hay entre <div> y <span>?", opciones: ["div es de bloque y span es en línea", "span es solo para imágenes", "div no acepta CSS", "Son idénticos"], correcta: 0 }, { pregunta: "¿Qué propiedad evita que el contenido toque el borde de la tarjeta?", opciones: ["margin", "padding", "float", "z-index"], correcta: 1 }] },
      { titulo: "Interactividad con Clic", duracion: "15 min", contenido: "Haz que tu tarjeta reaccione cuando el usuario la toque.", puntos: ["onclick", "Cambiar texto dinámico", "Feedback inmediato"], codigo: "<button onclick='this.textContent=\"¡Listo!\"'>Tocar</button>", actividad: "Crea un <button> con onclick que cambie su texto.", validador: ["<button", "onclick", "textContent"], pista: "Usa <button onclick='this.textContent=\"...\"'>.", quiz: [{ pregunta: "¿A qué hace referencia 'this' dentro de onclick en un botón?", opciones: ["Al documento entero", "A ese mismo botón", "A la ventana", "Al CSS"], correcta: 1 }, { pregunta: "¿Qué método moderno reemplaza al onclick en HTML?", opciones: ["addEventListener", "attachHover", "bindClick", "listenTap"], correcta: 0 }] },
      { titulo: "Pulir detalles", duracion: "12 min", contenido: "Revisa márgenes, ortografía y colores tanto en modo claro como oscuro.", puntos: ["Ortografía", "Espaciado uniforme", "Probar en móvil"], codigo: "<p style='line-height:1.6;'>Texto limpio y espaciado.</p>", actividad: "Aplica line-height y font-size a un <p>.", validador: ["<p", "line-height:", "font-size:"], pista: "Agrega line-height: 1.6; font-size: 15px;.", quiz: [{ pregunta: "¿Qué valor de line-height suele ser cómodo para leer?", opciones: ["0.5", "1.5", "4.0", "0.1"], correcta: 1 }, { pregunta: "¿Qué conviene revisar al final antes de publicar?", opciones: ["Ortografía, consola y vista móvil", "Solo el título", "Borrar los comentarios", "Cambiar los colores a neón"], correcta: 0 }] },
      { titulo: "Publicar tu proyecto", duracion: "15 min", contenido: "Puedes compartir tu web gratis usando CodePen Full View, GitHub Pages o Netlify.", puntos: ["CodePen Full View", "GitHub Pages", "Netlify Drop"], codigo: "<a href='https://github.com'>Ver proyecto</a>", actividad: "Crea un enlace <a> con href y target='_blank'.", validador: ["<a", "href=", "target="], pista: "Usa <a href='...' target='_blank'>...</a>.", quiz: [{ pregunta: "¿Para qué sirve target='_blank' en un enlace?", opciones: ["Abre en una pestaña nueva", "Descarga un PDF", "Cierra la app", "Cambia el color"], correcta: 0 }, { pregunta: "¿Qué archivo busca primero un servidor web al abrir una carpeta?", opciones: ["app.js", "style.css", "index.html", "readme.txt"], correcta: 2 }] }
    ]
  },
  portafolio: {
    nombre: "Portafolio", ico: "💼", tag: "Módulo 8: Portafolio",
    titulo: "Muestra tu trabajo",
    lecciones: [
      { titulo: "Tu presentación", duracion: "12 min", contenido: "Tu portafolio debe decir en 5 segundos quién eres y qué sabes construir.", puntos: ["Nombre y rol", "Propuesta de valor", "Llamado a la acción"], codigo: "<h1>Juan David</h1><p>Desarrollador Web en formación</p>", actividad: "Escribe tu nombre en <h1> y tu perfil en <p>.", validador: ["<h1>", "<p>"], pista: "Usa <h1> y <p>.", quiz: [{ pregunta: "¿Qué busca primero un reclutador o cliente al entrar?", opciones: ["Saber qué haces y ver tus proyectos", "Tu fecha de nacimiento", "Tus hobbies", "Un formulario largo"], correcta: 0 }, { pregunta: "¿Cuál es la mejor longitud para tu bio inicial?", opciones: ["10 párrafos", "2 o 3 líneas claras y directas", "Solo una palabra", "Una tabla"], correcta: 1 }] },
      { titulo: "Sección de Proyectos", duracion: "15 min", contenido: "Muestra 2 o 3 proyectos reales explicando qué tecnología usaste en cada uno.", puntos: ["Título del proyecto", "Tecnologías (HTML/CSS/JS)", "Enlace para probarlo"], codigo: "<article><h3>EcoEmpire</h3><p>Juego web con HTML y JS.</p></article>", actividad: "Crea un proyecto usando <article>, <h3> y <p>.", validador: ["<article>", "<h3>", "<p>"], pista: "Envuelve <h3> y <p> en <article>.", quiz: [{ pregunta: "¿Qué información da más valor en cada tarjeta de proyecto?", opciones: ["Qué problema resuelve, stack y enlace en vivo", "Cuántas horas dormiste", "Solo el nombre", "Una captura borrosa"], correcta: 0 }, { pregunta: "¿Qué etiqueta semántica representa un elemento independiente como un proyecto?", opciones: ["<article>", "<br>", "<b>", "<hr>"], correcta: 0 }] },
      { titulo: "Botón de Contacto", duracion: "12 min", contenido: "Facilita que te contacten con un enlace mailto: o a tus redes.", puntos: ["mailto:correo", "Enlace a GitHub", "Llamado a la acción"], codigo: "<a href='mailto:hola@ejemplo.com'>Contáctame</a>", actividad: "Crea un enlace <a> usando mailto:.", validador: ["<a", "mailto:"], pista: "Usa <a href='mailto:...'>...</a>.", quiz: [{ pregunta: "¿Qué hace un enlace con href='mailto:tu@correo.com'?", opciones: ["Copia el texto", "Abre la app de correo para escribirte", "Envía un SMS", "Abre WhatsApp"], correcta: 1 }, { pregunta: "¿Qué hace href='tel:+57300...'?", opciones: ["Abre el marcador telefónico", "Abre el navegador", "Abre Instagram", "No existe"], correcta: 0 }] },
      { titulo: "Habilidades Técnicas", duracion: "12 min", contenido: "Agrupa tus conocimientos en etiquetas visuales claras (HTML5, CSS3, JavaScript).", puntos: ["Badges de skills", "Honestidad en nivel", "Diseño limpio"], codigo: "<span>HTML5</span> • <span>CSS3</span> • <span>JS</span>", actividad: "Lista 3 habilidades usando etiquetas <span>.", validador: ["<span>", "</span>"], pista: "Agrega etiquetas <span>...</span>.", quiz: [{ pregunta: "¿Por qué evitar barras de '99% en JavaScript' siendo principiante?", opciones: ["Se ven poco realistas para quien evalúa", "No se pueden hacer en CSS", "Ocupan mucha memoria", "HTML las prohíbe"], correcta: 0 }, { pregunta: "¿Qué es mejor mostrar junto a tus skills?", opciones: ["Proyectos donde las hayas aplicado", "Memes", "Calificaciones del colegio", "Fondo animado"], correcta: 0 }] },
      { titulo: "Lanzamiento Final", duracion: "12 min", contenido: "¡Felicidades! Actualiza tu portafolio cada vez que termines un nuevo reto.", puntos: ["Revisión de enlaces", "Compartir en redes", "Mejora continua"], codigo: "<h2>¡Portafolio Listo! 🚀</h2>", actividad: "Crea un cierre con <h2>, <p> y un enlace <a>.", validador: ["<h2>", "<p>", "<a"], pista: "Incluye <h2>, <p> y <a>.", quiz: [{ pregunta: "¿Qué debes probar antes de enviar el enlace de tu portafolio?", opciones: ["Que todos los enlaces y demos abran bien en móvil", "Nada", "Cambiarle el nombre al archivo", "Poner contraseña"], correcta: 0 }, { pregunta: "¿Cuándo conviene actualizar tu portafolio?", opciones: ["Cada vez que termines un proyecto relevante", "Solo cada 5 años", "Nunca", "Solo en enero"], correcta: 0 }] }
    ]
  }
};
const FIREBASE_DB_URL = ""; // Opcional: pega aquí tu URL de Firebase Realtime Database

const coloresModulo = {
  html: "#ff6b2c", css: "#1a8cff", js: "#e5a000", ux: "#8b5cf6",
  qa: "#12b76a", datos: "#0891b2", proyecto: "#db2777", portafolio: "#2563eb"
};

const recursosData = [
  { cat: "HTML", titulo: "Estructura Base HTML5", desc: "Plantilla mínima para cualquier página.", code: "<!DOCTYPE html>\n<html lang='es'>\n<head><title>Mi Web</title></head>\n<body><h1>Hola</h1></body>\n</html>" },
  { cat: "CSS", titulo: "Centrar con Flexbox", desc: "Centra cualquier caja vertical y horizontalmente.", code: ".centro {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n}" },
  { cat: "CSS", titulo: "Tarjeta Moderna", desc: "Bordes suaves y sombra elegante.", code: ".card {\n  background: #fff;\n  border-radius: 16px;\n  padding: 16px;\n  box-shadow: 0 8px 24px rgba(0,0,0,0.08);\n}" },
  { cat: "JS", titulo: "Evento de Clic", desc: "Ejecuta código al tocar un botón.", code: "btn.addEventListener('click', () => {\n  alert('¡Clic!');\n});" },
  { cat: "JS", titulo: "Guardar en localStorage", desc: "Guarda y lee datos en el navegador.", code: "localStorage.setItem('clave', 'valor');\nconst dato = localStorage.getItem('clave');" },
  { cat: "UX", titulo: "Botón Táctil Accesible", desc: "Tamaño mínimo cómodo para pulgares en móvil.", code: ".btn {\n  min-height: 44px;\n  padding: 10px 18px;\n  border-radius: 10px;\n}" },
  { cat: "QA", titulo: "Checklist antes de publicar", desc: "Revisa estos 3 puntos en tu celular.", code: "1. ¿Funciona sin scroll horizontal?\n2. ¿Todos los botones responden?\n3. ¿La consola está sin errores?" },
  { cat: "Datos", titulo: "Leer y Guardar JSON", desc: "Convierte objetos JS para guardarlos en localStorage.", code: "localStorage.setItem('u', JSON.stringify({ xp: 10 }));\nconst u = JSON.parse(localStorage.getItem('u'));" },
  { cat: "Portafolio", titulo: "Enlace de Contacto Directo", desc: "Permite que te escriban por correo con un toque.", code: "<a href='mailto:tu@correo.com'>Contáctame</a>" }
];

const glosarioTech = [
  ["DOM", "Representación en árbol del HTML que JavaScript puede leer y modificar."],
  ["Flexbox", "Sistema de CSS para alinear elementos en filas o columnas fácilmente."],
  ["Media Query", "Regla @media en CSS que adapta el diseño al tamaño de pantalla."],
  ["JSON", "Formato de texto ligero para guardar o intercambiar datos en pares clave-valor."],
  ["localStorage", "Almacenamiento del navegador que guarda datos sin que se borren al cerrar."],
  ["Bug", "Error o fallo inesperado en el funcionamiento de una aplicación."],
  ["MVP", "Producto Mínimo Viable: primera versión funcional con lo esencial."],
  ["HTML Semántico", "Uso de etiquetas con significado claro (<header>, <main>, <article>)."]
];

let moduloActual = "html";
let leccionActual = 0;
let filtroRecurso = "Todos";
let filtroCursoTab = "todos";
let confirmarReinicio = false;
let quizParcial = {};

let progreso = JSON.parse(localStorage.getItem("tecnologia-v2-progreso") || "{}");
let retosCompletados = JSON.parse(localStorage.getItem("tecnologia-v2-retos") || "{}");
let quizCompletados = JSON.parse(localStorage.getItem("tecnologia-v2-quiz") || "{}");
let proyectosFinales = JSON.parse(localStorage.getItem("tecnologia-v2-proyectos") || "{}");
let borradoresEditor = JSON.parse(localStorage.getItem("tecnologia-v2-borradores") || "{}");
let apuntesGuardados = JSON.parse(localStorage.getItem("tecnologia-v2-apuntes") || "{}");
let stats = JSON.parse(localStorage.getItem("tecnologia-v2-stats") || '{"xp":0,"racha":1,"ultimoDia":""}');
let flashRecord = Number(localStorage.getItem("tecnologia-v2-flash-record") || 0);
let sonidoActivo = localStorage.getItem("tecnologia-v2-sonido") !== "off";

function esc(txt) {
  return String(txt).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function guardarEstado() {
  localStorage.setItem("tecnologia-v2-progreso", JSON.stringify(progreso));
  localStorage.setItem("tecnologia-v2-retos", JSON.stringify(retosCompletados));
  localStorage.setItem("tecnologia-v2-quiz", JSON.stringify(quizCompletados));
  localStorage.setItem("tecnologia-v2-proyectos", JSON.stringify(proyectosFinales));
  localStorage.setItem("tecnologia-v2-stats", JSON.stringify(stats));
}

function cambiarVista(nombre) {
  document.querySelectorAll(".vista").forEach(v => v.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  const vista = document.getElementById("vista-" + nombre);
  const btn = document.querySelector('.nav-btn[data-vista="' + nombre + '"]');
  if (vista) vista.classList.add("active");
  if (btn) btn.classList.add("active");
  if (nombre === "inicio") renderInicio();
  if (nombre === "cursos") renderCursos();
  if (nombre === "estudio") renderEstudio();
  if (nombre === "recursos") renderRecursos();
  if (nombre === "logros") renderLogros();
}

function obtenerNivel(xp) {
  if (xp >= 1000) return "Creador Pro";
  if (xp >= 500) return "Constructor";
  if (xp >= 200) return "Explorador";
  return "Novato";
}

function actualizarHeaderStats() {
  document.getElementById("badge-xp").textContent = stats.xp;
  document.getElementById("badge-racha").textContent = stats.racha;
  document.getElementById("badge-nivel").textContent = "Nivel: " + obtenerNivel(stats.xp);
}
const hoyFecha = () => new Date().toISOString().slice(0, 10);

function cargarMisiones() {
  const saved = JSON.parse(localStorage.getItem("tecnologia-v2-misiones") || "null");
  if (saved && saved.fecha === hoyFecha()) return saved;
  return { fecha: hoyFecha(), reto: false, quiz: false, leccion: false, cobrado: false };
}
let misionesHoy = cargarMisiones();
function guardarMisiones() {
  localStorage.setItem("tecnologia-v2-misiones", JSON.stringify(misionesHoy));
}

function infoRango(xp) {
  if (xp >= 1000) return { actual: "Creador Pro", sig: "Máximo", meta: 1000, pct: 100 };
  if (xp >= 500) return { actual: "Constructor", sig: "Creador Pro", meta: 1000, pct: Math.round(((xp - 500) / 500) * 100) };
  if (xp >= 200) return { actual: "Explorador", sig: "Constructor", meta: 500, pct: Math.round(((xp - 200) / 300) * 100) };
  return { actual: "Novato", sig: "Explorador", meta: 200, pct: Math.round((xp / 200) * 100) };
}

function reclamarBonoMisiones() {
  if (misionesHoy.reto && misionesHoy.quiz && misionesHoy.leccion && !misionesHoy.cobrado) {
    misionesHoy.cobrado = true;
    guardarMisiones();
    sumarXP(30, "🎁 ¡Bono de Misiones Diarias! +30 XP");
    renderInicio();
  }
}

function renderInicio() {
  const total = Object.keys(modulos).length * 5;
  const hechas = Object.keys(progreso).length;
  const pct = Math.round((hechas / total) * 100);

  document.getElementById("progreso-porcentaje").textContent = pct + "%";
  document.getElementById("progreso-texto").textContent = `${hechas} de ${total} lecciones`;
  document.getElementById("progreso-ring").style.background =
    `conic-gradient(#f5b400 ${pct * 3.6}deg, rgba(255,255,255,0.2) 0deg)`;

  const vista = document.getElementById("vista-inicio");
  let nivelBox = document.getElementById("nivel-barra-box");
  if (!nivelBox) {
    nivelBox = document.createElement("div");
    nivelBox.id = "nivel-barra-box";
    nivelBox.className = "nivel-box";
    vista.querySelector(".hero-card").insertAdjacentElement("afterend", nivelBox);
  }
  const r = infoRango(stats.xp);
  nivelBox.innerHTML = `
    <div class="nivel-head">
      <strong>🏅 Rango: ${r.actual}</strong>
      <span class="muted">${stats.xp >= 1000 ? "¡Rango máximo alcanzado!" : `${stats.xp} / ${r.meta} XP para ${r.sig}`}</span>
    </div>
    <div class="bar-bg"><div class="bar-fill" style="width:${r.pct}%;background:var(--gold);"></div></div>
  `;

  const mod = modulos[moduloActual];
  const lec = mod.lecciones[leccionActual];
  document.getElementById("continuar-card").innerHTML = `
    <p><strong>${mod.ico} ${mod.nombre}</strong> — ${esc(lec.titulo)}</p>
    <p class="muted" style="margin:6px 0 12px;">${esc(lec.contenido)}</p>
    <button class="btn-primary" onclick="abrirEstudio('${moduloActual}', ${leccionActual})">Continuar →</button>
  `;

  document.getElementById("reto-dia-card").innerHTML = `
    <p><strong>${esc(lec.actividad)}</strong></p>
    <p class="muted" style="margin:6px 0 12px;">Valida tu código desde cero para ganar +20 XP.</p>
    <button class="btn-secondary" onclick="abrirEstudio('${moduloActual}', ${leccionActual}, 'editor')">Ir al editor →</button>
  `;

  let misBox = document.getElementById("misiones-card");
  if (!misBox) {
    misBox = document.createElement("div");
    misBox.id = "misiones-card";
    misBox.className = "card";
    misBox.style.marginBottom = "18px";
    vista.querySelector(".grid-2").insertAdjacentElement("afterend", misBox);
  }
  const listas = misionesHoy.reto && misionesHoy.quiz && misionesHoy.leccion;
  misBox.innerHTML = `
    <div class="card-head"><h2>🎯 Misiones de Hoy</h2><span class="tag-gold">+30 XP extra</span></div>
    <div class="misiones-list">
      <div class="mision-item ${misionesHoy.reto ? "done" : ""}"><span>💻 Supera 1 reto en el editor</span><strong>${misionesHoy.reto ? "✅" : "⏳"}</strong></div>
      <div class="mision-item ${misionesHoy.quiz ? "done" : ""}"><span>✅ Acerta 1 pregunta de Quiz</span><strong>${misionesHoy.quiz ? "✅" : "⏳"}</strong></div>
      <div class="mision-item ${misionesHoy.leccion ? "done" : ""}"><span>🎓 Completa 1 lección</span><strong>${misionesHoy.leccion ? "✅" : "⏳"}</strong></div>
    </div>
    ${misionesHoy.cobrado
      ? `<span class="tag-soft">✔ Bono de hoy reclamado</span>`
      : `<button class="btn-primary" ${listas ? "" : "disabled style='opacity:0.5;cursor:not-allowed;'"} onclick="reclamarBonoMisiones()">🎁 Reclamar +30 XP</button>`}
  `;

  let flashBox = document.getElementById("reto-flash-card");
  if (!flashBox) {
    flashBox = document.createElement("div");
    flashBox.id = "reto-flash-card";
    flashBox.className = "card";
    flashBox.style.marginBottom = "18px";
    misBox.insertAdjacentElement("afterend", flashBox);
  }
  if (!flashTimer || flashTiempo <= 0) {
    flashBox.innerHTML = `
      <div class="card-head"><h2>⚡ Desafío Contrareloj (60s)</h2><span class="tag-soft">🏆 Récord: ${flashRecord}</span></div>
      <p class="muted" style="margin-bottom:10px;">Responde preguntas aleatorias de los 8 cursos antes que acabe el tiempo (+2 XP por acierto).</p>
      <button class="btn-primary" onclick="iniciarFlash()">▶ Iniciar Desafío 60s</button>
    `;
  }

  document.getElementById("inicio-cursos-grid").innerHTML = Object.keys(modulos).map(k => {
    const m = modulos[k];
    const col = coloresModulo[k] || "#1a6dff";
    return `<div class="curso-mini" style="background:linear-gradient(135deg,${col},${col}cc);color:#fff;border:none;" onclick="abrirEstudio('${k}', 0)">
      <div class="ico">${m.ico}</div><strong>${m.nombre}</strong>
      <small style="color:rgba(255,255,255,0.9);">${m.titulo}</small>
    </div>`;
  }).join("");
}

function renderCursos(filtro = "") {
  const grid = document.getElementById("cursos-grid");
  const totalHechas = Object.keys(progreso).length;
  const totalProy = Object.keys(proyectosFinales).length;
  let statsBar = document.getElementById("cursos-stats-bar");
  if (!statsBar) {
    statsBar = document.createElement("div");
    statsBar.id = "cursos-stats-bar";
    grid.insertAdjacentElement("beforebegin", statsBar);
  }
  statsBar.innerHTML = `
    <div class="cursos-stats"><span>📚 Lecciones: ${totalHechas}/40</span><span>🧪 Proyectos finales: ${totalProy}/8</span></div>
    <div class="recursos-filtros">
      ${[["todos","Todos"],["encurso","En curso"],["completados","Completados"],["nuevos","Sin empezar"]].map(([id, txt]) =>
        `<button class="l-pill ${filtroCursoTab === id ? "active" : ""}" onclick="filtroCursoTab='${id}';renderCursos();">${txt}</button>`
      ).join("")}
    </div>
  `;

  const q = filtro.trim().toLowerCase();
  const keys = Object.keys(modulos).filter(k => {
    const m = modulos[k];
    const hechas = m.lecciones.filter((_, i) => progreso[k + "-" + i]).length;
    if (!q) {
      if (filtroCursoTab === "encurso" && (hechas === 0 || hechas === 5)) return false;
      if (filtroCursoTab === "completados" && hechas < 5) return false;
      if (filtroCursoTab === "nuevos" && hechas > 0) return false;
      return true;
    }
    return m.nombre.toLowerCase().includes(q) || m.titulo.toLowerCase().includes(q) ||
      m.lecciones.some(l => l.titulo.toLowerCase().includes(q) || l.contenido.toLowerCase().includes(q));
  });

  if (!keys.length) {
    grid.innerHTML = `<p class="muted">No hay cursos en esta categoría.</p>`;
    return;
  }

  grid.innerHTML = keys.map(k => {
    const m = modulos[k];
    const col = coloresModulo[k] || "#1a6dff";
    const hechas = m.lecciones.filter((_, i) => progreso[k + "-" + i]).length;
    const pct = Math.round((hechas / m.lecciones.length) * 100);
    return `<div class="curso-card" style="border-top:5px solid ${col};">
      <div class="card-head"><h2>${m.ico} ${m.nombre}</h2><span class="tag-soft">${hechas}/5</span></div>
      <p class="muted">${m.titulo}</p>
      <div class="bar-bg"><div class="bar-fill" style="width:${pct}%"></div></div>
      <button class="btn-primary" onclick="abrirEstudio('${k}', 0)">Estudiar →</button>
    </div>`;
  }).join("");
}

function abrirEstudio(modKey, lecIdx = 0, subtab = "teoria") {
  moduloActual = modKey;
  leccionActual = lecIdx;
  cambiarVista("estudio");
  activarSubtab(subtab);
}

function activarSubtab(tab) {
  document.querySelectorAll(".subtab-btn").forEach(b => b.classList.toggle("active", b.dataset.subtab === tab));
  document.querySelectorAll(".subpanel").forEach(p => p.classList.remove("active"));
  const panel = document.getElementById("panel-" + tab);
  if (panel) panel.classList.add("active");
}
function renderEstudio() {
  const mod = modulos[moduloActual];
  const lec = mod.lecciones[leccionActual];
  const key = moduloActual + "-" + leccionActual;

  document.getElementById("estudio-modulo-tag").textContent = mod.tag;
  document.getElementById("estudio-modulo-titulo").textContent = mod.nombre + ": " + lec.titulo;

  document.getElementById("estudio-lecciones-pills").innerHTML = mod.lecciones.map((l, i) => {
    const done = progreso[moduloActual + "-" + i] ? "done" : "";
    const active = i === leccionActual ? "active" : "";
    return `<button class="l-pill ${done} ${active}" onclick="abrirEstudio('${moduloActual}', ${i})">L${i + 1}${done ? " ✔" : ""}</button>`;
  }).join("");

  document.getElementById("panel-teoria").innerHTML = `
    <span class="tag-gold">⏱ ${lec.duracion}</span>
    <p style="margin-top:10px;">${esc(lec.contenido)}</p>
    <ul class="puntos-list">${lec.puntos.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    <details style="margin-top:14px;">
      <summary style="cursor:pointer;font-weight:700;color:var(--primary);">👀 Ver código de ejemplo</summary>
      <pre style="background:#0d1526;color:#dce8ff;padding:10px;border-radius:8px;margin-top:8px;overflow-x:auto;font-size:12px;">${esc(lec.codigo)}</pre>
    </details>
    <div style="margin-top:16px;">
      <strong>📝 Mis Apuntes</strong>
      <textarea id="apuntes-leccion" class="editor-area" style="min-height:90px;background:var(--surface-2);color:var(--text);" placeholder="Escribe tus notas o resumen de esta lección..."></textarea>
    </div>
  `;
  const taApuntes = document.getElementById("apuntes-leccion");
  taApuntes.value = apuntesGuardados[key] || "";
  taApuntes.addEventListener("input", () => {
    apuntesGuardados[key] = taApuntes.value;
    localStorage.setItem("tecnologia-v2-apuntes", JSON.stringify(apuntesGuardados));
  });

  const retoYa = retosCompletados[key];
  const atajos = ["<h1></h1>", "<p></p>", "<div></div>", "<style></style>", "<script></script>", "{ }", "\"\""];
  document.getElementById("panel-editor").innerHTML = `
    <div class="reto-box">
      <strong>🎯 Reto práctico:</strong> ${esc(lec.actividad)}
      ${retoYa ? "<span class='tag-soft' style='margin-left:6px;'>✔ Superado</span>" : ""}
    </div>
    <div class="quick-tags">
      ${atajos.map(t => `<button class="q-tag" onclick='insertarTag(${JSON.stringify(t)})'>${esc(t)}</button>`).join("")}
    </div>
    <textarea id="codigo-editor" class="editor-area" placeholder="Escribe aquí tu código desde cero..."></textarea>
    <div style="display:flex;gap:8px;flex-wrap:wrap;">
      <button class="btn-secondary" onclick="actualizarPreview()">▶ Ver resultado</button>
      <button class="btn-primary" onclick="validarReto()">✔ Verificar reto (+20 XP)</button>
    </div>
    <div id="reto-feedback" class="reto-feedback"></div>
    <iframe id="codigo-preview" class="preview-frame" title="Vista previa"></iframe>
  `;
  const ed = document.getElementById("codigo-editor");
  if (borradoresEditor[key]) ed.value = borradoresEditor[key];
  ed.addEventListener("input", () => {
    borradoresEditor[key] = ed.value;
    localStorage.setItem("tecnologia-v2-borradores", JSON.stringify(borradoresEditor));
  });
  actualizarPreview();

  document.getElementById("panel-quiz").innerHTML = lec.quiz.map((q, qIdx) => `
    <div class="quiz-bloque" id="quiz-q-${qIdx}" style="margin-bottom:16px;">
      <p><strong>${qIdx + 1}. ${esc(q.pregunta)}</strong></p>
      ${q.opciones.map((op, opIdx) => `<button class="quiz-opcion" onclick="responderQuiz(this, ${qIdx}, ${opIdx})">${esc(op)}</button>`).join("")}
    </div>
  `).join("") + `<button id="btn-reintentar-quiz" class="btn-secondary">🔄 Reintentar quiz</button>`;

  document.getElementById("btn-reintentar-quiz").addEventListener("click", () => {
    delete quizParcial[key];
    renderEstudio();
    activarSubtab("quiz");
  });

  actualizarEstadoEstudio();
}

function renderRecursos() {
  const cats = ["Todos", "HTML", "CSS", "JS", "UX", "QA", "Datos", "Portafolio"];
  document.getElementById("recursos-filtro").innerHTML = cats.map(c =>
    `<button class="l-pill ${filtroRecurso === c ? "active" : ""}" onclick="filtroRecurso='${c}';renderRecursos();">${c}</button>`
  ).join("");

  const lista = recursosData.filter(r => filtroRecurso === "Todos" || r.cat === filtroRecurso);
  document.getElementById("recursos-grid").innerHTML = lista.map((r, idx) => `
    <div class="card recurso-card">
      <div class="card-head"><strong>${r.titulo}</strong><span class="tag-soft">${r.cat}</span></div>
      <p class="muted">${r.desc}</p>
      <pre>${esc(r.code)}</pre>
      <button class="btn-secondary" onclick="copiarRecurso(${idx})">📋 Copiar código</button>
    </div>
  `).join("");

  const vr = document.getElementById("vista-recursos");
  let gBox = document.getElementById("glosario-box");
  if (!gBox) {
    gBox = document.createElement("div");
    gBox.id = "glosario-box";
    gBox.className = "card";
    gBox.style.marginTop = "18px";
    vr.appendChild(gBox);
  }
  gBox.innerHTML = `
    <div class="card-head"><h2>📖 Glosario Tech</h2><span class="tag-soft">${glosarioTech.length} términos</span></div>
    <div class="misiones-list">
      ${glosarioTech.map(([t, d]) => `<div class="mision-item" style="display:block;"><strong>${t}:</strong> <span class="muted">${d}</span></div>`).join("")}
    </div>
  `;
  }

    let flashTimer = null;
let flashTiempo = 60;
let flashPuntos = 0;
let flashPool = [];
let flashActual = null;

function tocarSonido(tipo) {
  if (!sonidoActivo) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = tipo === "err" ? "sawtooth" : "sine";
    osc.frequency.setValueAtTime(tipo === "err" ? 210 : 580, ctx.currentTime);
    if (tipo !== "err") osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.start();
    osc.stop(ctx.currentTime + 0.19);
  } catch (e) {}
}

function insertarTag(tag) {
  const ed = document.getElementById("codigo-editor");
  if (!ed) return;
  const ini = ed.selectionStart || 0;
  const fin = ed.selectionEnd || 0;
  ed.value = ed.value.slice(0, ini) + tag + ed.value.slice(fin);
  ed.focus();
  ed.selectionStart = ed.selectionEnd = ini + tag.length;
  actualizarPreview();
}

function actualizarEstadoEstudio() {
  const key = moduloActual + "-" + leccionActual;
  const rOk = !!retosCompletados[key];
  const qOk = !!quizCompletados[key];
  const reqBox = document.getElementById("estado-requisitos");
  if (reqBox) {
    reqBox.innerHTML = `
      <span class="req-badge ${rOk ? "ok" : ""}">Reto: ${rOk ? "✅ Listo" : "⏳ Pendiente"}</span>
      <span class="req-badge ${qOk ? "ok" : ""}">Quiz: ${qOk ? "✅ Listo" : "⏳ Pendiente"}</span>
    `;
  }
  const btnComp = document.getElementById("btn-completar-leccion");
  if (btnComp) btnComp.textContent = progreso[key] ? "✔ Lección completada" : "✔ Completar lección (+25 XP)";
}

function sumarXP(cantidad, mensaje) {
  tocarSonido("ok");
  const nivelAntes = obtenerNivel(stats.xp);
  stats.xp += cantidad;
  const hoy = hoyFecha();
  if (stats.ultimoDia && stats.ultimoDia !== hoy) {
    const ayer = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    stats.racha = stats.ultimoDia === ayer ? stats.racha + 1 : 1;
  }
  stats.ultimoDia = hoy;
  guardarEstado();
  actualizarHeaderStats();
  lanzarConfeti();
  sincronizarFirebase();
  const nivelNuevo = obtenerNivel(stats.xp);
  mostrarToast(nivelNuevo !== nivelAntes ? `🎉 ¡Subiste a ${nivelNuevo}!` : mensaje);
}

function actualizarPreview() {
  const ed = document.getElementById("codigo-editor");
  const frame = document.getElementById("codigo-preview");
  if (ed && frame) frame.srcdoc = ed.value;
}

function validarReto() {
  const ed = document.getElementById("codigo-editor");
  const fb = document.getElementById("reto-feedback");
  if (!ed || !fb) return;
  actualizarPreview();

  const texto = ed.value.trim();
  if (!texto) {
    tocarSonido("err");
    fb.className = "reto-feedback err";
    fb.textContent = "✏️ El editor está vacío. Escribe tu código primero.";
    return;
  }

  const lec = modulos[moduloActual].lecciones[leccionActual];
  const code = texto.toLowerCase();
  const faltantes = lec.validador.filter(v => !code.includes(v.toLowerCase()));

  if (faltantes.length === 0) {
    fb.className = "reto-feedback ok";
    fb.textContent = "✅ ¡Reto superado! Tu código cumple con todo.";
    if (!misionesHoy.reto) { misionesHoy.reto = true; guardarMisiones(); }
    const key = moduloActual + "-" + leccionActual;
    if (!retosCompletados[key]) {
      retosCompletados[key] = true;
      sumarXP(20, "⚡ +20 XP por superar el reto");
    } else {
      tocarSonido("ok");
    }
    actualizarEstadoEstudio();
  } else {
    tocarSonido("err");
    fb.className = "reto-feedback err";
    fb.textContent = "❌ Aún falta algo. Pista: " + lec.pista;
  }
}

function responderQuiz(btn, qIdx, opIdx) {
  const lec = modulos[moduloActual].lecciones[leccionActual];
  const key = moduloActual + "-" + leccionActual;
  const q = lec.quiz[qIdx];
  const bloque = document.getElementById("quiz-q-" + qIdx);
  const botones = bloque.querySelectorAll(".quiz-opcion");

  if (opIdx === q.correcta) {
    botones.forEach(b => b.disabled = true);
    btn.classList.add("correcta");
    tocarSonido("ok");
    if (!misionesHoy.quiz) { misionesHoy.quiz = true; guardarMisiones(); }
    if (!quizParcial[key]) quizParcial[key] = {};
    quizParcial[key][qIdx] = true;

    if (Object.keys(quizParcial[key]).length >= lec.quiz.length) {
      if (!quizCompletados[key]) {
        quizCompletados[key] = true;
        sumarXP(15, "✅ ¡Quiz aprobado! +15 XP");
      } else {
        mostrarToast("✅ Quiz completado");
      }
      actualizarEstadoEstudio();
    } else {
      mostrarToast(`✅ ¡Bien! Responde la pregunta ${qIdx === 0 ? 2 : 1}`);
    }
  } else {
    tocarSonido("err");
    btn.classList.add("incorrecta");
    btn.disabled = true;
    if (!bloque.querySelector(".quiz-pista")) {
      const p = document.createElement("p");
      p.className = "quiz-pista";
      p.textContent = "💡 Pista: " + lec.contenido;
      bloque.appendChild(p);
    }
    mostrarToast("❌ Incorrecto, revisa la pista");
  }
}

function armarPoolFlash() {
  const lista = [];
  Object.keys(modulos).forEach(k => {
    modulos[k].lecciones.forEach(l => l.quiz.forEach(q => lista.push({ mod: modulos[k].nombre, q })));
  });
  return lista.sort(() => Math.random() - 0.5);
}

function iniciarFlash() {
  clearInterval(flashTimer);
  flashTiempo = 60;
  flashPuntos = 0;
  flashPool = armarPoolFlash();
  siguientePreguntaFlash();
  flashTimer = setInterval(() => {
    flashTiempo--;
    const tEl = document.getElementById("flash-tiempo");
    if (tEl) tEl.textContent = flashTiempo + "s";
    if (flashTiempo <= 0) finalizarFlash();
  }, 1000);
}

function siguientePreguntaFlash() {
  if (!flashPool.length) flashPool = armarPoolFlash();
  flashActual = flashPool.pop();
  const box = document.getElementById("reto-flash-card");
  if (!box) return;
  box.innerHTML = `
    <div class="card-head">
      <h2>⚡ Contrareloj (${flashActual.mod})</h2>
      <span class="tag-gold">⏱ <strong id="flash-tiempo">${flashTiempo}s</strong> • ✔ ${flashPuntos}</span>
    </div>
    <p style="margin-bottom:8px;"><strong>${esc(flashActual.q.pregunta)}</strong></p>
    ${flashActual.q.opciones.map((op, i) => `<button class="quiz-opcion" onclick="responderFlash(${i})">${esc(op)}</button>`).join("")}
  `;
}

function responderFlash(idx) {
  if (!flashActual || flashTiempo <= 0) return;
  if (idx === flashActual.q.correcta) { flashPuntos++; tocarSonido("ok"); }
  else { tocarSonido("err"); }
  siguientePreguntaFlash();
}

function finalizarFlash() {
  clearInterval(flashTimer);
  if (flashPuntos > flashRecord) {
    flashRecord = flashPuntos;
    localStorage.setItem("tecnologia-v2-flash-record", String(flashRecord));
  }
  if (flashPuntos > 0) sumarXP(flashPuntos * 2, `⚡ ¡${flashPuntos} aciertos! +${flashPuntos * 2} XP`);
  renderInicio();
}

const proyectosModulo = {
  html: { reto: "Crea una mini página con <header>, <h1>, <ul>, <li> y <a>.", reqs: ["<header>", "<h1>", "<ul>", "<li>", "<a"], pista: "Usa header, h1, lista ul/li y enlace a." },
  css: { reto: "Crea un <style> con display:flex, gap, padding y border-radius.", reqs: ["<style>", "flex", "gap:", "padding:", "border-radius:"], pista: "Combina flexbox, padding y border-radius en <style>." },
  js: { reto: "Crea un <script> con const, una function, un if y getElementById.", reqs: ["<script>", "const ", "function", "if", "getElementById"], pista: "Une variables, función, condición y DOM." },
  ux: { reto: "Crea un título <h2> y 2 <button> con background, color y min-height:44px.", reqs: ["<h2>", "<button", "background", "color", "44px"], pista: "Cuida jerarquía, contraste y tamaño táctil." },
  qa: { reto: "Crea un <form> con <input required>, <h3> de reporte y console.log.", reqs: ["<form>", "required", "<h3>", "console.log"], pista: "Une validación HTML, reporte y consola." },
  datos: { reto: "Crea una <table> y un <script> con JSON.stringify y localStorage.", reqs: ["<table>", "<script>", "JSON.stringify", "localStorage"], pista: "Combina tabla HTML con JSON y localStorage." },
  proyecto: { reto: "Crea una tarjeta <div> con <h3>, <p> y <button onclick='...'>.", reqs: ["<div", "<h3>", "<p>", "<button", "onclick"], pista: "Tarjeta completa con acción al clic." },
  portafolio: { reto: "Crea un <article> con <h1>, <p>, <span> y <a href='mailto:...'>.", reqs: ["<article>", "<h1>", "<p>", "<span>", "mailto:"], pista: "Presentación, proyecto, skills y contacto." }
};

function abrirProyectoFinal(modKey) {
  const box = document.getElementById("proyecto-final-box");
  const p = proyectosModulo[modKey];
  const m = modulos[modKey];
  box.innerHTML = `
    <div class="card" style="margin-bottom:16px;border:2px solid var(--gold);">
      <div class="card-head"><h3>🧪 Proyecto Final: ${m.ico} ${m.nombre}</h3><span class="tag-gold">+50 XP</span></div>
      <p style="margin-bottom:8px;">${esc(p.reto)}</p>
      <textarea id="pf-editor" class="editor-area" placeholder="Escribe aquí tu proyecto integrador..."></textarea>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button class="btn-primary" onclick="validarProyectoFinal('${modKey}')">✔ Entregar Proyecto</button>
        <button class="btn-secondary" onclick="document.getElementById('proyecto-final-box').innerHTML=''">Cerrar</button>
      </div>
      <div id="pf-feedback" class="reto-feedback"></div>
    </div>
  `;
}

function validarProyectoFinal(modKey) {
  const ed = document.getElementById("pf-editor");
  const fb = document.getElementById("pf-feedback");
  const p = proyectosModulo[modKey];
  const code = (ed ? ed.value : "").toLowerCase();
  const faltan = p.reqs.filter(r => !code.includes(r.toLowerCase()));
  if (faltan.length === 0) {
    proyectosFinales[modKey] = true;
    guardarEstado();
    sumarXP(50, "🎓 ¡Proyecto aprobado! Certificado desbloqueado (+50 XP)");
    document.getElementById("proyecto-final-box").innerHTML = "";
    renderLogros();
  } else {
    tocarSonido("err");
    fb.className = "reto-feedback err";
    fb.textContent = "❌ Aún falta algo. Pista: " + p.pista;
  }
}

function obtenerLiga(xp) {
  if (xp >= 800) return "💎 Diamante";
  if (xp >= 400) return "🥇 Oro";
  if (xp >= 150) return "🥈 Plata";
  return "🥉 Bronce";
}

function obtenerUidLocal() {
  let uid = localStorage.getItem("tecnologia-v2-uid");
  if (!uid) { uid = "u_" + Math.random().toString(36).slice(2, 10); localStorage.setItem("tecnologia-v2-uid", uid); }
  return uid;
}

async function sincronizarFirebase() {
  if (!FIREBASE_DB_URL) return;
  const nombre = (document.getElementById("nombre-usuario")?.textContent || "Estudiante").trim();
  try {
    await fetch(`${FIREBASE_DB_URL}/ranking/${obtenerUidLocal()}.json`, {
      method: "PUT", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre, xp: stats.xp, nivel: obtenerNivel(stats.xp) })
    });
  } catch (e) {}
}

async function renderRanking() {
  const vista = document.getElementById("vista-logros");
  if (!vista) return;
  let box = document.getElementById("ranking-card");
  if (!box) {
    box = document.createElement("div");
    box.id = "ranking-card"; box.className = "card"; box.style.marginTop = "20px";
    const backup = vista.querySelector(".backup-card");
    if (backup) backup.insertAdjacentElement("beforebegin", box); else vista.appendChild(box);
  }
  const miNombre = (document.getElementById("nombre-usuario")?.textContent || "Tú").trim();
  let lista = [
    { nombre: "Camila R.", xp: 420 }, { nombre: "Mateo G.", xp: 260 },
    { nombre: "Sofía L.", xp: 150 }, { nombre: "Andrés P.", xp: 95 },
    { nombre: "Valeria M.", xp: 40 }, { nombre: miNombre + " (Tú)", xp: stats.xp, esTu: true }
  ];
  let modo = "Liga simulada";
  if (FIREBASE_DB_URL) {
    modo = "Global en vivo";
    await sincronizarFirebase();
    try {
      const res = await fetch(`${FIREBASE_DB_URL}/ranking.json`);
      const data = await res.json();
      if (data) {
        const miUid = obtenerUidLocal();
        lista = Object.entries(data).map(([id, u]) => ({
          nombre: u.nombre + (id === miUid ? " (Tú)" : ""), xp: Number(u.xp || 0), esTu: id === miUid
        }));
      }
    } catch (e) {}
  }
  lista.sort((a, b) => b.xp - a.xp);
  box.innerHTML = `
    <div class="card-head"><h3>🏆 Ranking • ${obtenerLiga(stats.xp)}</h3><span class="tag-soft">${modo}</span></div>
    <div class="misiones-list">
      ${lista.slice(0, 10).map((u, i) => `<div class="mision-item ${u.esTu ? "done" : ""}" style="${u.esTu ? "font-weight:700;" : ""}"><span>#${i + 1} ${esc(u.nombre)}</span><strong>⚡ ${u.xp} XP</strong></div>`).join("")}
    </div>
  `;
}

function renderLogros() {
  const hechas = Object.keys(progreso).length;
  const retos = Object.keys(retosCompletados).length;
  const insignias = [
    { ico: "🌱", titulo: "Primer Paso", desc: "Completa 1 lección", ok: hechas >= 1 },
    { ico: "⚡", titulo: "Manos al Código", desc: "Supera 3 retos en editor", ok: retos >= 3 },
    { ico: "🔥", titulo: "Constancia", desc: "Alcanza 150 XP", ok: stats.xp >= 150 },
    { ico: "👑", titulo: "Graduado", desc: "Completa 20 lecciones", ok: hechas >= 20 }
  ];
  document.getElementById("logros-badges-grid").innerHTML = insignias.map(b => `
    <div class="badge-card ${b.ok ? "unlocked" : ""}"><div class="ico">${b.ico}</div><strong>${b.titulo}</strong><p class="muted">${b.desc}</p></div>
  `).join("");
  document.getElementById("certificados-grid").innerHTML = Object.keys(modulos).map(k => {
    const m = modulos[k];
    const comp = m.lecciones.filter((_, i) => progreso[k + "-" + i]).length;
    const listo = comp === m.lecciones.length;
    const proyOk = !!proyectosFinales[k];
    let accion = `<span class="tag-soft">Completa 5/5 lecciones</span>`;
    if (listo && !proyOk) accion = `<button class="btn-secondary" onclick="abrirProyectoFinal('${k}')">🧪 Hacer Proyecto Final</button>`;
    if (listo && proyOk) accion = `<button class="btn-primary" onclick="descargarCertificado('${k}')">🎓 Descargar PNG</button>`;
    return `<div class="card"><strong>${m.ico} ${m.nombre}</strong><p class="muted" style="margin:6px 0 10px;">${comp}/5 lecciones ${proyOk ? "• Proyecto ✔" : ""}</p>${accion}</div>`;
  }).join("");
  renderRanking();
}

function descargarCertificado(modKey) {
  const canvas = document.getElementById("cert-canvas");
  const ctx = canvas.getContext("2d");
  const nombre = document.getElementById("nombre-usuario").textContent;
  const mod = modulos[modKey];
  ctx.fillStyle = "#0a1e42"; ctx.fillRect(0, 0, 1200, 800);
  ctx.strokeStyle = "#f5b400"; ctx.lineWidth = 14; ctx.strokeRect(36, 36, 1128, 728);
  ctx.fillStyle = "#ffffff"; ctx.textAlign = "center"; ctx.font = "bold 46px sans-serif"; ctx.fillText("CERTIFICADO DE FINALIZACIÓN", 600, 180);
  ctx.fillStyle = "#f5b400"; ctx.font = "28px sans-serif"; ctx.fillText("Tecnología desde Cero", 600, 240);
  ctx.fillStyle = "#dbe8ff"; ctx.font = "26px sans-serif"; ctx.fillText("Se otorga el presente reconocimiento a:", 600, 340);
  ctx.fillStyle = "#ffffff"; ctx.font = "bold 60px sans-serif"; ctx.fillText(nombre, 600, 420);
  ctx.fillStyle = "#dbe8ff"; ctx.font = "28px sans-serif"; ctx.fillText(`Por completar al 100% el módulo de ${mod.nombre}`, 600, 510);
  ctx.fillStyle = "#9aa9c4"; ctx.font = "22px sans-serif"; ctx.fillText(`Emitido el ${new Date().toLocaleDateString("es-CO")}`, 600, 650);
  const link = document.createElement("a");
  link.download = `certificado-${modKey}.png`; link.href = canvas.toDataURL("image/png"); link.click();
  mostrarToast("🎓 Certificado descargado");
}

function copiarRecurso(idx) {
  const lista = recursosData.filter(r => filtroRecurso === "Todos" || r.cat === filtroRecurso);
  if (navigator.clipboard && lista[idx]) { navigator.clipboard.writeText(lista[idx].code); mostrarToast("📋 Código copiado"); }
}

function mostrarToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg; t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

function lanzarConfeti() {
  const box = document.getElementById("confetti-box");
  const colores = ["#f5b400", "#1a6dff", "#12b76a", "#ff5c8a"];
  for (let i = 0; i < 18; i++) {
    const p = document.createElement("div"); p.className = "confetti-piece";
    p.style.left = Math.random() * 100 + "%"; p.style.background = colores[i % colores.length];
    box.appendChild(p); setTimeout(() => p.remove(), 1500);
  }
}

function aplicarNombre(nombre) {
  const limpio = (nombre || "").trim() || "Juan David";
  localStorage.setItem("tecnologia-v2-nombre", limpio);
  document.getElementById("nombre-usuario").textContent = limpio;
  document.getElementById("saludo-titulo").textContent = `¡Hola, ${limpio}!`;
  document.getElementById("avatar-iniciales").textContent = limpio.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
}

document.querySelectorAll(".nav-btn").forEach(b => b.addEventListener("click", () => cambiarVista(b.dataset.vista)));
document.querySelectorAll(".subtab-btn").forEach(b => b.addEventListener("click", () => activarSubtab(b.dataset.subtab)));
document.getElementById("btn-hero-continuar").addEventListener("click", () => abrirEstudio(moduloActual, leccionActual));
document.getElementById("btn-ver-todos-cursos").addEventListener("click", () => cambiarVista("cursos"));
document.getElementById("btn-volver-cursos").addEventListener("click", () => cambiarVista("cursos"));

document.getElementById("btn-completar-leccion").addEventListener("click", () => {
  const key = moduloActual + "-" + leccionActual;
  if (progreso[key]) { mostrarToast("Ya completaste esta lección"); return; }
  if (!retosCompletados[key] || !quizCompletados[key]) {
    const falta = !retosCompletados[key] && !quizCompletados[key] ? "el Reto del editor y el Quiz" : !retosCompletados[key] ? "el Reto en el Editor" : "el Quiz";
    mostrarToast("🔒 Primero completa " + falta); return;
  }
  progreso[key] = true;
  if (!misionesHoy.leccion) { misionesHoy.leccion = true; guardarMisiones(); }
  sumarXP(25, "✔ Lección completada (+25 XP)");
  renderEstudio();
});

document.getElementById("btn-siguiente-leccion").addEventListener("click", () => {
  const keys = Object.keys(modulos);
  if (leccionActual < 4) abrirEstudio(moduloActual, leccionActual + 1);
  else abrirEstudio(keys[(keys.indexOf(moduloActual) + 1) % keys.length], 0);
});

document.getElementById("btn-anterior-leccion").addEventListener("click", () => {
  const keys = Object.keys(modulos);
  if (leccionActual > 0) abrirEstudio(moduloActual, leccionActual - 1);
  else abrirEstudio(keys[(keys.indexOf(moduloActual) - 1 + keys.length) % keys.length], 4);
});

document.getElementById("input-buscar").addEventListener("input", e => { cambiarVista("cursos"); renderCursos(e.target.value); });

document.getElementById("btn-tema").addEventListener("click", () => {
  const oscuro = document.body.classList.toggle("dark");
  document.getElementById("btn-tema").textContent = oscuro ? "☀️" : "🌙";
  localStorage.setItem("tecnologia-v2-tema", oscuro ? "oscuro" : "claro");
});

const btnSonido = document.getElementById("btn-sonido");
if (btnSonido) {
  btnSonido.textContent = sonidoActivo ? "🔊" : "🔇";
  btnSonido.addEventListener("click", () => {
    sonidoActivo = !sonidoActivo;
    btnSonido.textContent = sonidoActivo ? "🔊" : "🔇";
    localStorage.setItem("tecnologia-v2-sonido", sonidoActivo ? "on" : "off");
  });
}

const pgEd = document.getElementById("pg-editor");
const pgPrev = document.getElementById("pg-preview");
if (pgEd && pgPrev) {
  pgEd.value = localStorage.getItem("tecnologia-v2-playground") || "<h1>Hola Playground</h1>\n<style>h1{color:#1a6dff;}</style>";
  pgPrev.srcdoc = pgEd.value;
  document.getElementById("pg-run").addEventListener("click", () => { pgPrev.srcdoc = pgEd.value; });
  document.getElementById("pg-save").addEventListener("click", () => {
    localStorage.setItem("tecnologia-v2-playground", pgEd.value); pgPrev.srcdoc = pgEd.value;
    tocarSonido("ok"); mostrarToast("💾 Playground guardado");
  });
  document.getElementById("pg-clear").addEventListener("click", () => { pgEd.value = ""; pgPrev.srcdoc = ""; });
}

const pedirNombre = () => {
  const nuevo = prompt("Escribe tu nombre:", document.getElementById("nombre-usuario").textContent);
  if (nuevo !== null) aplicarNombre(nuevo);
};
document.getElementById("chip-nombre").addEventListener("click", pedirNombre);
document.getElementById("btn-editar-nombre").addEventListener("click", pedirNombre);

document.getElementById("btn-exportar").addEventListener("click", () => {
  const data = btoa(unescape(encodeURIComponent(JSON.stringify({
    progreso, retosCompletados, quizCompletados, proyectosFinales, stats,
    nombre: document.getElementById("nombre-usuario").textContent
  }))));
  document.getElementById("backup-area").classList.remove("hidden");
  document.getElementById("input-backup").value = data;
  if (navigator.clipboard) navigator.clipboard.writeText(data);
  mostrarToast("📤 Respaldo copiado y mostrado abajo");
});

document.getElementById("btn-importar").addEventListener("click", () => {
  document.getElementById("backup-area").classList.remove("hidden");
  document.getElementById("input-backup").value = "";
});

document.getElementById("btn-aplicar-backup").addEventListener("click", () => {
  try {
    const obj = JSON.parse(decodeURIComponent(escape(atob(document.getElementById("input-backup").value.trim()))));
    if (obj.progreso) progreso = obj.progreso;
    if (obj.retosCompletados) retosCompletados = obj.retosCompletados;
    if (obj.quizCompletados) quizCompletados = obj.quizCompletados;
    if (obj.proyectosFinales) proyectosFinales = obj.proyectosFinales;
    if (obj.stats) stats = obj.stats;
    if (obj.nombre) aplicarNombre(obj.nombre);
    guardarEstado(); actualizarHeaderStats(); renderLogros();
    mostrarToast("✅ Respaldo restaurado");
  } catch (e) { mostrarToast("❌ Código de respaldo inválido"); }
});

document.getElementById("btn-reiniciar").addEventListener("click", function () {
  if (!confirmarReinicio) {
    confirmarReinicio = true; this.textContent = "⚠️ Toca otra vez para confirmar";
    setTimeout(() => { confirmarReinicio = false; this.textContent = "🗑️ Reiniciar todo"; }, 4000);
    return;
  }
  progreso = {}; retosCompletados = {}; quizCompletados = {}; proyectosFinales = {}; quizParcial = {};
  stats = { xp: 0, racha: 1, ultimoDia: "" };
  guardarEstado(); actualizarHeaderStats(); renderLogros();
  confirmarReinicio = false; this.textContent = "🗑️ Reiniciar todo";
  mostrarToast("🗑️ Progreso reiniciado");
});

if (localStorage.getItem("tecnologia-v2-tema") === "oscuro") {
  document.body.classList.add("dark");
  document.getElementById("btn-tema").textContent = "☀️";
}
aplicarNombre(localStorage.getItem("tecnologia-v2-nombre") || "Juan David");
actualizarHeaderStats();
renderInicio();

// === BUSCADOR DIRECTO, COLOR DE TEMA Y TARJETA DE ESTUDIANTE PNG ===
const acentos = [
  { nombre: "Azul", hex: "#1a6dff" },
  { nombre: "Morado", hex: "#7c3aed" },
  { nombre: "Esmeralda", hex: "#059669" },
  { nombre: "Naranja", hex: "#ea580c" }
];

function aplicarAcento(hex) {
  document.documentElement.style.setProperty("--primary", hex);
  localStorage.setItem("tecnologia-v2-acento", hex);
  document.querySelectorAll(".color-dot").forEach(d => {
    d.classList.toggle("active", d.dataset.hex === hex);
  });
}

const acentoGuardado = localStorage.getItem("tecnologia-v2-acento") || "#1a6dff";
aplicarAcento(acentoGuardado);

// Buscador directo a lecciones
const searchBox = document.querySelector(".search-box");
const inpBuscar = document.getElementById("input-buscar");
if (searchBox && inpBuscar) {
  const drop = document.createElement("div");
  drop.id = "search-results";
  drop.className = "search-results hidden";
  searchBox.appendChild(drop);

  inpBuscar.addEventListener("input", e => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) { drop.classList.add("hidden"); return; }
    const hits = [];
    Object.keys(modulos).forEach(k => {
      modulos[k].lecciones.forEach((l, i) => {
        if (l.titulo.toLowerCase().includes(q) || l.contenido.toLowerCase().includes(q) || l.actividad.toLowerCase().includes(q)) {
          hits.push({ k, i, mod: modulos[k].nombre, ico: modulos[k].ico, tit: l.titulo });
        }
      });
    });
    if (!hits.length) {
      drop.innerHTML = `<div class="search-item muted">Sin resultados para "${esc(q)}"</div>`;
    } else {
      drop.innerHTML = hits.slice(0, 6).map(h =>
        `<button class="search-item" onclick="abrirEstudio('${h.k}',${h.i});document.getElementById('search-results').classList.add('hidden');document.getElementById('input-buscar').value='';">${h.ico} <strong>${h.mod}:</strong> ${esc(h.tit)}</button>`
      ).join("");
    }
    drop.classList.remove("hidden");
  });

  document.addEventListener("click", e => {
    if (!searchBox.contains(e.target)) drop.classList.add("hidden");
  });
}

// Selector de color + Tarjeta de Estudiante PNG en Logros
function descargarTarjetaEstudiante() {
  const c = document.createElement("canvas");
  c.width = 900; c.height = 500;
  const ctx = c.getContext("2d");
  const nombre = document.getElementById("nombre-usuario").textContent;
  const acento = localStorage.getItem("tecnologia-v2-acento") || "#1a6dff";
  const hechas = Object.keys(progreso).length;
  const proy = Object.keys(proyectosFinales).length;

  ctx.fillStyle = "#0a1e42";
  ctx.fillRect(0, 0, 900, 500);
  ctx.fillStyle = acento;
  ctx.fillRect(0, 0, 900, 18);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 42px sans-serif";
  ctx.fillText(nombre, 60, 110);

  ctx.fillStyle = "#f5b400";
  ctx.font = "bold 24px sans-serif";
  ctx.fillText(`${obtenerNivel(stats.xp)}  •  ${obtenerLiga(stats.xp)}`, 60, 155);

  ctx.fillStyle = "rgba(255,255,255,0.1)";
  ctx.fillRect(60, 210, 780, 160);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 30px sans-serif";
  ctx.fillText(`⚡ ${stats.xp} XP`, 100, 275);
  ctx.fillText(`🔥 Racha: ${stats.racha}d`, 360, 275);
  ctx.fillText(`📚 ${hechas}/40 lecciones`, 100, 335);
  ctx.fillText(`🧪 ${proy}/8 proyectos`, 430, 335);

  ctx.fillStyle = "#9aa9c4";
  ctx.font = "20px sans-serif";
  ctx.fillText("Tecnología desde Cero • ludaz93.github.io", 60, 445);

  const link = document.createElement("a");
  link.download = "tarjeta-estudiante.png";
  link.href = c.toDataURL("image/png");
  link.click();
  mostrarToast("🪪 Tarjeta de estudiante descargada");
}

const backupCard = document.querySelector(".backup-card");
if (backupCard) {
  const colorBox = document.createElement("div");
  colorBox.innerHTML = `
    <strong style="font-size:13px;">🎨 Color de la app:</strong>
    <div class="color-dots">
      ${acentos.map(a => `<button class="color-dot ${a.hex === acentoGuardado ? "active" : ""}" data-hex="${a.hex}" title="${a.nombre}" style="background:${a.hex};" onclick="aplicarAcento('${a.hex}')"></button>`).join("")}
    </div>
  `;
  backupCard.insertBefore(colorBox, backupCard.querySelector(".backup-actions"));

  const btnCard = document.createElement("button");
  btnCard.className = "btn-primary";
  btnCard.textContent = "🪪 Descargar Tarjeta PNG";
  btnCard.addEventListener("click", descargarTarjetaEstudiante);
  backupCard.querySelector(".backup-actions").prepend(btnCard);
    }
// === MASCOTA EVOLUTIVA, PANTALLA COMPLETA, COMPARTIR Y BIENVENIDA ===
const mascotasData = {
  buho: { nombre: "Búho", etapas: [[0,"🥚","Huevo Sabio"],[100,"🐣","Pichón"],[300,"🦉","Búho Web"],[700,"🦅","Águila Tech"]] },
  dragon: { nombre: "Dragón", etapas: [[0,"🥚","Huevo Fuego"],[100,"🦎","Lagarto"],[300,"🦖","Dino Code"],[700,"🐉","Dragón Pro"]] },
  robot: { nombre: "Robot", etapas: [[0,"🔩","Chip Base"],[100,"🦾","Brazo Bot"],[300,"🤖","Bot Dev"],[700,"🚀","Cyber-Bot"]] },
  zorro: { nombre: "Zorro", etapas: [[0,"🐾","Cachorro"],[100,"🦊","Zorro Web"],[300,"🐺","Lobo Dev"],[700,"🦁","Rey Código"]] }
};

let mascotaElegida = localStorage.getItem("tecnologia-v2-mascota") || "buho";

function etapaMascota(tipo, xp) {
  const m = mascotasData[tipo] || mascotasData.buho;
  let actual = m.etapas[0];
  let sig = m.etapas[1] || null;
  for (let i = 0; i < m.etapas.length; i++) {
    if (xp >= m.etapas[i][0]) {
      actual = m.etapas[i];
      sig = m.etapas[i + 1] || null;
    }
  }
  return { icono: actual[1], titulo: actual[2], sig };
}

function elegirMascota(tipo) {
  mascotaElegida = tipo;
  localStorage.setItem("tecnologia-v2-mascota", tipo);
  renderInicio();
  mostrarToast("🐾 Compañero actualizado");
}

function compartirApp() {
  const txt = `Llevo ⚡ ${stats.xp} XP y ${Object.keys(progreso).length}/40 lecciones en Tecnología desde Cero.`;
  const url = location.href;
  if (navigator.share) {
    navigator.share({ title: "Tecnología desde Cero", text: txt, url }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(txt + " " + url);
    mostrarToast("📋 Enlace y progreso copiados");
  }
}

function abrirPantallaCompleta(editorId) {
  const ed = document.getElementById(editorId);
  if (!ed) return;
  let modal = document.getElementById("fs-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "fs-modal";
    modal.className = "fs-modal hidden";
    modal.innerHTML = `
      <div class="fs-bar">
        <span>🖥️ Vista previa completa</span>
        <button class="btn-danger" onclick="document.getElementById('fs-modal').classList.add('hidden')">✕ Cerrar</button>
      </div>
      <iframe id="fs-frame" class="fs-frame" title="Vista completa"></iframe>
    `;
    document.body.appendChild(modal);
  }
  document.getElementById("fs-frame").srcdoc = ed.value;
  modal.classList.remove("hidden");
}

const _origRenderInicioPet = renderInicio;
renderInicio = function () {
  _origRenderInicioPet();
  const vista = document.getElementById("vista-inicio");
  if (!vista) return;

  const et = etapaMascota(mascotaElegida, stats.xp);
  const av = document.getElementById("avatar-iniciales");
  if (av) av.textContent = et.icono;

  let petCard = document.getElementById("mascota-card");
  if (!petCard) {
    petCard = document.createElement("div");
    petCard.id = "mascota-card";
    petCard.className = "card";
    petCard.style.marginBottom = "16px";
    const nivelBox = document.getElementById("nivel-barra-box");
    if (nivelBox) nivelBox.insertAdjacentElement("afterend", petCard);
  }

  petCard.innerHTML = `
    <div class="card-head">
      <h2>🐾 Tu Compañero</h2>
      <button class="btn-secondary" onclick="compartirApp()">📤 Compartir</button>
    </div>
    <div class="pet-row">
      <div class="pet-avatar">${et.icono}</div>
      <div style="flex:1;">
        <strong>${et.titulo}</strong>
        <p class="muted">${et.sig ? `Evoluciona a ${et.sig[1]} ${et.sig[2]} con ${et.sig[0]} XP` : "¡Evolución máxima alcanzada!"}</p>
      </div>
    </div>
    <div class="pet-choices">
      ${Object.keys(mascotasData).map(k => `<button class="pet-btn ${mascotaElegida === k ? "active" : ""}" onclick="elegirMascota('${k}')">${mascotasData[k].etapas[2][1]} ${mascotasData[k].nombre}</button>`).join("")}
    </div>
  `;
};

const _origRenderEstudioFS = renderEstudio;
renderEstudio = function () {
  _origRenderEstudioFS();
  const ed = document.getElementById("codigo-editor");
  if (ed && ed.nextElementSibling && !document.getElementById("btn-fs-estudio")) {
    const b = document.createElement("button");
    b.id = "btn-fs-estudio";
    b.className = "btn-secondary";
    b.textContent = "⛶ Pantalla grande";
    b.addEventListener("click", () => abrirPantallaCompleta("codigo-editor"));
    ed.nextElementSibling.appendChild(b);
  }
};

const pgClearBtn = document.getElementById("pg-clear");
if (pgClearBtn && pgClearBtn.parentElement && !document.getElementById("btn-fs-pg")) {
  const bPg = document.createElement("button");
  bPg.id = "btn-fs-pg";
  bPg.className = "btn-secondary";
  bPg.textContent = "⛶ Pantalla grande";
  bPg.addEventListener("click", () => abrirPantallaCompleta("pg-editor"));
  pgClearBtn.parentElement.appendChild(bPg);
}

if (!localStorage.getItem("tecnologia-v2-onboarding")) {
  const ob = document.createElement("div");
  ob.id = "onboard-modal";
  ob.className = "onboard-overlay";
  ob.innerHTML = `
    <div class="card" style="max-width:420px;width:100%;">
      <h2 style="margin-bottom:8px;">👋 ¡Bienvenido a Tecnología desde Cero!</h2>
      <p class="muted" style="margin-bottom:10px;">Así funciona tu aprendizaje:</p>
      <ul class="puntos-list" style="margin-bottom:14px;">
        <li><strong>1. Teoría:</strong> lee la explicación y el ejemplo.</li>
        <li><strong>2. Editor:</strong> escribe tu código desde cero y verifícalo.</li>
        <li><strong>3. Quiz:</strong> aprueba las 2 preguntas para sumar XP y evolucionar tu mascota.</li>
      </ul>
      <button class="btn-primary" onclick="localStorage.setItem('tecnologia-v2-onboarding','1');document.getElementById('onboard-modal').classList.add('hidden');">¡Entendido, vamos!</button>
    </div>
  `;
  document.body.appendChild(ob);
}

renderInicio();

// === NOMBRE GENÉRICO PARA NUEVOS VISITANTES ===
if (!localStorage.getItem("tecnologia-v2-nombre")) {
  document.getElementById("nombre-usuario").textContent = "Estudiante";
  document.getElementById("saludo-titulo").textContent = "¡Hola, Estudiante!";
}

const obCard = document.querySelector("#onboard-modal .card");
if (obCard && !document.getElementById("ob-nombre")) {
  const inp = document.createElement("input");
  inp.id = "ob-nombre";
  inp.type = "text";
  inp.placeholder = "Escribe tu nombre...";
  inp.style.cssText = "width:100%;padding:10px;border-radius:8px;border:1px solid var(--border);margin-bottom:10px;background:var(--surface-2);color:var(--text);";
  const btnOb = obCard.querySelector("button");
  obCard.insertBefore(inp, btnOb);
  btnOb.addEventListener("click", () => {
    const val = inp.value.trim();
    if (val) aplicarNombre(val);
  });
}


