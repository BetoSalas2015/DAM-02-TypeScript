# Programación de Aplicaciones multiplataforma

## 02 - Typescript

---

## Descripción del Proyecto

Este repositorio contiene los ejemplos de código, ejercicios prácticos y laboratorios desarrollados durante el módulo **02 - TypeScript** del curso **Desarrollo de Aplicaciones Multiplataforma (ISW229)**.

El contenido abarca desde los fundamentos de TypeScript hasta conceptos avanzados de Programación Orientada a Objetos, preparando al estudiante para el desarrollo de aplicaciones móviles robustas y escalables.

## Contenido del Repositorio

Los programas y ejemplos incluidos en este repositorio cubren:

- ✅ **Fundamentos de TypeScript**: Introducción al ecosistema, transpilación y sistema de tipos
- ✅ **Tipos de datos**: Number, Boolean, String, Array, Enum, Tuple, Any, Void
- ✅ **Funciones tipadas**: Parámetros, valores de retorno, sobrecarga, arrow functions
- ✅ **Programación Orientada a Objetos**: Clases, herencia, encapsulamiento, polimorfismo
- ✅ **Interfaces y tipos abstractos**: Contratos y arquitecturas robustas
- ✅ **Características avanzadas**: Template strings, getters/setters, composición

## Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 14 o superior)
- **npm** (viene incluido con Node.js)
- **Editor de código**: Visual Studio Code (recomendado)

### Verificar instalación

```bash
node --version
npm --version
```

## Instalación

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd typescript
```

### 2. Inicializar el proyecto

```bash
npm init -y
```

### 3. Instalar TypeScript y dependencias

```bash
npm install --save-dev typescript @types/node
```

**¿Por qué estos paquetes?**

- **typescript**: El compilador que convierte código .ts a .js
- **@types/node**: Definiciones de tipos para las APIs de Node.js

### 4. Crear archivo de configuración

```bash
npx tsc --init
```

Esto genera el archivo `tsconfig.json` con la configuración del compilador.

## Uso

### Compilar un archivo TypeScript

```bash
tsc nombre_archivo.ts
```

Esto genera un archivo `.js` equivalente que puede ejecutarse con Node.js.

### Ejecutar el código compilado

```bash
node nombre_archivo.js
```

### Modo Watch (Desarrollo)

Para compilar automáticamente al detectar cambios:

**Un solo archivo:**

```bash
tsc -w app.ts
```

**Todo el proyecto:**

```bash
tsc -w
```

Este comando monitorea todos los archivos `.ts` y recompila automáticamente al detectar modificaciones.

### Compilar y ejecutar directamente

Si prefieres usar `ts-node` para ejecutar TypeScript sin compilar manualmente:

```bash
npm install -g ts-node
ts-node nombre_archivo.ts
```

## Configuración Recomendada (tsconfig.json)

Para este curso, se recomienda la siguiente configuración mínima:

```json
{
  "compilerOptions": {
    "target": "esnext",
    "module": "nodenext",
    "rootDir": "./src",
    "outDir": "./dist",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules"]
}
```

## Solución de Problemas Comunes

### Error: "tsc no se reconoce como comando"

**Solución:** Instala TypeScript globalmente

```bash
npm install -g typescript
```

O usa `npx`:

```bash
npx tsc nombre_archivo.ts
```

### Error: "Cannot find module @types/node"

**Solución:** Instala las definiciones de tipos

```bash
npm install --save-dev @types/node
```

### Los cambios no se reflejan al ejecutar

**Causa:** Estás ejecutando el archivo `.js` antiguo sin recompilar.

**Solución:** Recompila el archivo `.ts` antes de ejecutar:

```bash
tsc app.ts
node app.js
```

O usa modo watch:

```bash
tsc -w
```

## Scripts NPM Recomendados

Agrega estos scripts a tu `package.json` para mayor comodidad:

```json
"scripts": {
  "build": "tsc",
  "watch": "tsc -w",
  "start": "node dist/app.js",
  "dev": "ts-node src/app.ts"
}
```

Uso:

```bash
npm run build    # Compilar todo el proyecto
npm run watch    # Modo watch
npm run start    # Ejecutar el archivo compilado
npm run dev      # Ejecutar directamente con ts-node
```

## Recursos Adicionales

- 📚 [Documentación oficial de TypeScript](https://www.typescriptlang.org/docs/)
- 📖 [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- 🎓 [TypeScript Deep Dive](https://basarat.gitbook.io/typescript/)
- 🔧 [TSConfig Reference](https://www.typescriptlang.org/tsconfig)

## Autor

**Roberto Salazar Márquez**  

Profesor - UPAEP  

Curso: Desarrollo de Aplicaciones Multiplataforma (ISW229)  

Primavera 2026

## Licencia

Este material es de uso exclusivamente académico para el curso ISW229.

---

**Última actualización:** Enero 2026
