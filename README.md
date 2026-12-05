# Gestor de Proyectos – Frontend

Aplicación web en **Angular** para administrar proyectos y los usuarios que trabajan en ellos. Es el frontend del trabajo final de **Programación Web** y se conecta a una API REST hecha en Node.js.

- **Repositorio del frontend:** https://github.com/Aisengar/Front-end-proyect-app
- **Repositorio del backend:** https://github.com/Aisengar/project-management-api

## Funcionalidades

### Autenticación
- Inicio de sesión con correo y contraseña contra la API.
- El token JWT se guarda en `sessionStorage` y se envía en cada petición mediante un interceptor.
- Se lee el rol del token: **Administrador** (`rol_id = 1`) o **Usuario** (`rol_id = 2`).
- El Dashboard muestra el nombre y el rol del usuario conectado.
- Cierre de sesión desde el encabezado.

### Gestión de usuarios (solo administrador)
- Listar los usuarios del administrador, con paginación.
- Filtrar por nombre y por correo.
- Crear, editar y eliminar usuarios.

### Gestión de proyectos (solo administrador)
- Listar proyectos con su administrador, con paginación.
- Filtrar por nombre y por administrador.
- Crear, editar y eliminar proyectos.
- Ver el detalle de un proyecto: nombre, descripción, administrador y fecha de creación.
- Asignar usuarios a un proyecto y retirarlos. Un usuario puede pertenecer a varios proyectos.

### Seguridad en las rutas
- `AuthGuard`: exige una sesión iniciada para entrar a la aplicación.
- `AdminGuard`: limita las pantallas de usuarios y proyectos al rol administrador.
- El menú lateral muestra solo las opciones que corresponden al rol.

## Tecnologías

| Tecnología | Uso |
|---|---|
| Angular 22 (componentes standalone) | Framework principal |
| TypeScript | Lenguaje |
| Angular Material | Tablas, paginador, diálogos, formularios y avisos |
| Bootstrap 5 | Maquetación |
| Formularios reactivos | Validación de formularios |
| RxJS | Peticiones HTTP |
| jwt-decode | Lectura de los datos del token |

## Requisitos

- **Node.js** `^22.22.3`, `^24.15.0` o `>=26` (lo exige Angular 22).
- **npm** 8 o superior.
- **Backend** corriendo en `http://localhost:3000`. Ver el [repositorio del backend](https://github.com/Aisengar/project-management-api).

```bash
node -v
npm -v
```

## Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone https://github.com/Aisengar/Front-end-proyect-app.git
```

2. Entrar a la carpeta del proyecto:

```bash
cd Front-end-proyect-app
```

3. Instalar las dependencias:

```bash
npm install
```

4. Levantar el servidor de desarrollo:

```bash
npm start
```

5. Abrir [http://localhost:4200](http://localhost:4200) e iniciar sesión.

## Configuración

La URL de la API está en los archivos de `src/environments/`:

```ts
urlServicios: 'http://localhost:3000'
```

| Archivo | Ambiente |
|---|---|
| `environment.ts` | Desarrollo |
| `environment.local.ts` | Local |
| `environment.qa.ts` | QA |
| `environment.prod.ts` | Producción |

Compilar para producción o para QA:

```bash
npm run build
```

```bash
npx ng build --configuration qa
```

## Estructura del proyecto

```text
src/app
├── authentication     # Login (signin) y página 404
├── core
│   ├── guard          # AuthGuard y AdminGuard
│   ├── interceptor    # JwtInterceptor y ErrorInterceptor
│   └── service        # AuthService: sesión, token y rol
├── dashboard          # Pantalla de bienvenida con nombre y rol
├── layout             # Estructura general: header, sidebar y main-layout
├── pages
│   ├── users                  # Listado y filtros de usuarios
│   ├── modal-create-user      # Crear usuario
│   ├── modal-edit-users       # Editar usuario
│   ├── projects               # Listado y filtros de proyectos
│   ├── modal-create-project   # Crear proyecto
│   ├── modal-edit-project     # Editar proyecto
│   ├── project-detail         # Detalle del proyecto y usuarios asignados
│   └── modal-assign-user      # Asignar un usuario al proyecto
├── services
│   ├── projects       # ProjectService: peticiones de proyectos
│   ├── users          # UsersService: peticiones de usuarios
│   └── alert          # Mensajes al usuario
└── shared             # Componentes reutilizables (breadcrumb, iconos)
```

Para ver la estructura en la terminal:

```bash
tree src/app -d --dirsfirst
```

## Rutas

| Ruta | Pantalla | Acceso |
|---|---|---|
| `/authentication/signin` | Inicio de sesión | Público |
| `/dashboard/main` | Dashboard | Sesión iniciada |
| `/page/users` | Usuarios | Administrador |
| `/page/projects` | Proyectos | Administrador |
| `/page/projects/:id` | Detalle del proyecto | Administrador |

## Endpoints que consume

| Método | Endpoint | Uso |
|---|---|---|
| `POST` | `/api/auth/login` | Iniciar sesión |
| `GET` | `/api/users` | Usuarios del administrador |
| `GET` | `/api/users/rol/:rolId` | Usuarios por rol (lista de administradores) |
| `POST` | `/api/users/create` | Crear usuario |
| `PUT` | `/api/users/update/:id` | Editar usuario |
| `DELETE` | `/api/users/delete/:id` | Eliminar usuario |
| `GET` | `/api/proyectos` | Listar proyectos |
| `GET` | `/api/proyectos/:id` | Detalle con administrador y usuarios |
| `POST` | `/api/proyectos` | Crear proyecto |
| `PUT` | `/api/proyectos/update/:id` | Editar proyecto |
| `DELETE` | `/api/proyectos/delete/:id` | Eliminar proyecto |
| `POST` | `/api/proyectos/:id/usuarios` | Asignar usuario |
| `DELETE` | `/api/proyectos/:id/usuarios/:usuarioId` | Retirar usuario |

## Autoría

Proyecto desarrollado por **Camilo Delgado** para la asignatura de Programación Web, Universidad Tecnológica de Pereira, a partir de la plantilla entregada en clase.
