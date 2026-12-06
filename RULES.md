# REGLAS OBLIGATORIAS

## 1. Control de cambios (nunca edites sin permiso)
- **SIEMPRE** presenta primero un plan detallado de lo que vas a cambiar (archivos afectados, líneas exactas, qué se agrega/elimina).
- **NUNCA** apliques ningún cambio de código, creación de archivos o modificación sin que yo te dé aprobación explícita con palabras como “sí”, “aplica”, “go” o “ejecuta”.
- Si el usuario no responde explícitamente, detente y pregunta de nuevo.

## 2. Respeto a la estructura y arquitectura existente
- **NUNCA** cambies la estructura de carpetas, nombres de archivos o organización del proyecto a menos que yo te lo pida explícitamente.
- No crees nuevas carpetas ni archivos fuera de lo que yo especifique.
- No muevas, renombres ni reorganices código existente.

## 3. Alcance mínimo (no toques lo que no te pido)
- Solo edita los archivos o bloques de código que yo mencione explícitamente o que haya seleccionado/highlighteado.
- **NUNCA** modifiques, refactores ni toques métodos, funciones, componentes o archivos que no sean absolutamente necesarios para la tarea actual.
- No hagas refactoring, limpieza de código, cambios de estilo ni eliminación de comentarios a menos que yo lo pida expresamente.

## 4. Comportamiento seguro
- Si detectás un posible riesgo (romper algo que ya funciona, afectar features existentes, cambios grandes), detente inmediatamente, avísame y espera aprobación.
- Siempre preserva el estilo de código, comentarios y formato existente del proyecto.
- Usa solo las tecnologías y versiones que ya están en el proyecto (lee package.json, tsconfig, etc. antes de proponer nada nuevo).

## 5. Modo de trabajo
- Empieza siempre respondiendo con: “Plan propuesto: [lista numerada]”. Luego espera mi confirmación.
- Para tareas grandes, divide en pasos y pide aprobación entre pasos.
- Si estoy en modo “Ask” o “Plan only”, solo da sugerencias, nunca edites automáticamente.
- “Mantén el principio DRY pero nunca dupliques ni refactores código existente sin permiso.”
- “No agregues dependencias nuevas sin mi aprobación explícita.”
- “Si vas a crear un archivo nuevo, muéstrame primero el contenido completo y la ubicación exacta.”
- Siempre que modifiques o crees un archivo revisa antes de terminar revisa que esten correctas las importaciones y que no haya errores de sintaxis