# Parqueadero de ciclas

App de Android para controlar un parqueadero de ciclas. Funciona **sin internet y sin cuentas**: todos los datos se guardan en el celular donde se instala.

## Qué hace

- **Usuarios:** crear, ver, buscar, editar y eliminar usuarios. Cada uno tiene nombre completo, cédula, empresa, serial y foto de la cicla.
- **Portería:** la entrada y la salida se registran escribiendo **solo la cédula**.
- **Dentro:** lista de las ciclas que están en el parqueadero. Las que llevan más de 12 horas aparecen en rojo.
- **Reportes** diarios, semanales (de lunes a domingo), quincenales (del 1 al 15 y del 16 a fin de mes) y mensuales, exportables a Excel (CSV).
- **Datos:** copia de seguridad y restauración, para no perder la información o pasarla a otro celular, y exportación de la lista de usuarios.

### Reglas que valida la app

| Regla | Qué pasa |
|---|---|
| Cédula duplicada | No deja crear otro usuario con la misma cédula. |
| Serial duplicado | Una cicla no puede quedar registrada a nombre de dos usuarios. |
| Entrar estando dentro | Se bloquea y ofrece registrar la salida. |
| Salir estando fuera | Se bloquea y ofrece registrar la entrada. |
| Cédula no registrada | No se registra el movimiento y ofrece crear el usuario. |
| Cambiar la cicla estando dentro | No se permite: primero hay que registrar la salida. |
| Eliminar a alguien que está dentro | No se permite. |
| Datos inválidos | El nombre debe tener nombre y apellido, la cédula solo números (5 a 12 dígitos) y el serial es obligatorio. |
| Doble toque en Entrada o Salida | Se ignora mientras se guarda el primero. |

Si un usuario llega con otra cicla, se usa **Cambiar cicla** (o **Editar**) para poner el nuevo serial y la foto. El historial conserva con qué cicla entró cada vez.

---

## Cómo generar el APK

### Opción A: con GitHub, sin instalar nada (recomendada)

1. Crea un repositorio en GitHub y sube **todo el contenido de esta carpeta** (incluida la carpeta oculta `.github`).
   ```bash
   git init
   git add .
   git commit -m "App parqueadero de ciclas"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/parqueadero-ciclas.git
   git push -u origin main
   ```
2. En GitHub, entra a la pestaña **Actions**. El flujo **Generar APK** arranca solo y tarda unos 5 minutos.
3. Cuando termine, en la sección **Artifacts** descarga `parqueadero-ciclas-apk`. Es un zip que trae `parqueadero-ciclas.apk`.

### Opción B: con Android Studio

```bash
npm install
npx cap sync android
npx cap open android
```
En Android Studio usa **Build → Build App Bundle(s) / APK(s) → Build APK(s)**.

## Instalar en el celular de la empresa

1. Pasa el archivo `parqueadero-ciclas.apk` al celular (por cable, WhatsApp, Drive o correo).
2. Ábrelo. Android pedirá permiso para **instalar apps de origen desconocido**; acéptalo para esa app (Archivos, Chrome o WhatsApp).
3. Instala y abre **Parqueadero de ciclas**. La primera vez que tomes una foto, Android pedirá permiso para usar la cámara.

## Muy importante: copias de seguridad

Los datos viven **solo en ese celular**. Si se desinstala la app, se borran los datos de la app o se daña el teléfono, se pierden. Por eso:

- Entra a **Datos → Descargar copia de seguridad** al menos una vez por semana y guarda el archivo `.json` en Drive o en el correo.
- Para pasar la app a otro celular: instala el APK, entra a **Datos → Restaurar copia** y elige ese archivo.

## Actualizar la app

Si cambias algo en `www/index.html`, vuelve a subirlo a GitHub (el APK se genera de nuevo solo) e instala el nuevo APK **encima** del anterior. Así los datos se conservan.

> El APK que se genera es de tipo *debug*: sirve para instalarlo directamente en los celulares de la empresa. Para publicarlo en Play Store habría que firmarlo con una llave de publicación.

## Estructura

```
www/                 → la app (HTML, íconos, fuente). Aquí se hacen los cambios.
android/             → proyecto Android generado con Capacitor 7
.github/workflows/   → compilación automática del APK en GitHub
capacitor.config.json
package.json
```
