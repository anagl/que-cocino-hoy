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
- Rama actual: `mejora/contador-resultados`.
- Commit de la mejora: `Añade contador de recetas y anuncia resultados`.
- Repositorio remoto de GitHub aún pendiente de crear y conectar.

### Aprendizajes
- `git status` muestra la rama actual y los cambios.
- `git add` prepara cambios y `git commit` los guarda en el historial.
- Una rama permite trabajar en una mejora sin modificar directamente `main`.
- En WSL, la unidad `C:` se puede usar mediante `/mnt/c/`.

### Siguiente paso
Crear un repositorio público vacío en GitHub, conectar el repositorio local y subir las ramas `main` y `mejora/contador-resultados`.
