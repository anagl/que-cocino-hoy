# Bitácora de trabajo — ¿Qué cocino hoy?

Registro de decisiones, avances y aprendizajes del proyecto.

## 2026-12-11 — Inicio y organización

### Objetivo
Crear una web sencilla que encuentre recetas según los ingredientes disponibles y usarla para aprender GitHub, ramas, pull requests y despliegue en Vercel.

### Decisiones del proyecto
- Tecnologías: HTML, CSS y JavaScript, sin frameworks ni instalaciones adicionales.
- Ubicación local: `C:\Users\alapo\Documents\ChatGPT\Entorno Trabajo\que-cocino-hoy`.
- La carpeta local será el único espacio de trabajo; no se duplicará en carpetas separadas de desarrollo y producción.
- El repositorio de GitHub será público.
- `main` representará la versión de producción; las mejoras se trabajarán en ramas y se propondrán mediante pull requests.
- Los mensajes de commit serán en español.
- Vercel usará previews para revisar ramas y producción para desplegar los cambios que lleguen a `main`.

### Funcionalidades implementadas
- Tres recetas con ingredientes y pasos.
- Búsqueda por ingrediente sin distinguir mayúsculas y minúsculas.
- Contador de recetas coincidentes y anuncio del estado para tecnologías de asistencia.
- Diseño adaptable y foco visible para navegación por teclado.

### Git
- Repositorio local inicializado en la rama `main`.
- Commit raíz: `Añade la primera versión del buscador de recetas`.
- Rama de trabajo de la mejora: `mejora/contador-resultados`.
- Commit de la mejora: `Añade contador de recetas y anuncia resultados`.
- Repositorio público de GitHub: https://github.com/anagl/que-cocino-hoy.
- Pull request #1 integrado en `main`; commit de integración: `0461eee`.
- Tras el pull del PR, `main` quedó sincronizada con `origin/main` en `0461eee`.

### Aprendizajes
- `git status` muestra la rama actual y los cambios.
- `git add` prepara cambios y `git commit` los guarda en el historial.
- Una rama permite trabajar en una mejora sin modificar directamente `main`.
- En WSL, la unidad `C:` se puede usar mediante `/mnt/c/`.

### Despliegue en Vercel
- Despliegue inicial en producción desde `main`.
- URL pública: https://que-cocino-hoy-seven.vercel.app.
- Verificación manual confirmada por el usuario: el sitio abre y el filtro/contador funcionan.
- `main` se despliega en producción; las demás ramas usan previews de Vercel.
### Siguiente paso
Añadir una prueba automatizada sencilla del filtro usando Node.js integrado, sin dependencias externas.

## 2026-12-11 — Prueba automatizada del filtro
- Rama de trabajo `prueba/filtro-recetas` en Ubuntu 24.04 WSL.
- `app.test.cjs` usa `node:test` y `node:assert/strict`, incluidos en Node.js. Simula los elementos que necesita `app.js` para ejecutar el filtro.
- La búsqueda `  ToM  ` comprueba que el filtro recorta espacios, ignora las mayúsculas y encuentra ingredientes por coincidencia parcial. La prueba verifica los títulos de las dos recetas y el contador.
- Ejecuta `node --test` desde la raíz del repositorio. Resultado en Node `v24.22.2`: una prueba superada y ningún fallo.

## 2026-12-11 — Prueba del filtro sin resultados
- Rama de trabajo `prueba/filtro-sin-resultados`.
- La búsqueda `chocolate` comprueba que se vacía la lista de tarjetas y aparece el mensaje «No se encontraron recetas para ese ingrediente.».
- Ambas pruebas usan `loadApp()` para empezar con una simulación nueva de la página en cada caso.
- Resultado de `node --test` en Ubuntu 24.04 WSL con Node `v24.22.2`: dos pruebas superadas y ningún fallo.

## 2026-12-11 — Pruebas automáticas en GitHub Actions
- El PR #4 añadió la prueba que comprueba que vuelven las tres recetas al borrar una búsqueda sin resultados.
- El PR #5 integró `.github/workflows/pruebas.yml`. El flujo ejecuta `node --test` con Node `24.22.2` al abrir, reabrir o actualizar un pull request hacia `main`.
- La comprobación «Pruebas de Node.js» del PR #5 pasó en GitHub. El detalle se puede consultar en **Checks → Pruebas de Node.js → Ejecutar las pruebas**.

## 2026-12-11 — Botón para limpiar la búsqueda
- Rama de trabajo `mejora/boton-limpiar`.
- El botón «Limpiar búsqueda» vacía el campo de ingredientes, vuelve a mostrar las tres recetas y devuelve el foco al buscador.
- La prueba reutiliza `loadApp()` para simular una búsqueda y un clic, y comprueba el campo vacío, las tres recetas, el contador y la llamada a `focus()`.
- Resultado de `node --test` en Ubuntu 24.04 WSL con Node `v24.22.2`: cinco pruebas superadas y ningún fallo.

## 2026-12-17 — Ayuda para buscar varios ingredientes
- Rama de trabajo `mejora/ayuda-ingredientes`.
- El campo lleva la etiqueta «Ingredientes». La ayuda «Separa los ingredientes con comas» queda visible debajo del buscador y se asocia al campo mediante `aria-describedby`.
- Comprobación en el navegador: `tomate, queso` muestra solo la ensalada. «Limpiar búsqueda» vuelve a mostrar las tres recetas.
- Resultado de `node --test`: 0 fallos.
