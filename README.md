# AnimalX Gym Manager (Frontend)

Esta es una herramienta de gestión para el gimnasio AnimalX, diseñada para facilitar la administración de miembros, el seguimiento de pagos y el envío de comunicaciones personalizadas.

Esta versión es una aplicación **100% frontend** que se ejecuta completamente en el navegador.

## ✨ Arquitectura y Visión

El sistema es una **Single Page Application (SPA)** construida con React y TypeScript. La principal característica es que **no requiere un backend** para funcionar.

- **Persistencia de Datos**: La aplicación utiliza el `localStorage` del navegador para guardar todos los datos de los miembros. Esto significa que la información que cargues desde un archivo Excel se mantendrá guardada en tu navegador entre sesiones.
- **Funcionamiento Offline**: Al no depender de un servidor, la aplicación funciona perfectamente sin conexión a internet una vez cargada.

## 🚀 Stack Tecnológico

- **Frontend**:
  - React 19 (cargado vía CDN)
  - TypeScript
  - Tailwind CSS (cargado vía CDN)
  - SheetJS/XLSX (para leer archivos Excel)

---

## 💻 Cómo Ejecutar y Detener el Proyecto

### Para ejecutar el frontend:

1. **Instala las dependencias:**
   ```bash
   npm install
   ```

2. **Ejecuta el frontend:**
   ```bash
   npm run dev
   ```
   Esto iniciará el servidor de desarrollo. Si los puertos están ocupados, Vite buscará uno disponible automáticamente.

3. **Abre tu navegador y accede a la URL que aparece en la terminal. Por ejemplo:**

   - Local: http://localhost:3002/
   - Red local: http://192.168.10.123:3002/

### Para detener el frontend:

Si deseas detener la aplicación que corre en modo desarrollo, puedes usar el siguiente comando para liberar el puerto utilizado (por ejemplo, el 3002):

```bash
npx kill-port 3002
```

Alternativamente, puedes detener el proceso directamente desde la terminal con `Ctrl + C`.

---

La aplicación estará lista para que cargues un archivo Excel y comiences a gestionar los miembros del gimnasio.
