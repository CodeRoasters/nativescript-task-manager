# Task Manager — practica NativeScript / Angular

Aplicacion de tareas en memoria, con listado, creacion y cambio de estado. Incluye una variante web Angular que comparte TaskService. No hay persistencia entre reinicios.

## Estado y limitaciones
Este es un proyecto reconstruido siguiendo el patron del template Side Drawer; no es un clon comprobado de https://github.com/NativeScript/template-drawer-navigation-ng porque el entorno no pudo acceder a GitHub. Por tanto el criterio 1 queda pendiente de verificar o de integrar sobre un clon real. No se instalaron dependencias ni se compilo o ejecuto Android, iOS o web. Las versiones de dependencias son una propuesta compatible por epoca, no una combinacion verificada. iOS requiere macOS y completar/verificar recursos de lanzamiento. No se incluye APK ni repositorio publicado.

## Ejecucion propuesta
Instalar Node 18, Android Studio, SDK y JDK compatibles con NativeScript 8.5. Luego:

```sh
npm install -g nativescript
npm install
ns doctor android
ns device
npm run android
```
Para web: `npm run web` y abrir http://localhost:4200. Para iOS: `npm run ios` en macOS. El curso utiliza el alias historico `tns`.

## Criterios
1. Arquitectura Side Drawer con enrutamiento lazy por feature: app.component.html y app-routing.module.ts. Procedencia del template no verificada.
2. TaskListComponent y TaskCreateComponent.
3. TasksModule.
4. TasksRoutingModule con forChild.
5. Las dos opciones de navegacion estan en el drawer.
6. TaskService en providers de AppModule, inyectado en ambos componentes.
7. *ngFor en task-list.component.html.
8. task-list.component.android.css y .ios.css con colores distintos y estilos compartidos en task-list.shared.css. Verificar la resolucion del CSS durante el build.
9. Icono Android personalizado en App_Resources/Android/src/main/res/drawable-*/icon.png.
10. Asignacion de platformMessage solo si isAndroid en TaskListComponent.

## Pruebas manuales pendientes
Abrir drawer, navegar a Nueva tarea, guardar, comprobar listado, cambiar estado, validar titulo vacio, comprobar mensaje Android y colores por plataforma. Probar tambien web. Tomar capturas reales despues de ejecutar.

## Publicacion
Crear un repositorio vacio en GitHub, luego ejecutar desde este directorio:

```sh
git init
git add .
git commit -m "Practica NativeScript Task Manager"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/nativescript-task-manager.git
git push -u origin main
```
Entregar la URL real del repositorio. Antes de entregar, revisar el codigo, probarlo y adaptar el proyecto al template oficial si se requiere demostrar su procedencia.

## Modulo 2
Buscar tareas, tocar una fila para ver detalle, deslizar para agregar una tarea, cambiar prioridad mediante dialogo Action, recibir Toast, validar titulo de tres caracteres, tocar el boton circular para animarlo y mantenerlo presionado para ayuda. Splash Android personalizado.
Instalar con npm install y ejecutar npm run android. Los plugins y la compilacion nativa requieren validacion en un entorno Android configurado.

## Modulo 3

Requisitos: Node.js 22.13+ para el backend SQLite, NativeScript CLI y entorno Android.

1. `npm install` en la raiz.
2. `npm --prefix backend install` y `npm run api`.
3. Probar `curl 'http://localhost:3000/tasks?search=Redux'`.
4. En otra terminal ejecutar `ngrok http 3000` y copiar la URL HTTPS en `src/app/services/api.config.ts`. El valor inicial apunta al emulador Android local (10.0.2.2).
5. `npm run android`.
6. En Mis tareas, buscar con el boton Buscar, guardar un favorito con el corazon, abrir Favoritos y pulsar Leer ahora. Inicio muestra la seleccion reactiva de Redux. Settings permite guardar el usuario y comprobarlo al reiniciar.

SQLite almacena el catalogo del servidor; las tareas creadas desde la app y los cambios de prioridad siguen siendo locales en memoria como en el modulo 2. Los favoritos y el usuario se guardan en ApplicationSettings. Redux mantiene la seleccion durante la sesion. La version web previa se conserva sin los cambios del modulo 3.

No se requiere incluir credenciales ni una URL ngrok real en el repositorio. No exponer datos sensibles mediante este backend de demostracion sin autenticacion.
